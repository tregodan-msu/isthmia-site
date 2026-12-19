// To decide: everything a person has to settle about the cards and notebooks, on one page (locked with the GitHub key).
//   Questions      every open question of every collection (sites/<site>/readings/<code>-questions.json), with the scan.
//                  An answer can change the record itself: an option button, or "Change a field" (applied only when the
//                  outcome is Done; until then the question says so). Four outcomes:
//                  Done (the record is changed, or needs no change), Needs the object, Can't be known, Still open.
//   Storeroom      what someone has to look at on the object itself, by where it is stored (printable; kept on this device offline)
//   Can't be known the doubt is kept for good, and shown on the public record in the field "Uncertain"
//   Check cards    cards read by computer: scan, text and fields side by side, "Looks right" with one key; or a grid of the
//                  cards with nothing marked unsure, to tick off many at once
//   Done           what has been decided, to look back or reopen
// Nothing is saved until Save; unsaved work stays in this browser. Save makes one commit with every file it touches, and
// leaves out anything somebody else has changed since this page loaded (it says which). Saving does not publish; Publish does.
// The question format is in scripts/readings.py. Rescanned cards come as questions with "kind": "rescan" (check_uploads.py).
import { unlock, getText, getBlob, listFiles, putFiles } from "../../js/gate.js?v=0eb0d1eb2f";
import { publish, resume } from "../../js/publishing.js?v=0eb0d1eb2f";
import { parseCSV, toCSV } from "../../js/csv.js?v=0eb0d1eb2f";
import { wheelZoom, keepInside, fitted } from "../../js/panzoom.js?v=0eb0d1eb2f";
import { parse, write, clean, status } from "../text/format.js?v=0eb0d1eb2f";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const KEY = "isthmia-decide", NAME = "isthmia-page-text-name";  // the name is shared with the page Page text
const SITES = ["inventory", "notebooks"], REC_DIR = "sites/inventory/data/records", DOUBT = "Uncertain";
const CARD_FIELDS = ["Inventory number", "Object type", "Material", "Area", "Trench", "Found at", "Date found", "Context", "Grid", "Level", "Basket", "Lot",
  "Description", "Measurements", "Dating on the card", "Notebook page", "Notebook (as written)", "Related objects", "Photo numbers", "Publications", "Storage", "Written by", "Unsure about"];
const LONG = new Set(["Description", "Unsure about", "Photo numbers", "Publications", "Related objects"]);  // a text box across the form
const NOT_A_FIELD = new Set(["ID", "File name", "Image_URL", "Series", "Reading"]);
const LABEL = { open: "Open", answered: "Answered, not done yet", done: "Done", object: "Needs the object", unknowable: "Can’t be known" };
const OUT = [["done", "✓ Done"], ["object", "Needs the object"], ["unknowable", "Can’t be known"], ["open", "Still open"]];
const QFIELDS = ["answer", "status", "settled", "set", "doubt"];
const today = () => new Date().toLocaleDateString("en-CA");
const who = () => { const n = $("#name").value.trim().replace(/[\n,]/g, " "); return n && `${n}, ${today()}`; };
const HUB = [{ name: "Isthmia Archives", url: new URL("../../", location.href).href }];  // where a publish from here ends up
const say = (t, bad) => { $("#msg").textContent = t; $("#msg").className = bad ? "bad" : ""; };
const series = (id) => (String(id).match(/^[A-ZΣ]+/) || [""])[0];
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const enc = encodeURIComponent;

