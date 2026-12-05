// Page text (notebooks) and, with ?show=cards, Card text (inventory cards, one file per series). ?notebook=<code>&scan=<id> opens one scan.
// Two views: the checklist (every notebook, what is checked, what to look at first) and the editor: the text of notebook pages beside the scan, corrected here and saved to the private repo
// (sites/<site>/readings/<notebook>.txt, see scripts/readings.py). Saving does not publish; Publish does.
// Unsaved changes are kept in this browser. A save only touches the pages changed here, and is refused for a page that
// somebody else has changed since it was loaded. The checklist is worked out from the text files as they are now, so there is
// no second list to keep up. Questions for the checker: <notebook>-questions.json beside the text (not published).
import { unlock, getText, listFiles, putFiles, publishSite } from "../../js/gate.js";
import { wheelZoom, keepInside, fitted } from "../../js/panzoom.js";

const $ = (s) => document.querySelector(s), KEY = "isthmia-page-text";
let LIST = [], READ = [], nb = null, file = null, cur = 0, draft = {}, qs = [], qd = {};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(KEY + k)); localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { return null; } };
const say = (t, bad) => { $("#msg").textContent = t; $("#msg").className = bad ? "bad" : ""; };
const path = (n) => `sites/${n.site}/readings/${n.code}.txt`, qpath = (n) => `sites/${n.site}/readings/${n.code}-questions.json`;
// a line that looks like the start of another scan would break the file
const clean = (t) => t.replace(/^(==|@checked)(?= )/gm, "").replace(/^\n+|\n+$/g, "");
const page = (id) => id.split("_Page_")[1] || id;
let CARDS = false;
const pg = (id) => (CARDS ? id.replace("_", " ") : "p. " + page(id));
const doubts = (t) => (t.match(/\[\?\]|\[illegible\]/g) || []).length;
const who = () => { const n = $("#name").value.trim().replace(/[\n,]/g, " "); return n && `${n}, ${new Date().toLocaleDateString("en-CA")}`; };

// file text <-> {head, scans: [{id, by, t}]}
export function parse(text) {
  const p = text.split(/^== (.+)$/m), scans = [];
  for (let i = 1; i < p.length; i += 2) {
    const m = p[i + 1].match(/^\n@checked ([^\n]*)/);
    scans.push({ id: p[i].trim(), by: m ? m[1] : "", t: (m ? p[i + 1].slice(m[0].length) : p[i + 1]).replace(/^\n+|\n+$/g, "") });
  }
  return { head: p[0], scans };
}
export const write = (f) => f.head + f.scans.map((s) => `== ${s.id}\n${s.by ? `@checked ${s.by}\n` : ""}${s.t}\n`).join("\n");

const drafts = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
function keep() { const d = drafts(); if (Object.keys(draft).length) d[nb.code] = draft; else delete d[nb.code]; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }
const now = (s) => ({ t: s.t, by: s.by, ...draft[s.id] });

