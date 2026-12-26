// Publish, and then say how it went. The key can only read and write files in the private repo, not GitHub's list of runs, so the
// answer comes from the public sites themselves: every build writes version.json ({id: this publish, commit: what it was made from}),
// and a site is up to date once it shows a new publish made from what was saved when Publish was pressed, or from something newer.
// The box in the corner survives a reload or a change of page (kept in this browser); closing it only stops the watching.
import { ghCall, publishSite } from "./gate.js?v=298c40f24c";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const BRANCH = (window.GA_CONFIG && window.GA_CONFIG.adminBranch) || "main";
const KEY = "isthmia-publishing", MIN = 60000;
const SLOW = 4 * MIN, LATE = 12 * MIN, STOP = 40 * MIN;  // GitHub usually needs 2 minutes; a queue there can make it 6 or more
let job = null, timer = null, el = null;

const keep = () => { try { job ? localStorage.setItem(KEY, JSON.stringify(job)) : localStorage.removeItem(KEY); } catch {} };
async function version(url) {
  try { const r = await fetch(`${url}version.json?t=${Date.now()}`, { cache: "no-store" }); return r.ok ? await r.json() : null; } catch { return null; }
}

/** site: what to publish; targets: [{name, url}] the public sites it ends up on. Throws if GitHub does not take the request. */
export async function publish(site, targets) {
  const head = (await ghCall(`/git/ref/heads/${BRANCH}`)).object.sha;
  const seen = new Map(targets.map((t) => [t.url, t]));  // a collection's own address is the combined site's
  const list = await Promise.all([...seen.values()].map(async (t) => ({ ...t, before: ((await version(t.url)) || {}).id || "", done: false })));
  await publishSite(site);
  job = { site, head, at: Date.now(), list }; keep(); draw(); next();
}
/** Takes up a publish that was still being watched when the page was left. */
export function resume() {
  try { job = JSON.parse(localStorage.getItem(KEY)); } catch { job = null; }
  if (!job || !Array.isArray(job.list) || Date.now() - job.at > STOP || job.list.every((t) => t.done)) { job = null; keep(); return; }
  draw(); check();
}

function next() { clearTimeout(timer); if (job && !job.list.every((t) => t.done) && Date.now() - job.at < STOP) timer = setTimeout(check, Date.now() - job.at < LATE ? 8000 : 30000); }
async function check() {
  const mine = job; if (!mine) return;
  await Promise.all(mine.list.filter((t) => !t.done).map(async (t) => {
    const v = await version(t.url);
    if (!v || !v.commit || v.id === t.before) return;
    if (v.commit !== mine.head) {  // made from another commit: newer than what was saved here, or an older publish that was still on its way?
      try { if ((await ghCall(`/compare/${mine.head}...${v.commit}`)).status !== "ahead") { t.before = v.id; return; } } catch { return; }
    }
    t.done = true; t.took = Date.now() - mine.at;
  }));
  if (job !== mine) return;  // closed, or published again meanwhile
  draw(); if (mine.list.every((t) => t.done)) { try { localStorage.removeItem(KEY); } catch {} } else { keep(); next(); }
}

const mins = (ms) => (ms < 90000 ? `${Math.max(1, Math.round(ms / 1000))} seconds` : `${Math.round(ms / MIN)} minutes`);
function draw() {
  if (!job) { el?.remove(); el = null; return; }
  if (!el) {
    el = document.createElement("div"); el.className = "pubbox"; document.body.appendChild(el);
    el.innerHTML = `<button class="pub-x" aria-label="Close">×</button><div role="status" aria-live="polite"></div>`;
    el.onclick = async (e) => {
      if (e.target.closest(".pub-x")) { job = null; clearTimeout(timer); keep(); return draw(); }
      const b = e.target.closest("[data-again]"); if (!b) return;
      b.disabled = true; const { site, list } = job;
      try { await publish(site, list.map(({ name, url }) => ({ name, url }))); } catch (x) { b.disabled = false; b.insertAdjacentHTML("afterend", `<p class="pub-bad">${esc(x.message)}</p>`); }
    };
  }
  const age = Date.now() - job.at, left = job.list.filter((t) => !t.done), all = !left.length, late = !all && age > LATE;
  el.classList.toggle("ok", all); el.classList.toggle("bad", late);
  const html = `<b>${all ? "Published" : late ? "Not published" : "Publishing…"}</b>
    <ul>${job.list.map((t) => `<li class="${t.done ? "done" : ""}"><span aria-hidden="true">${t.done ? "✓" : late ? "!" : "…"}</span> ${t.done ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.name)}</a> <small>is up to date (${mins(t.took)})</small>` : `${esc(t.name)} <small>${late ? "still shows the old version" : "not there yet"}</small>`}</li>`).join("")}</ul>
    ${late ? `<p>Nothing arrived in ${mins(age)}. What you saved is safe. Try again; if it happens twice, look at the publish runs on GitHub.</p><button class="btn primary" data-again>Publish again</button>`
      : all ? "" : `<p>${age > SLOW ? "GitHub is slow today: it may be waiting its turn." : "Usually about 2 minutes."} You can go on working.</p>`}`;
  const box = el.lastElementChild; if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
}