// files are kept on this device by their git hash: opening the page again fetches only what changed
const idb = (() => {
  let p;
  const open = () => (p ||= new Promise((ok, no) => { const r = indexedDB.open("isthmia-decide", 1); r.onupgradeneeded = () => r.result.createObjectStore("blobs"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const tx = async (mode, fn) => { try { const db = await open(); return await new Promise((ok, no) => { const t = db.transaction("blobs", mode), q = fn(t.objectStore("blobs")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); } catch { return undefined; } };
  return { get: (k) => tx("readonly", (s) => s.get(k)), put: (k, v) => tx("readwrite", (s) => s.put(v, k)), keys: () => tx("readonly", (s) => s.getAllKeys()), del: (k) => tx("readwrite", (s) => s.delete(k)) };
})();
async function blobText(sha) { const hit = await idb.get(sha); if (typeof hit === "string") return hit; const t = await getBlob(sha); idb.put(sha, t); return t; }

// ------------------------------------------------------------------ state
let IMG = {}, ITEMS = [], ROWS = new Map(), HEADERS = [], TXTFILES = {}, TXT = {};
let tab = "q", only = "", cardMode = "one", cardId = null, trail = [], gridPage = 0, sel = new Set(), loaded = false;
// unsaved work: q[item key] = {from: the question as loaded (JSON) or null for a new one, path, site, code, orig, answer, status, settled, set, doubt}
//               c[card ID] = {from: {fields, text}, fields, text, ok}
let D = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || { q: {}, c: {} }; } catch { return { q: {}, c: {} }; } })();
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} mark(); };
const unsaved = () => Object.keys(D.q).length + Object.keys(D.c).length;
const kOf = (path, q) => path + "\n" + q.scan + "\n" + q.q;

async function loadAll() {
  say("Loading…");
  const list = await (await fetch("../text/list.json", { cache: "no-store" })).json();
  for (const n of list) IMG[n.site] = n.img;
  const used = new Set(), items = [], txt = {};
  for (const site of SITES) {
    for (const f of await listFiles(`sites/${site}/readings`)) {
      const path = `sites/${site}/readings/${f.name}`;
      if (f.name.endsWith("-questions.json")) {
        used.add(f.sha);
        const code = f.name.slice(0, -"-questions.json".length);
        JSON.parse(await blobText(f.sha)).forEach((q) => items.push({ key: kOf(path, q), path, site, code, q }));
      } else if (site === "inventory" && f.name.endsWith(".txt")) { used.add(f.sha); txt[f.name.slice(0, -4)] = { path, sha: f.sha }; }
    }
  }
  const files = (await listFiles(REC_DIR)).filter((f) => f.name.endsWith(".csv")).sort((a, b) => a.name.localeCompare(b.name));
  const rfiles = await Promise.all(files.map(async (f) => {
    used.add(f.sha);
    const t = parseCSV(await blobText(f.sha)), headers = (t.shift() || []).map(String);
    return { path: `${REC_DIR}/${f.name}`, headers, rows: t.filter((r) => r.some((v) => v !== "")).map((r) => Object.fromEntries(headers.map((h, j) => [h, r[j] ?? ""]))) };
  }));
  ROWS = new Map(); HEADERS = [];
  for (const f of rfiles) { for (const h of f.headers) if (!HEADERS.includes(h)) HEADERS.push(h); for (const r of f.rows) ROWS.set(r.ID, { r, path: f.path }); }
  for (const [k, d] of Object.entries(D.q)) if (d.from === null && !items.some((i) => i.key === k)) items.push({ key: k, path: d.path, site: d.site, code: d.code, q: d.orig });
  ITEMS = items; TXT = {}; TXTFILES = txt;
  idb.keys().then((ks) => (ks || []).forEach((k) => { if (!used.has(k)) idb.del(k); }));
  loaded = true; say("");
}
async function cardText(s) { if (!TXT[s] && TXTFILES[s]) TXT[s] = parse(await blobText(TXTFILES[s].sha)); return TXT[s]; }

// ------------------------------------------------------------------ questions
const pick = (d) => Object.fromEntries(QFIELDS.filter((k) => d[k] !== undefined).map((k) => [k, d[k]]));
const cur = (it) => ({ ...it.q, ...(D.q[it.key] ? pick(D.q[it.key]) : {}) });
const sameQ = (a, b) => status(a) === status(b) && (a.answer || "") === (b.answer || "") && (a.settled || "") === (b.settled || "") && JSON.stringify(a.set || {}) === JSON.stringify(b.set || {}) && (a.doubt || "") === (b.doubt || "");
const stale = (it) => { const d = D.q[it.key]; return !!d && d.from !== null && d.from !== JSON.stringify(it.q); };  // the file changed under unsaved work
const rec = (it) => (it.site === "inventory" ? (ROWS.get(it.q.scan) || {}).r : null);
const title = (it) => { const r = rec(it); return r ? r["Inventory number"] || it.q.scan : it.site === "inventory" ? it.q.scan : `${it.code}, p. ${it.q.page || it.q.scan.split("_Page_")[1] || ""}`; };
function img(scan, site, size) {
  const r = site === "inventory" && (ROWS.get(scan) || {}).r, file = (r && r["File name"]) || scan + ".jpg", base = IMG[site] || "";
  return { s: `${base}optimized/${size}/webp/${enc(file.replace(/\.\w+$/, ""))}.webp`, o: base + enc(file) };
}
function edit(it, c) {
  const d = D.q[it.key] || { from: JSON.stringify(it.q), path: it.path, site: it.site, code: it.code };
  Object.assign(d, c);
  if (d.from !== null && sameQ({ ...it.q, ...pick(d) }, it.q)) delete D.q[it.key]; else D.q[it.key] = d;
  keep();
}
const guessDoubt = (x) => (x.options || []).length > 1 ? x.options.map((o) => o.label).join(" or ") + (x.field ? ` (${x.field})` : "") : x.answer || "";
function askName() { $("#name").focus(); say("Fill in your name at the top first: it is saved with each decision.", true); return false; }
function outcome(it, o) {
  const x = cur(it);
  if (o !== "open" && !who()) return askName();
  if (o === "done") edit(it, { status: "done", settled: who() });
  else if (o === "object") edit(it, { status: "object", settled: "" });
  else if (o === "unknowable") edit(it, { status: "unknowable", settled: who(), doubt: x.doubt || guessDoubt(x) });
  else edit(it, { status: "", settled: "" });
  const to = { done: "Done", object: "Storeroom", unknowable: "Can’t be known", open: "Questions" }[o];
  say(tab === (o === "open" ? "q" : o) ? "" : `${title(it)}: moved to ${to}. Save to keep it.`); return true;
}
const visible = (it) => !only || (only.startsWith("site:") ? it.site === only.slice(5) : it.code === only.slice(5));
const inTab = (t) => ITEMS.filter((it) => visible(it) && (t === "q" ? ["open", "answered"].includes(status(cur(it))) : status(cur(it)) === t));

function facts(r) {
  const f = [["Storage", r.Storage], ["Unsure about", r["Unsure about"]], [DOUBT, r[DOUBT]]].filter(([, v]) => v);
  return f.length ? `<dl class="dq-facts">${f.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "";
}
const fieldOpts = (sel) => HEADERS.filter((h) => !NOT_A_FIELD.has(h) || h === sel).concat(HEADERS.includes(DOUBT) ? [] : [DOUBT]).map((h) => `<option ${h === sel ? "selected" : ""}>${esc(h)}</option>`).join("");
// a rescanned card (check_uploads.py, add_cards.py): what the new reading would change, and the text before the rescan
function rescan(x, r) {
  const set = Object.entries(((x.options || [])[0] || {}).set || {});
  return `${set.length && r ? `<table class="dq-diff"><tr><th>Field</th><th>Now</th><th>New reading</th></tr>${set.map(([f, v]) => `<tr><td>${esc(f)}</td><td>${esc(r[f] || "(empty)")}</td><td>${esc(v)}</td></tr>`).join("")}</table>` : ""}
    ${x.before ? `<details class="dq-before"><summary>Text of the card before the rescan</summary><pre>${esc(x.before)}</pre></details>` : ""}`;
}
function card(it) {
  const x = cur(it), st = status(x), r = rec(it), im = img(it.q.scan, it.site, 400), set = Object.entries(x.set || {}), dirty = !!D.q[it.key];
  const where = it.site === "inventory" ? it.code : it.q.scan;
  return `<article class="dq st-${st}${dirty ? " dirty" : ""}" data-k="${esc(it.key)}">
    <button class="dq-img" data-zoom="${esc(it.q.scan)}" data-site="${it.site}" title="Look at the scan"><img loading="lazy" alt="Scan ${esc(it.q.scan)}" src="${esc(im.s)}" data-o="${esc(im.o)}"></button>
    <div class="dq-body">
      <div class="dq-head"><b>${esc(title(it))}</b> <a class="muted" href="../text/?notebook=${enc(it.code)}&scan=${enc(it.q.scan)}" target="_blank" title="The text of this ${it.site === "inventory" ? "card" : "page"}">${esc(where)} ↗</a><span class="dq-st">${LABEL[st]}${dirty ? " · not saved" : ""}</span></div>
      <p class="dq-q">${x.kind === "rescan" ? `<span class="dq-tag">Rescanned</span> ` : ""}${esc(x.q)}</p>
      ${x.kind === "rescan" ? rescan(x, r) : ""}
      ${stale(it) ? `<div class="dq-clash"><b>Somebody else changed this question since you worked on it.</b> Theirs: ${esc([it.q.answer && `answer “${it.q.answer}”`, LABEL[status(it.q)]].filter(Boolean).join(", "))}. <button class="btn small" data-mine>Keep mine</button> <button class="btn small" data-theirs>Use theirs</button></div>` : ""}
      ${r ? facts(r) : ""}
      ${(x.options || []).length ? `<div class="dq-opts">${x.options.map((o, i) => `<button class="btn ${x.answer === o.label ? "on" : ""}" data-opt="${i}" title="${esc(Object.entries(o.set || {}).map(([f, v]) => `${f}: ${v}`).join("; ") || "No change to the record")}">${esc(o.label)}</button>`).join("")}</div>` : ""}
      <textarea data-ans rows="2" placeholder="Your answer">${esc(x.answer || "")}</textarea>
      ${r ? `<div class="dq-set">${set.map(([f, v], i) => `<div class="dq-row"><select data-sf="${i}" aria-label="Field">${fieldOpts(f)}</select><input data-sv="${i}" value="${esc(v)}" aria-label="New value"><small>now: ${esc(r[f] || "(empty)")}</small><button class="btn ghost" data-sx="${i}" aria-label="Don’t change this field">×</button></div>`).join("")}
        ${set.length && st !== "done" ? `<p class="dq-warn">Not in the record yet: ${set.length === 1 ? "this change is" : "these changes are"} made only when the question is <b>✓ Done</b>.</p>` : ""}
        <button class="btn ghost small" data-sadd>+ Change a field of ${esc(title(it))}</button></div>` : ""}
      ${st === "unknowable" ? `<label class="dq-doubt">${r ? "Shown on the public record, as “Uncertain”:" : "What stays uncertain:"}<textarea data-doubt rows="2">${esc(x.doubt || "")}</textarea></label>` : ""}
      <div class="dq-out">${OUT.map(([o, l]) => `<button class="btn ${o === st || (o === "open" && st === "answered") ? "on" : ""}" data-o="${o}">${l}</button>`).join("")}</div>
      ${x.settled ? `<small class="muted">${esc(st === "unknowable" ? "Decided" : "Done")}: ${esc(x.settled)}</small>` : ""}
    </div></article>`;
}

// ------------------------------------------------------------------ the tabs
function render() {
  if (!loaded) return;
  const n = { q: inTab("q").length, object: inTab("object").length, unknowable: inTab("unknowable").length, done: inTab("done").length, cards: cardQueue().length };
  document.querySelectorAll("#tabs [data-tab]").forEach((b) => { b.classList.toggle("on", b.dataset.tab === tab); b.querySelector("span").textContent = n[b.dataset.tab]; });
  const m = $("#main");
  if (tab === "cards") return renderCards();
  const list = inTab(tab);
  if (tab === "q") {
    list.sort((a, b) => (status(cur(a)) === "answered" ? 0 : 1) - (status(cur(b)) === "answered" ? 0 : 1));
    m.innerHTML = `<p class="adm-intro">Every open question. A button under the question answers it and makes the change it names; or write an answer, change a field below it, and choose an outcome. <b>Needs the object</b> puts it on the Storeroom list; <b>Can’t be known</b> keeps the doubt and shows it on the public record. Nothing is saved until Save.</p>`
      + (list.length ? list.map(card).join("") : `<p class="dc-none">No open questions${only ? " here" : ""}.</p>`);
  } else if (tab === "object") {
    const g = new Map();
    for (const it of list) { const r = rec(it), k = r ? (r.Storage || "").trim() || "Storage not known" : "Notebooks: look at the notebook itself"; (g.get(k) || g.set(k, []).get(k)).push(it); }
    m.innerHTML = `<p class="adm-intro">What someone has to look at on the object itself, by where it is stored. Print it or open it on a phone: answers stay on the device until Save, also without a connection. <button class="btn" data-print>Print the list</button></p>`
      + ([...g].sort(([a], [b]) => natural(a, b)).map(([k, its]) => `<h2 class="dc-group">${esc(k)} <span class="muted">${its.length}</span></h2>${its.map(card).join("")}`).join("") || `<p class="dc-none">Nothing waits for the storeroom${only ? " here" : ""}.</p>`);
  } else if (tab === "unknowable") {
    m.innerHTML = `<p class="adm-intro">Settled as not knowable. The text under each is put in the public record’s field <b>Uncertain</b> when it is saved; edit it there or here. <b>Still open</b> takes a question back.</p>` + (list.map(card).join("") || `<p class="dc-none">Nothing here yet.</p>`);
  } else {
    list.sort((a, b) => (cur(b).settled || "").split(", ").pop().localeCompare((cur(a).settled || "").split(", ").pop()));
    m.innerHTML = `<p class="adm-intro">Decided, newest first. <b>Still open</b> takes one back.</p>` + (list.slice(0, 300).map(card).join("") || `<p class="dc-none">Nothing done yet.</p>`);
  }
  m.querySelectorAll(".dq-img img").forEach((im) => (im.onerror = () => { im.onerror = null; im.src = im.dataset.o; }));
}
function fillOnly() {
  const codes = [...new Set(ITEMS.map((it) => it.code))].sort(natural), s = $("#only");
  s.innerHTML = `<option value="">Everything</option><option value="site:inventory">All cards</option><option value="site:notebooks">All notebooks</option>${codes.map((c) => `<option value="code:${esc(c)}">${esc(c)}</option>`).join("")}`;
  s.value = only;
}
function mark() {
  const n = unsaved();
  $("#save").disabled = !n; $("#save").textContent = n ? `Save ${n} ${n === 1 ? "change" : "changes"}` : "Save";
}

// ------------------------------------------------------------------ Check cards
const unchecked = (r) => /not checked/i.test(r.Reading || "");
const hasQuestion = (id) => ITEMS.some((it) => it.q.scan === id && ["open", "answered", "object"].includes(status(cur(it))));
function cardQueue() {
  const out = [];
  for (const { r } of ROWS.values()) if (unchecked(r) && !(D.c[r.ID] && D.c[r.ID].ok) && (!only || only === "site:inventory" || only === "code:" + series(r.ID))) out.push(r);
  return out.sort((a, b) => (b["Unsure about"] ? 1 : 0) - (a["Unsure about"] ? 1 : 0) || natural(a.ID, b.ID));
}
const cval = (r, f) => { const d = D.c[r.ID]; return d && d.fields && f in d.fields ? d.fields[f] : r[f] ?? ""; };
function cedit(r, c, text) {
  const d = D.c[r.ID] || { from: { fields: {} }, fields: {} };
  if (d.from.text === undefined && text !== undefined) d.from.text = text;  // the card's text as loaded, to see at Save whether somebody changed it meanwhile
  if (c.field) { if (!(c.field in d.from.fields)) d.from.fields[c.field] = r[c.field] ?? ""; d.fields[c.field] = c.value; if (c.value === d.from.fields[c.field]) { delete d.fields[c.field]; delete d.from.fields[c.field]; } }
  if ("text" in c) d.text = c.text === d.from.text ? undefined : c.text;
  if ("ok" in c) d.ok = c.ok;
  if (!Object.keys(d.fields).length && d.text === undefined && !d.ok) delete D.c[r.ID]; else D.c[r.ID] = d;
  keep();
}
async function renderCards() {
  const m = $("#main"), q = cardQueue(), unsure = q.filter((r) => r["Unsure about"]).length, plain = q.filter((r) => !r["Unsure about"] && !hasQuestion(r.ID));
  const head = `<div class="ck-bar"><b>${q.length} ${q.length === 1 ? "card" : "cards"} to check</b><span class="muted">${unsure} with something unsure, first</span>
    <span class="dc-seg"><button class="${cardMode === "one" ? "on" : ""}" data-cm="one">One by one</button><button class="${cardMode === "grid" ? "on" : ""}" data-cm="grid">Nothing unsure: ${plain.length}</button></span></div>`;
  if (!q.length) { m.innerHTML = head + `<p class="dc-none">Every card${only ? " here" : ""} has been checked.</p>`; return; }
  if (cardMode === "grid") {
    const per = 48, pages = Math.max(1, Math.ceil(plain.length / per)); gridPage = Math.min(gridPage, pages - 1);
    const show = plain.slice(gridPage * per, gridPage * per + per);
    m.innerHTML = head + `<p class="adm-intro">Cards with nothing marked unsure and no open question. Look them over, tick the ones whose text and fields you trust (or open one to compare it with its scan), then mark them checked.</p>
      <div class="ck-gbar"><button class="btn" data-g="all">Tick all on this page</button><button class="btn" data-g="none">Untick all</button>
      <button class="btn primary" data-g="ok" ${sel.size ? "" : "disabled"}>✓ Mark ${sel.size} as checked</button>
      <span class="dc-step"><button class="btn" data-g="prev" ${gridPage ? "" : "disabled"}>←</button> page ${gridPage + 1} of ${pages} <button class="btn" data-g="next" ${gridPage < pages - 1 ? "" : "disabled"}>→</button></span></div>
      <div class="ck-grid">${show.map((r) => { const im = img(r.ID, "inventory", 400); return `<label class="ck-tile ${sel.has(r.ID) ? "on" : ""}"><input type="checkbox" data-t="${esc(r.ID)}" ${sel.has(r.ID) ? "checked" : ""}>
        <img loading="lazy" alt="" src="${esc(im.s)}" data-o="${esc(im.o)}"><span><b>${esc(r["Inventory number"] || r.ID)}</b> ${esc([r["Object type"], r.Area, r["Date found"]].filter(Boolean).join(" · "))}</span>
        <button class="btn ghost small" data-open="${esc(r.ID)}">Open</button></label>`; }).join("")}</div>`;
    m.querySelectorAll(".ck-tile img").forEach((im) => (im.onerror = () => { im.onerror = null; im.src = im.dataset.o; }));
    return;
  }
  if (!cardId || !q.some((r) => r.ID === cardId)) cardId = q[0].ID;
  const r = (ROWS.get(cardId) || {}).r, s = series(r.ID);
  m.innerHTML = head + `<p class="muted">Loading the card’s text…</p>`;
  const f = await cardText(s), sc = f && f.scans.find((k) => k.id === r.ID), text = sc ? sc.t : "", d = D.c[r.ID] || {};
  if (tab !== "cards" || cardMode !== "one") return;
  const i = q.findIndex((k) => k.ID === r.ID), asks = ITEMS.filter((it) => it.q.scan === r.ID && status(cur(it)) !== "done");
  const shown = CARD_FIELDS.filter((k) => k !== "Unsure about" && (cval(r, k) || r[k]));
  const input = (k, v) => { const c = d.fields && k in d.fields ? "changed" : ""; return `<label class="${LONG.has(k) ? "long" : ""}"><span>${esc(k)}</span>${LONG.has(k) ? `<textarea data-cf="${esc(k)}" rows="2" class="${c}">${esc(v)}</textarea>` : `<input data-cf="${esc(k)}" value="${esc(v)}" class="${c}">`}</label>`; };
  m.innerHTML = head + `<div class="ck">
    <div class="tx-img" id="ckbox"><img id="ckimg" alt="Scan ${esc(r.ID)}" draggable="false"><span class="tx-tip">Scroll or pinch to zoom, drag to move</span></div>
    <div class="ck-edit">
      <div class="ck-head"><b>${esc(r["Inventory number"] || r.ID)}</b><span class="muted">${esc(r.ID)} · ${i + 1} of ${q.length}</span><a class="muted" target="_blank" href="../text/?notebook=${enc(s)}&scan=${enc(r.ID)}">Card text ↗</a></div>
      ${cardStale(r, text) ? `<div class="dq-clash"><b>Somebody else changed this card since you worked on it.</b> <button class="btn small" data-ck="mine">Keep mine</button> <button class="btn small" data-ck="theirs">Use theirs</button></div>` : ""}
      ${r["Unsure about"] ? `<div class="ck-un"><b>Unsure:</b> ${esc(r["Unsure about"])}</div>` : ""}
      ${asks.map((it) => `<div class="ck-un ck-q"><b>${LABEL[status(cur(it))]}:</b> ${esc(it.q.q)} <button class="btn ghost small" data-goq="${esc(it.key)}">Answer it</button></div>`).join("")}
      <label class="ck-l">Text of the card<textarea id="ckt" spellcheck="false" class="${d.text !== undefined ? "changed" : ""}">${esc(d.text ?? text)}</textarea></label>
      <div class="ck-fields">${shown.map((k) => input(k, cval(r, k))).join("")}${input("Unsure about", cval(r, "Unsure about"))}
        <details><summary>Empty fields</summary>${CARD_FIELDS.filter((k) => k !== "Unsure about" && !shown.includes(k)).map((k) => input(k, "")).join("")}</details></div>
      <div class="ck-ask" hidden><input id="cka" placeholder="What should be asked or looked at?"><button class="btn" data-ck="addq">Add as question</button><button class="btn" data-ck="addo">Needs the object</button></div>
      <div class="ck-btns"><button class="btn primary" data-ck="ok">✓ Looks right <kbd>Enter</kbd></button><button class="btn" data-ck="skip">Skip <kbd>→</kbd></button>
        <button class="btn" data-ck="back" ${trail.length ? "" : "disabled"}>← Back</button><button class="btn" data-ck="ask">Ask a question…</button></div>
    </div></div>`;
  const im = $("#ckimg"), u = img(r.ID, "inventory", 1600);
  im.onerror = () => { im.onerror = null; im.src = u.o; }; im.src = u.s;
  zoomer($("#ckbox"), im);
  $("#ckt").oninput = (e) => { cedit(r, { text: e.target.value }, text); e.target.classList.toggle("changed", (D.c[r.ID] || {}).text !== undefined); };
}
// unsaved work on a card whose text or fields somebody else has changed since
function cardStale(r, text) { const d = D.c[r.ID]; return !!d && ((d.from.text !== undefined && d.from.text !== text) || Object.entries(d.from.fields).some(([f, v]) => (r[f] ?? "") !== v)); }
function nextCard(fromId) {
  const q = cardQueue(), i = q.findIndex((r) => r.ID === fromId);
  cardId = q.length ? q[(i < 0 ? 0 : i + 1) % q.length].ID : null;
  if (cardId === fromId) cardId = null;
}
function cardAction(a) {
  const r = (ROWS.get(cardId) || {}).r; if (!r) return;
  if (a === "mine" || a === "theirs") {
    const d = D.c[r.ID];
    if (a === "theirs") delete D.c[r.ID];
    else { const sc = TXT[series(r.ID)] && TXT[series(r.ID)].scans.find((k) => k.id === r.ID); if (sc) d.from.text = sc.t; for (const f of Object.keys(d.from.fields)) d.from.fields[f] = r[f] ?? ""; }
    keep(); return render();
  }
  if (a === "ok") { if (!who()) return askName(); const id = r.ID; cedit(r, { ok: who() }); trail.push(id); nextCard(id); if (!cardId) say("That was the last card to check here. Don’t forget to save."); }
  else if (a === "skip") { trail.push(r.ID); const q = cardQueue(), i = q.findIndex((k) => k.ID === r.ID); cardId = q[(i + 1) % q.length].ID; }
  else if (a === "back") { const id = trail.pop(); if (id) { if (D.c[id] && D.c[id].ok) cedit((ROWS.get(id) || {}).r, { ok: "" }); cardId = id; } }
  else if (a === "ask") { const b = $(".ck-ask"); b.hidden = !b.hidden; if (!b.hidden) $("#cka").focus(); return; }
  else if (a === "addq" || a === "addo") {
    const t = $("#cka").value.trim(); if (!t) return $("#cka").focus();
    const s = series(r.ID), path = `sites/inventory/readings/${s}-questions.json`, orig = { scan: r.ID, page: "", q: t, answer: "", settled: "" }, key = kOf(path, orig);
    if (ITEMS.some((it) => it.key === key)) return say("That question is already asked.", true);
    D.q[key] = { from: null, path, site: "inventory", code: s, orig, ...(a === "addo" ? { status: "object" } : {}) };
    ITEMS.push({ key, path, site: "inventory", code: s, q: orig }); keep();
    say(a === "addo" ? "On the Storeroom list (save to keep it)." : "Added to Questions (save to keep it).");
  }
  render();
}

// ------------------------------------------------------------------ saving: one commit; anything changed by somebody else meanwhile is left out
function apply(q, d) {
  for (const k of QFIELDS) if (d[k] !== undefined) q[k] = d[k];
  if (!q.status || q.status === "open" || q.status === "answered") delete q.status;  // the page Page text works these out
  if (q.set && !Object.keys(q.set).length) delete q.set;
  if (!q.doubt) delete q.doubt;
  return q;
}
async function save() {
  if (!unsaved()) return;
  $("#save").disabled = true; say("Saving…");
  try {
    const name = who(), files = [], clash = new Map(), cells = [], qplan = new Map(), tplan = new Map();
    // 1. questions: what each decision changes, in its file and in the record
    const byPath = new Map();
    for (const [k, d] of Object.entries(D.q)) (byPath.get(d.path) || byPath.set(d.path, []).get(d.path)).push([k, d]);
    for (const [path, list] of byPath) {
      const t = await getText(path), fresh = t ? JSON.parse(t) : [];
      qplan.set(path, { fresh, keys: [] });
      for (const [k, d] of list) {
        const orig = d.from === null ? d.orig : JSON.parse(d.from), i = fresh.findIndex((q) => q.scan === orig.scan && q.q === orig.q);
        if (d.from === null ? i >= 0 : i < 0 || JSON.stringify(fresh[i]) !== d.from) { clash.set(k, `${orig.scan} (question)`); continue; }
        qplan.get(path).keys.push([k, d, i]);
        const q = apply({ ...orig }, d), w = d.site === "inventory" && ROWS.get(q.scan), st = status(q);
        if (!w) continue;
        if (st === "done" && q.set) for (const [f, v] of Object.entries(q.set)) cells.push({ k, id: q.scan, path: w.path, field: f, value: v, old: w.r[f] ?? "" });
        if (st === "unknowable" && q.doubt) { const old = w.r[DOUBT] || ""; if (!old.includes(q.doubt)) cells.push({ k, id: q.scan, path: w.path, field: DOUBT, value: old ? `${old}; ${q.doubt}` : q.doubt, old }); }
      }
    }
    // 2. checked cards: their fields, "Reading", and the text
    for (const [id, d] of Object.entries(D.c)) {
      const w = ROWS.get(id), k = "card\n" + id; if (!w) { clash.set(k, id); continue; }
      for (const [f, v] of Object.entries(d.fields || {})) cells.push({ k, id, path: w.path, field: f, value: v, old: d.from.fields[f] ?? "" });
      if (d.ok) cells.push({ k, id, path: w.path, field: "Reading", value: `Checked by ${d.ok}`, old: w.r.Reading ?? "" });
      if (d.text !== undefined || d.ok) {
        const s = series(id), p = TXTFILES[s] && TXTFILES[s].path; if (!p) continue;
        if (!tplan.has(p)) tplan.set(p, { f: parse(await getText(p)), keys: [] });
        const sc = tplan.get(p).f.scans.find((x) => x.id === id);
        if (!sc || (d.text !== undefined && sc.t !== d.from.text)) { clash.set(k, `${id} (text)`); continue; }
        tplan.get(p).keys.push([k, sc, d]);
      }
    }
    // 3. the records as they are now; a cell somebody else changed sets aside the whole decision it belongs to
    const rplan = new Map();
    for (const p of new Set(cells.map((c) => c.path))) {
      const t = parseCSV(await getText(p)), headers = (t.shift() || []).map(String);
      const rows = t.filter((r) => r.some((v) => v !== "")).map((r) => Object.fromEntries(headers.map((h, j) => [h, r[j] ?? ""])));
      rplan.set(p, { headers, rows, by: new Map(rows.map((r) => [r.ID, r])), dirty: false });
    }
    for (const c of cells) { const row = rplan.get(c.path).by.get(c.id), now = row ? row[c.field] ?? "" : null; if (now === null || (now !== c.value && now !== String(c.old))) clash.set(c.k, `${c.id} (${c.field})`); }
    const done = [];
    for (const c of cells) if (!clash.has(c.k)) { const R = rplan.get(c.path), row = R.by.get(c.id); if ((row[c.field] ?? "") === c.value) continue; if (!R.headers.includes(c.field)) R.headers.push(c.field); row[c.field] = c.value; R.dirty = true; }
    for (const [p, R] of rplan) if (R.dirty) files.push({ path: p, text: toCSV(R.headers, R.rows) });
    for (const [path, P] of qplan) {
      let n = 0;
      for (const [k, d, i] of P.keys) { if (clash.has(k)) continue; if (d.from === null) P.fresh.push(apply({ ...d.orig }, d)); else apply(P.fresh[i], d); done.push(k); n++; }
      if (n) files.push({ path, text: JSON.stringify(P.fresh, null, 1) + "\n" });
    }
    for (const [p, T] of tplan) {
      let n = 0;
      for (const [k, sc, d] of T.keys) { if (clash.has(k)) continue; if (d.text !== undefined) sc.t = clean(d.text); if (d.ok) sc.by = d.ok; n++; }
      if (n) files.push({ path: p, text: write(T.f) });
    }
    const nq = done.length, nc = Object.keys(D.c).filter((id) => !clash.has("card\n" + id)).length;
    if (files.length) await putFiles(files, `To decide: ${[nq && `${nq} ${nq === 1 ? "question" : "questions"}`, nc && `${nc} ${nc === 1 ? "card" : "cards"} checked or corrected`].filter(Boolean).join(", ")}${name ? ` by ${name.split(",")[0]}` : ""}`);
    for (const k of done) delete D.q[k];
    for (const id of Object.keys(D.c)) if (!clash.has("card\n" + id)) delete D.c[id];
    keep(); sel.clear();
    await loadAll(); fillOnly(); render();
    if (clash.size) say(`Saved the rest. Not saved, because somebody else changed it since this page loaded: ${[...clash.values()].join(", ")}. Your version is still here, marked: choose yours or theirs, then save again.`, true);
    else say(`Saved${nq ? `: ${nq} ${nq === 1 ? "question" : "questions"}` : ""}${nc ? `${nq ? "," : ":"} ${nc} ${nc === 1 ? "card" : "cards"}` : ""}. Choose Publish when you want it on the public site.`);
  } catch (e) {
    mark();
    say(/reach GitHub/.test(e.message) ? "Not saved: no connection. Everything is kept on this device; press Save again once you are online." : e.message, true);
  }
}

// ------------------------------------------------------------------ zoom (scan in the card checker and the big view)
function zoomer(box, im) {
  let v = { z: 1, x: 0, y: 0 }, drag = null;
  const pts = new Map();
  const place = () => {
    const [w, h] = fitted(im);
    if (v.z <= 1) v = { z: 1, x: 0, y: 0 };
    [v.x, v.y] = keepInside(v.x, v.y, w * v.z, h * v.z, im.clientWidth, im.clientHeight);
    im.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`;
  };
  const zoom = (cx, cy, z) => { const b = box.getBoundingClientRect(), px = cx - b.left - b.width / 2, py = cy - b.top - b.height / 2; z = Math.max(1, Math.min(8, z)); v.x = px - (px - v.x) * z / v.z; v.y = py - (py - v.y) * z / v.z; v.z = z; place(); };
  box.onwheel = (e) => { e.preventDefault(); zoom(e.clientX, e.clientY, v.z * wheelZoom(e)); };
  box.ondblclick = (e) => zoom(e.clientX, e.clientY, v.z > 1 ? 1 : 2.4);
  box.onpointerdown = (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); box.setPointerCapture(e.pointerId); drag = pts.size === 1 ? [e.clientX - v.x, e.clientY - v.y] : null; };
  box.onpointermove = (e) => {
    if (!pts.has(e.pointerId)) return;
    const before = [...pts.values()]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const now = [...pts.values()], d0 = Math.hypot(before[0][0] - before[1][0], before[0][1] - before[1][1]), d1 = Math.hypot(now[0][0] - now[1][0], now[0][1] - now[1][1]); if (d0) zoom((now[0][0] + now[1][0]) / 2, (now[0][1] + now[1][1]) / 2, v.z * d1 / d0); }
    else if (drag && v.z > 1) { v.x = e.clientX - drag[0]; v.y = e.clientY - drag[1]; place(); }
  };
  box.onpointerup = box.onpointercancel = (e) => { pts.delete(e.pointerId); drag = null; };
  im.onload = () => { v = { z: 1, x: 0, y: 0 }; place(); };
}
function bigView(scan, site) {
  const z = $("#zoom"), im = $("img", z), u = img(scan, site, 1600);
  im.onerror = () => { im.onerror = null; im.src = u.o; }; im.src = u.s; z.hidden = false; zoomer(z, im);
}

