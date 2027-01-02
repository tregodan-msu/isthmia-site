// Lock for the admin pages (every site's editor and the overview). One GitHub key works for all of them: a fine-grained
// token with Contents read & write on the private repo. The page opens only if the key can change that repo, and the
// same key commits settings (view names, viewer settings, pins, features) straight to it, which republishes the sites.
// The sites share one address (tregodan-msu.github.io), so entering the key once unlocks every admin page in that browser.
// Note: the pages' code and the published data are public anyway; what the key protects is changing anything.
const KEY = "isthmia-gh-key";
const REPO = (window.GA_CONFIG && window.GA_CONFIG.adminRepo) || "tregodan-msu/isthmia";
export const API = (window.GA_CONFIG && window.GA_CONFIG.githubApi) || "https://api.github.com"; // githubApi: only for local tests
const store = {
  get: () => { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch { return null; } },
  set: (v, remember) => { try { (remember ? localStorage : sessionStorage).setItem(KEY, v); } catch {} },
  clear: () => { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch {} },
};
export const gh = { repo: REPO, token: null, user: "" };
export const H = (t) => ({ Authorization: "Bearer " + t, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function check(token) {
  let r;
  try { r = await fetch(`${API}/repos/${REPO}`, { headers: H(token), cache: "no-store" }); }
  catch { throw new Error("Couldn’t reach GitHub. Check the connection and try again."); }
  if (r.status === 401) throw new Error("GitHub didn’t accept this key (mistyped, expired or revoked).");
  if (r.status === 403 || r.status === 404) throw new Error(`This key doesn’t have access to ${REPO}.`);
  if (!r.ok) throw new Error("GitHub said " + r.status + ". Try again in a moment.");
  const d = await r.json();
  if (!(d.permissions && (d.permissions.push || d.permissions.admin))) throw new Error(`This key can read ${REPO} but not change it.`);
  const u = await fetch(`${API}/user`, { headers: H(token) }).then((x) => (x.ok ? x.json() : {})).catch(() => ({}));
  return u.login || "";
}

// Shows the lock screen until a working key is entered. Resolves once the page may load.
export async function unlock(title = "Admin") {
  const saved = store.get();
  if (saved) {
    try { gh.user = await check(saved); gh.token = saved; return open(); }
    catch (e) { if (/accept|access|change/.test(e.message)) store.clear(); else return lockScreen(title, e.message); }
  }
  return lockScreen(title, "");
}
function open() { document.body.classList.remove("locked"); addSignOut(); return gh; }
function lockScreen(title, msg) {
  return new Promise((resolve) => {
    const g = document.createElement("div");
    g.className = "gate";
    g.innerHTML = `<form class="gate-card"><div class="gate-mark">🔒</div><h2>${esc(title)}</h2>
      <p>This page is for the archive team. Enter the GitHub key (the same one for every Isthmia archive).</p>
      <input type="password" autocomplete="current-password" placeholder="github_pat_…" aria-label="GitHub key" required>
      <label class="gate-check"><input type="checkbox" checked> Remember on this device</label>
      <p class="gate-err" role="alert">${esc(msg)}</p>
      <button class="btn primary" type="submit">Unlock</button>
      <details><summary>Making a key</summary><p>GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Resource owner
      <b>${esc(REPO.split("/")[0])}</b>, only the repository <b>${esc(REPO.split("/")[1])}</b>, permission <b>Contents: Read and write</b>.
      Share it only with people who should be able to change the sites.</p></details>
      <a class="gate-back" href="${document.querySelector(".brand")?.getAttribute("href") || "./"}">← Back to the public site</a></form>`;
    document.body.appendChild(g);
    const f = g.querySelector("form"), inp = f.querySelector("input[type=password]"), err = f.querySelector(".gate-err");
    inp.focus();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const t = inp.value.trim(); if (!t) return;
      err.textContent = "Checking…"; f.querySelector("button").disabled = true;
      try {
        gh.user = await check(t); gh.token = t; store.set(t, f.querySelector(".gate-check input").checked);
        g.remove(); resolve(open());
      } catch (x) { err.textContent = x.message; f.querySelector("button").disabled = false; inp.select(); }
    };
  });
}
function addSignOut() {
  const host = document.querySelector(".ed-actions, .adm-actions");
  if (!host || host.querySelector(".signout")) return;
  const b = Object.assign(document.createElement("button"), { className: "btn ghost signout", textContent: gh.user ? `${gh.user} · Lock` : "Lock", title: "Forget the GitHub key in this browser" });
  b.onclick = () => { store.clear(); location.reload(); };
  host.appendChild(b);
}

// Commit a JSON file to the private repo (creates or replaces it). The commit starts the publish workflow.
export async function putJson(path, obj, message) {
  if (!gh.token) throw new Error("Locked: enter the GitHub key first.");
  const url = `${API}/repos/${REPO}/contents/${path.split("/").map(encodeURIComponent).join("/")}`;
  const cur = await fetch(url, { headers: H(gh.token), cache: "no-store" });
  const sha = cur.ok ? (await cur.json()).sha : undefined;
  if (!cur.ok && cur.status !== 404) throw new Error("GitHub said " + cur.status + " reading " + path);
  const bytes = new TextEncoder().encode(JSON.stringify(obj, null, 1) + "\n");
  let bin = ""; for (const b of bytes) bin += String.fromCharCode(b);
  const res = await fetch(url, { method: "PUT", headers: { ...H(gh.token), "Content-Type": "application/json" },
    body: JSON.stringify({ message: message + (gh.user ? ` (${gh.user})` : ""), content: btoa(bin), sha }) });
  if (!res.ok) { const t = await res.text(); throw new Error("GitHub said " + res.status + ": " + t.slice(0, 160)); }
  return res.json();
}

// Read a text file from the private repo as it is now (null if there is none).
const BRANCH = (window.GA_CONFIG && window.GA_CONFIG.adminBranch) || "main";
const enc = (path) => path.split("/").map(encodeURIComponent).join("/");
export async function ghCall(path, opts = {}, raw = false) {
  if (!gh.token) throw new Error("Locked: enter the GitHub key first.");
  const headers = { ...H(gh.token), ...(raw ? { Accept: "application/vnd.github.raw+json" } : {}), ...(opts.body ? { "Content-Type": "application/json" } : {}) };
  let res;
  try { res = await fetch(`${API}/repos/${REPO}${path}`, { cache: "no-store", ...opts, headers }); }
  catch { throw new Error("Couldn’t reach GitHub. Check the connection and try again."); }
  if (!res.ok) { const e = new Error(`GitHub said ${res.status}: ${(await res.text()).slice(0, 160)}`); e.status = res.status; throw e; }
  return raw ? res.text() : res.json();
}
export async function getText(path) {
  try { return await ghCall(`/contents/${enc(path)}?ref=${BRANCH}`, {}, true); }
  catch (e) { if (e.status === 404) return null; throw e; }
}

// A file's text by its git hash (the sha that listFiles gives). The text of a hash never changes, so it can be kept on the device.
export const getBlob = (sha) => ghCall(`/git/blobs/${sha}`, {}, true);

// The files in a folder of the private repo: [{name, sha, …}]. The sha changes when the file does.
export async function listFiles(path) {
  try { return await ghCall(`/contents/${enc(path)}?ref=${BRANCH}`); }
  catch (e) { if (e.status === 404) return []; throw e; }
}

// Rebuild the public site from what is in the repo now.
export const publishSite = (site) => ghCall("/dispatches", { method: "POST", body: JSON.stringify({ event_type: "publish", client_payload: { site } }) }, true);
// Start another workflow of the private repo by its repository_dispatch type (e.g. "check-uploads": admin overview).
export const dispatch = (type, payload = {}) => ghCall("/dispatches", { method: "POST", body: JSON.stringify({ event_type: type, client_payload: payload }) }, true);

// Commit several text files ([{path, text}]) in one commit, so the sites publish once.
export async function putFiles(files, message) {
  const post = (p, body, method = "POST") => ghCall(p, { method, body: JSON.stringify(body) });
  for (let attempt = 0; attempt < 4; attempt++) {
    const tip = (await ghCall(`/git/ref/heads/${BRANCH}`)).object.sha;
    const tree = [];
    for (const f of files) tree.push({ path: f.path, mode: "100644", type: "blob", sha: (await post("/git/blobs", { content: f.text, encoding: "utf-8" })).sha });
    const base = (await ghCall(`/git/commits/${tip}`)).tree.sha;
    const t = await post("/git/trees", { base_tree: base, tree });
    const c = await post("/git/commits", { message: message + (gh.user ? ` (${gh.user})` : "") + "\n\n" + files.map((f) => f.path).join("\n"), tree: t.sha, parents: [tip] });
    try { await post(`/git/refs/heads/${BRANCH}`, { sha: c.sha, force: false }, "PATCH"); return c.sha; }
    catch (e) { if (e.status === 422 || e.status === 409) continue; throw e; }   // someone saved in between: redo on top
  }
  throw new Error("Several people are saving at once. Wait a moment and save again.");
}