async function open(code) {
  const n = READ.find((x) => x.code === code); if (!n) throw new Error(`${code} has no text yet.`);
  say("Loading…");
  const [text, q] = await Promise.all([getText(path(n)), getText(qpath(n))]);
  if (text == null) throw new Error(`${code} has no text yet.`);
  nb = n; file = parse(text); draft = drafts()[nb.code] || {}; cur = 0;
  qs = q ? JSON.parse(q) : []; qd = (store("-q") || {})[nb.code] || {};
  pages(); show(); say("");
}
// questions: qd holds the ones answered or added here and not saved yet, by scan and wording
const qid = (q) => q.scan + "\n" + q.q;
const questions = () => [...qs.map((q) => qd[qid(q)] || q), ...Object.values(qd).filter((q) => !qs.some((k) => qid(k) === qid(q)))];
const asked = (id) => questions().filter((q) => q.scan === id);
const unsaved = () => Object.keys(draft).length + Object.keys(qd).length;
function keepQ() { const d = store("-q") || {}; if (Object.keys(qd).length) d[nb.code] = qd; else delete d[nb.code]; store("-q", d); }
function changeQ(q, c) {
  const id = qid(q), old = qs.find((k) => qid(k) === id), x = { ...(qd[id] || q), ...c };
  if (old && (x.answer || "") === (old.answer || "") && (x.settled || "") === (old.settled || "")) delete qd[id];
  else qd[id] = { ...x, from: qd[id] ? qd[id].from : old ? (old.answer || "") + "|" + (old.settled || "") : null };
  keepQ(); mark();
}
function showQ() {
  const a = asked(file.scans[cur].id);
  $("#qs").innerHTML = a.map((q, i) => `<div class="tq ${q.settled ? "ok" : ""}"><p><b>Question${q.page ? `, p. ${esc(q.page)}` : ""}:</b> ${esc(q.q)}</p>
    <input type="text" data-a="${i}" value="${esc(q.answer)}" placeholder="Your answer" aria-label="Your answer">
    <label><input type="checkbox" data-s="${i}" ${q.settled ? "checked" : ""}> ${q.settled ? `Settled: ${esc(q.settled)}` : "Settled"}</label></div>`).join("");
  $("#qs").querySelectorAll("[data-a]").forEach((e) => (e.oninput = () => changeQ(a[e.dataset.a], { answer: e.value })));
  $("#qs").querySelectorAll("[data-s]").forEach((e) => (e.onchange = () => {
    if (e.checked && !who()) { e.checked = false; return askName(); }
    changeQ(a[e.dataset.s], { settled: e.checked ? who() : "" }); say(""); pages(); showQ();
  }));
}
// to look at: an open question, or not checked yet and something uncertain
const todo = (s) => { const x = now(s); return asked(s.id).some((q) => !q.settled) || (!x.by && doubts(x.t) > 0); };
function nextTodo() {
  const n = file.scans.length;
  for (let k = 1; k <= n; k++) { const i = (cur + k) % n; if (todo(file.scans[i])) { if (i === cur) return say(`This is the last one to look at in ${nb.code}.`); say(""); return go(i); } }
  say(`Nothing left to look at in ${nb.code}.` + (unsaved() ? " Don’t forget to save." : ""));
}
function askName() { const n = prompt("Your name (it is shown with what you check):", ""); if (n && n.trim()) { $("#name").value = n.trim(); $("#name").oninput(); say("Thank you. Now tick the box again."); } else say("Fill in your name first.", true); }

// which lines differ from the saved text: [["-", line], ["+", line]]
export function diff(a, b) {
  a = a.split("\n"); b = b.split("\n");
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0)), out = [];
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { i++; j++; }
    else if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) out.push(["-", a[i++]]);
    else out.push(["+", b[j++]]);
  }
  return out;
}