// ------------------------------------------------------------------ events
function itemOf(el) { const a = el.closest("[data-k]"); return a && ITEMS.find((it) => it.key === a.dataset.k); }
function setRows(it) { return Object.entries(cur(it).set || {}); }
function wire() {
  const m = $("#main");
  m.addEventListener("click", (e) => {
    const t = e.target, it = itemOf(t);
    if (t.closest("[data-zoom]")) { const b = t.closest("[data-zoom]"); return bigView(b.dataset.zoom, b.dataset.site); }
    if (t.closest("[data-print]")) return print();
    if (it && t.dataset.opt != null) { const o = cur(it).options[+t.dataset.opt]; if (!who()) return askName(); edit(it, { answer: o.label, set: { ...(o.set || {}) } }); outcome(it, "done"); return render(); }
    if (it && t.hasAttribute("data-mine")) { D.q[it.key].from = JSON.stringify(it.q); keep(); return render(); }
    if (it && t.hasAttribute("data-theirs")) { delete D.q[it.key]; keep(); return render(); }
    if (it && t.dataset.o) { if (outcome(it, t.dataset.o)) render(); return; }
    if (it && t.dataset.sx != null) { const s = setRows(it); s.splice(+t.dataset.sx, 1); edit(it, { set: Object.fromEntries(s) }); return render(); }
    if (it && t.hasAttribute("data-sadd")) { const s = setRows(it), f = HEADERS.find((h) => !NOT_A_FIELD.has(h) && !s.some(([k]) => k === h)) || DOUBT; s.push([f, (rec(it) || {})[f] || ""]); edit(it, { set: Object.fromEntries(s) }); return render(); }
    if (t.dataset.cm) { cardMode = t.dataset.cm; return render(); }
    if (t.dataset.open) { e.preventDefault(); cardMode = "one"; cardId = t.dataset.open; return render(); }
    if (t.dataset.goq) { tab = "q"; render(); const a = [...document.querySelectorAll("[data-k]")].find((x) => x.dataset.k === t.dataset.goq); if (a) a.scrollIntoView({ block: "center" }); return; }
    const g = t.closest("[data-g]");
    if (g) {
      const ids = [...m.querySelectorAll("[data-t]")].map((x) => x.dataset.t);
      if (g.dataset.g === "all") ids.forEach((id) => sel.add(id));
      else if (g.dataset.g === "none") sel.clear();
      else if (g.dataset.g === "prev") gridPage--; else if (g.dataset.g === "next") gridPage++;
      else if (g.dataset.g === "ok") { if (!who()) return askName(); for (const id of sel) cedit((ROWS.get(id) || {}).r, { ok: who() }); say(`${sel.size} cards marked as checked. Save to keep it.`); sel.clear(); }
      return render();
    }
    const c = t.closest("[data-ck]"); if (c) return cardAction(c.dataset.ck);
  });
  m.addEventListener("change", (e) => {
    const t = e.target, it = itemOf(t);
    if (it && t.dataset.sf != null) { const s = setRows(it), r = rec(it) || {}; s[+t.dataset.sf] = [t.value, r[t.value] || ""]; edit(it, { set: Object.fromEntries(s) }); return render(); }
    if (t.dataset.t) { t.checked ? sel.add(t.dataset.t) : sel.delete(t.dataset.t); t.closest(".ck-tile").classList.toggle("on", t.checked); const b = $('[data-g="ok"]'); b.disabled = !sel.size; b.textContent = `✓ Mark ${sel.size} as checked`; }
  });
  m.addEventListener("input", (e) => {
    const t = e.target, it = itemOf(t);
    if (it && t.hasAttribute("data-ans")) edit(it, { answer: t.value });
    else if (it && t.dataset.sv != null) { const s = setRows(it); s[+t.dataset.sv][1] = t.value; edit(it, { set: Object.fromEntries(s) }); }
    else if (it && t.hasAttribute("data-doubt")) edit(it, { doubt: t.value });
    else if (t.dataset.cf) { const r = (ROWS.get(cardId) || {}).r; cedit(r, { field: t.dataset.cf, value: t.value }); t.classList.toggle("changed", !!(D.c[r.ID] && D.c[r.ID].fields && t.dataset.cf in D.c[r.ID].fields)); return; }
    else return;
    const a = t.closest(".dq"); if (a) { a.classList.toggle("dirty", !!D.q[it.key]); $(".dq-st", a).textContent = LABEL[status(cur(it))] + (D.q[it.key] ? " · not saved" : ""); }
  });
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; scrollTo(0, 0); render(); history.replaceState(null, "", "#" + tab); } });
  $("#only").onchange = (e) => { only = e.target.value; gridPage = 0; cardId = null; render(); };
  $("#save").onclick = save;
  $("#publish").onclick = async () => {
    if (unsaved()) return say("Save first: only what is saved can be published.", true);
    try { await publish("inventory", HUB); say(""); } catch (e) { say(e.message, true); }
  };
  $("#name").value = localStorage.getItem(NAME) || "";
  $("#name").oninput = () => { try { localStorage.setItem(NAME, $("#name").value); } catch {} };
  $("#zoom").addEventListener("click", (e) => { if (e.target.closest("[data-zclose]")) $("#zoom").hidden = true; });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#zoom").hidden) { $("#zoom").hidden = true; return; }
    if (tab !== "cards" || cardMode !== "one" || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === "Enter") { e.preventDefault(); cardAction("ok"); }
    else if (e.key === "ArrowRight") cardAction("skip");
    else if (e.key === "ArrowLeft") cardAction("back");
  });
}

(async () => {
  await unlock("To decide"); resume();
  const h = location.hash.slice(1); if (["q", "object", "unknowable", "cards", "done"].includes(h)) tab = h;
  wire(); mark();
  await loadAll(); fillOnly(); render();
})().catch((e) => say(e.message, true));