// ---- the checklist
const view2 = (list) => { $("#list").hidden = !list; $("#edit").hidden = list; $("#tolist").hidden = list; };
async function inBatches(a, f) { const out = []; for (let i = 0; i < a.length; i += 6) out.push(...await Promise.all(a.slice(i, i + 6).map(f))); return out; }
// what the log needs from one file; remembered by the file's sha, so only files that changed are fetched again
async function summary(n, f, kind, memo) {
  if (!f) return null;
  if (memo[f.sha]) return memo[f.sha];
  const text = await getText(kind === "q" ? qpath(n) : path(n));
  if (kind === "q") return (memo[f.sha] = { open: JSON.parse(text).filter((q) => !q.settled).map((q) => q.scan) });
  const S = parse(text).scans, by = S.map((s) => s.by).filter(Boolean).sort((a, b) => (a.split(", ").pop() < b.split(", ").pop() ? 1 : -1));
  return (memo[f.sha] = { read: S.length, done: by.length, last: by[0] || "", todo: S.filter((s) => !s.by && doubts(s.t)).map((s) => s.id) });
}
async function log() {
  view2(true); say("Loading…");
  const old = store("-sum" + (CARDS ? "-cards" : "")) || {}, memo = { ...old }, used = {}, here = {};
  for (const site of new Set(LIST.map((n) => n.site))) for (const f of await listFiles(`sites/${site}/readings`)) here[`${site}/${f.name}`] = f;
  READ = LIST.filter((n) => here[`${n.site}/${n.code}.txt`]);
  const rows = await inBatches(READ, async (n) => {
    const t = here[`${n.site}/${n.code}.txt`], q = here[`${n.site}/${n.code}-questions.json`];
    const a = await summary(n, t, "t", memo), b = await summary(n, q, "q", memo);
    used[t.sha] = a; if (q) used[q.sha] = b;
    return { n, ...a, open: b ? b.open : [], look: new Set([...a.todo, ...(b ? b.open : [])]).size };
  });
  store("-sum" + (CARDS ? "-cards" : ""), used);
  const d = drafts(), dq = store("-q") || {};
  $("#log").innerHTML = rows.map((r) => `<tr class="${nb && nb.code === r.n.code ? "on" : ""}"><td><b>${esc(r.n.code)}</b>${d[r.n.code] || dq[r.n.code] ? ` <small class="note">not saved yet</small>` : ""}<td>${r.read} of ${r.n.scans}<td>${r.done}<td><b>${r.look}</b><td>${r.open.length}<td>${esc(r.last) || "—"}
    <td><button class="btn primary" data-open="${esc(r.n.code)}">Check</button> <button class="btn" data-student="${esc(r.n.code)}" title="One file with the scans and the text, for checking without the key">File for students</button>`).join("");
  const un = LIST.filter((n) => !READ.includes(n));
  $("#unsum").textContent = `Not read yet: ${un.length} ${CARDS ? "series" : "notebooks"}, ${un.reduce((a, n) => a + n.scans, 0).toLocaleString()} scans`;
  $("#unread").textContent = un.map((n) => `${n.code} (${n.scans})`).join(", ");
  $("#log").querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => pick(b.dataset.open).catch(fail)));
  $("#log").querySelectorAll("[data-student]").forEach((b) => (b.onclick = () => student(b.dataset.student).catch(fail)));
  say("");
}
const fail = (e) => say(e.message, true);
async function pick(code) { if (!nb || nb.code !== code) await open(code); scans(); $("#todo").scrollIntoView({ behavior: "smooth" }); }
function scans() {
  const S = file.scans.map((s, i) => ({ s, i, x: now(s) })), a = S.filter((k) => todo(k.s)), rest = S.filter((k) => !todo(k.s));
  $("#log").querySelectorAll("tr").forEach((r) => r.classList.toggle("on", r.querySelector("b").textContent === nb.code));
  $("#todo").hidden = false;
  $("#todo").innerHTML = `<h2>${esc(nb.code)}: ${a.length} to look at</h2><ul class="cl-scans">${a.map(({ s, i, x }) => {
    const n = doubts(x.t), l = x.t.split("\n").find((k) => doubts(k)) || "", at = Math.max(0, l.search(/\[\?\]|\[illegible\]/) - 70);
    return `<li><button data-i="${i}"><b>${esc(pg(s.id))}</b><span>${asked(s.id).filter((q) => !q.settled).map((q) => `<span class="q">Question: ${esc(q.q)}</span><br>`).join("")}${n && !x.by ? `${n} uncertain<small>${at ? "…" : ""}${esc(l.slice(at, at + 130))}</small>` : ""}</span></button></li>`; }).join("")}</ul>
    <h3>The other ${CARDS ? "cards" : "pages"}</h3><div class="cl-rest">${rest.map(({ s, i, x }) => `<button class="btn ${x.by ? "done" : ""}" data-i="${i}" ${x.by ? `title="Checked: ${esc(x.by)}"` : ""}>${esc(page(s.id))}${x.by ? " ✓" : ""}</button>`).join("")}</div>`;
  $("#todo").querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { view2(false); say(""); go(+b.dataset.i); scrollTo(0, 0); }));
}
// one HTML file with the scans and the text, for people without the key; their corrections come back through "Load a student’s file"
async function student(code) {
  if (!nb || nb.code !== code) await open(code);
  if (unsaved()) return say("Save your changes first, so the file has the newest text.", true);
  const r = await fetch("student.html", { cache: "no-store" }); if (!r.ok) throw new Error("The student file couldn’t be made. Try again.");
  const data = { notebook: code, cards: CARDS, img: nb.img, scans: file.scans.map((s) => ({ id: s.id, t: s.t, by: s.by, look: todo(s), q: asked(s.id).filter((q) => !q.settled).map((q) => q.q) })) };
  const html = (await r.text()).replace("__CODE__", () => esc(code)).replace("__DATA__", () => JSON.stringify(data).replace(/</g, "\\u003c"));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([html], { type: "text/html" })); a.download = `${code}-check.html`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  say(`${code}-check.html is in your downloads. Send it to the students; they send back a small file, which you load here.`);
}
function pages() {
  $("#pg").innerHTML = file.scans.map((s, i) => { const x = now(s); return `<option value="${i}">${esc(page(s.id))}${draft[s.id] ? " •" : x.by ? " ✓" : ""}${todo(s) ? " ?" : ""}</option>`; }).join("");
  $("#pg").value = cur; $("#nb").value = nb.code;
}
let view = { z: 1, x: 0, y: 0 };
const place = () => {
  const im = $("#img"), [w, h] = fitted(im);
  if (view.z <= 1) view = { z: 1, x: 0, y: 0 };
  [view.x, view.y] = keepInside(view.x, view.y, w * view.z, h * view.z, im.clientWidth, im.clientHeight);
  im.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.z})`;
};
function show() {
  const s = file.scans[cur], x = now(s), im = $("#img"), q = encodeURIComponent(s.id);
  im.onerror = () => { im.onerror = null; im.src = `${nb.img}${q}.jpg`; };
  im.src = `${nb.img}optimized/1600/webp/${q}.webp`; im.alt = "Scan " + s.id;
  view = { z: 1, x: 0, y: 0 }; place();
  $("#t").value = x.t; $("#t").scrollTop = 0; $("#ok").checked = !!x.by;
  showQ(); mark();
}
function mark() {
  const s = file.scans[cur], x = now(s), n = unsaved();
  $("#t").classList.toggle("changed", x.t !== s.t);
  const d = x.t === s.t ? [] : diff(s.t, x.t);
  // what is uncertain, line by line, until the scan is ticked as checked; a click finds the line in the text
  const u = x.by ? [] : x.t.split("\n").map((l, i) => [l, i]).filter(([l]) => doubts(l));
  $("#un").hidden = !u.length;
  $("#un").innerHTML = u.length ? `<b>Uncertain: ${doubts(x.t)}</b>${u.map(([l, i]) => `<button data-l="${i}" title="Find it in the text">${esc(l)}</button>`).join("")}` : "";
  $("#diff").hidden = !d.length; $("#diff div").innerHTML = d.map(([k, l]) => `<p class="${k === "-" ? "old" : "new"}">${k === "-" ? "−" : "+"} ${esc(l) || "(empty line)"}</p>`).join("");
  $(".tx-ok span").textContent = x.by ? `Checked: ${x.by}` : "I have checked this against the scan";
  $("#save").disabled = !n; $("#save").textContent = n ? `Save ${n} ${n === 1 ? "change" : "changes"}` : "Save";
}
function findLine(i) {
  const t = $("#t"), L = t.value.split("\n"), at = L.slice(0, i).reduce((n, l) => n + l.length + 1, 0);
  t.focus(); t.setSelectionRange(at, at + L[i].length);
  t.scrollTop = (i / L.length) * t.scrollHeight - t.clientHeight / 3;
}
function change(id, c) {
  const s = file.scans.find((k) => k.id === id), x = { ...now(s), ...c };
  if (x.t === s.t && x.by === s.by) delete draft[id]; else draft[id] = { t: x.t, by: x.by, from: draft[id] ? draft[id].from : s.t };
  keep();
}
function go(i) { if (i < 0 || i >= file.scans.length) return; cur = i; pages(); show(); }

async function save() {
  const ids = Object.keys(draft), qids = Object.keys(qd); if (!unsaved()) return;
  $("#save").disabled = true; say("Saving…");
  try {
    const fresh = parse(await getText(path(nb))), clash = [], done = [];
    for (const id of ids) {
      const s = fresh.scans.find((k) => k.id === id);
      if (!s || s.t !== draft[id].from) { clash.push(page(id)); continue; }
      s.t = clean(draft[id].t); s.by = draft[id].by; done.push(id);
    }
    const files = done.length ? [{ path: path(nb), text: write(fresh) }] : [], qdone = [];
    let fq = qs;
    if (qids.length) {
      fq = JSON.parse((await getText(qpath(nb))) || "[]");
      for (const id of qids) {
        const { from, ...x } = qd[id], k = fq.find((q) => qid(q) === id);
        if (k ? (k.answer || "") + "|" + (k.settled || "") !== from : from !== null) { clash.push(page(x.scan) + " (question)"); continue; }
        if (k) Object.assign(k, x); else fq.push(x);
        qdone.push(id);
      }
      if (qdone.length) files.push({ path: qpath(nb), text: JSON.stringify(fq, null, 1) + "\n" });
    }
    const said = [done.length && `${done.length} ${done.length === 1 ? "scan" : "scans"} checked or corrected`, qdone.length && `${qdone.length} ${qdone.length === 1 ? "question" : "questions"}`].filter(Boolean).join(", ");
    if (files.length) await putFiles(files, `${nb.code}: ${said}`);
    done.forEach((id) => delete draft[id]); keep(); qdone.forEach((id) => delete qd[id]); keepQ();
    file = fresh; qs = fq; pages(); show();
    if (!$("#list").hidden) { await log(); scans(); }
    if (clash.length) say(`${CARDS ? "Cards" : "Pages"} ${clash.join(", ")}: somebody else changed the text since you opened it. Your version is still here; copy it, reload, and put it in again.`, true);
    else say("Saved. Choose Publish when you want it on the public site.");
  } catch (e) { say(e.message, true); mark(); }
}
// the file a student sends back ("Download my corrections" in the stand-alone file). Nothing is saved or ticked as checked here:
// corrected texts and comments (as questions) wait for the person with the key to look them over
async function corrections(f) {
  try {
    const d = JSON.parse(await f.text());
    if (!READ.some((n) => n.code === d.notebook)) throw new Error(`There is no text for ${d.notebook} here.`);
    if (!nb || d.notebook !== nb.code) await open(d.notebook);
    let n = 0, c = 0; const old = [], from = String(d.checkedBy || "a student").slice(0, 60);
    for (const s of d.scans) {
      const here = file.scans.find((k) => k.id === s.id), says = String(s.comment || "").trim().replace(/\s+/g, " ");
      if (!here) continue;
      if (says) { const q = { scan: s.id, page: "", q: `${from} says: ${says}`, answer: "", settled: "" }; if (!questions().some((k) => qid(k) === qid(q))) { changeQ(q, {}); c++; } }
      if (!s.changed) continue;
      if (here.t.trim() !== String(s.before).trim()) { old.push(page(s.id)); continue; }
      change(s.id, { t: clean(String(s.after)), by: "" }); n++;
      const q = { scan: s.id, page: "", q: `${from} changed the text of ${CARDS ? "this card" : "these pages"}. Is it right?`, answer: "", settled: "" }; if (!questions().some((k) => qid(k) === qid(q))) changeQ(q, {});
    }
    pages(); show(); view2(true); scans(); say(`From ${from}: ${n} corrected ${n === 1 ? "scan" : "scans"} and ${c} ${c === 1 ? "comment" : "comments"}. They are in the list below; look them over, then Save.` + (old.length ? ` Not loaded, because the text here has changed since: ${old.join(", ")}.` : ""), old.length > 0);
  } catch (e) { say("That file couldn’t be used: " + e.message, true); }
}

(async () => {
  const ask = new URLSearchParams(location.search), want = ask.get("notebook"), scan = ask.get("scan");
  if (ask.get("show") === "cards") CARDS = true;
  await unlock(CARDS ? "Card text" : "Page text");
  LIST = await (await fetch("list.json", { cache: "no-store" })).json();
  if (want) CARDS = LIST.some((n) => n.code === want && n.site === "inventory");
  LIST = LIST.filter((n) => (n.site === "inventory") === CARDS);
  if (CARDS) {
    document.title = "Card text — Isthmia Archives"; document.body.classList.add("cards");
    for (const [id, t] of [["what", "Card text"], ["col1", "Series"], ["l1", "Series"], ["l2", "Card"]]) $("#" + id).textContent = t;
    $("#intro").textContent = $("#intro").textContent.replace("Pages", "Cards").replace("other pages", "other cards");
    $("#t").setAttribute("aria-label", "Text of this card"); $("#prev").setAttribute("aria-label", "Previous card"); $("#next").setAttribute("aria-label", "Next card");
  }
  try { $("#name").value = localStorage.getItem(KEY + "-name") || ""; } catch {}
  $("#nb").onchange = (e) => open(e.target.value).catch(fail);
  $("#nexttodo").onclick = nextTodo;
  $("#tolist").onclick = () => log().then(scans).catch(fail);
  $("#pg").onchange = (e) => go(+e.target.value);
  $("#prev").onclick = () => go(cur - 1); $("#next").onclick = () => go(cur + 1);
  $("#t").oninput = () => { change(file.scans[cur].id, { t: $("#t").value }); mark(); };
  $("#name").oninput = () => { try { localStorage.setItem(KEY + "-name", $("#name").value); } catch {} };
  $("#ok").onchange = () => {
    if ($("#ok").checked && !who()) { $("#ok").checked = false; return askName(); }
    change(file.scans[cur].id, { by: $("#ok").checked ? who() : "" }); pages(); mark(); say("");
  };
  $("#un").onclick = (e) => { const b = e.target.closest("[data-l]"); if (b) findLine(+b.dataset.l); };
  $("#save").onclick = save;
  $("#publish").onclick = async () => {
    if (unsaved()) return say("Save your changes first.", true);
    try { await publishSite((nb || LIST[0]).site); say("Publishing. It takes about 2 minutes."); } catch (e) { say(e.message, true); }
  };
  $("#load").onclick = () => $("#file").click();
  $("#file").onchange = (e) => { if (e.target.files[0]) corrections(e.target.files[0]); e.target.value = ""; };
  const box = $("#box"); let d = null;
  box.addEventListener("wheel", (e) => {
    e.preventDefault(); const b = box.getBoundingClientRect(), px = e.clientX - b.left - b.width / 2, py = e.clientY - b.top - b.height / 2;
    const z = Math.max(1, Math.min(8, view.z * wheelZoom(e))); view.x = px - (px - view.x) * z / view.z; view.y = py - (py - view.y) * z / view.z; view.z = z; place();
  }, { passive: false });
  box.addEventListener("dblclick", () => { view = { z: view.z > 1 ? 1 : 2.2, x: 0, y: 0 }; place(); });
  box.addEventListener("pointerdown", (e) => { d = [e.clientX - view.x, e.clientY - view.y]; box.setPointerCapture(e.pointerId); });
  box.addEventListener("pointermove", (e) => { if (d && view.z > 1) { view.x = e.clientX - d[0]; view.y = e.clientY - d[1]; place(); } });
  for (const t of ["pointerup", "pointercancel"]) box.addEventListener(t, () => (d = null));
  addEventListener("beforeunload", () => { if (nb) keep(); });
  await log();
  $("#nb").innerHTML = READ.map((n) => `<option>${esc(n.code)}</option>`).join("");
  if (want) await pick(want);
  const i = want && scan ? file.scans.findIndex((s) => s.id === scan) : -1;
  if (i >= 0) { view2(false); go(i); scrollTo(0, 0); }
})().catch(fail);
