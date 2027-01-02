// Check uploads (admin overview): the last check of the inventorycards bucket, and the button that starts a new one.
// The check runs as the GitHub Action check-uploads.yml (sites/inventory/scripts/check_uploads.py) and writes
// sites/inventory/readings/uploads.json, which this box reads from the private repo with the GitHub key.
// Under it, all other buckets: scripts/check_buckets.py, uploads/buckets.json.
import { getText, dispatch } from "../js/gate.js?v=af945bc93b";
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const FILE = "sites/inventory/readings/uploads.json";

const OTHERS = "uploads/buckets.json";
let others = null;

async function last() { const t = await getText(FILE); others = await getText(OTHERS).then((x) => (x ? JSON.parse(x) : null)).catch(() => null); return t ? JSON.parse(t) : null; }

function row(label, list, help) {
  if (!list || !list.length) return `<li class="muted">${label}: none</li>`;
  const names = list.map((x) => esc(typeof x === "string" ? x : x.scan));
  return `<li><details><summary><b>${label}: ${list.length}</b>${help ? ` <span class="muted">· ${help}</span>` : ""}</summary><p class="up-names">${names.join(", ")}</p></details></li>`;
}

// One line for each of the other buckets; its lists open on a click (the first 300 names of each)
function othersHtml() {
  if (!others) return "";
  const list = (label, a) => (a && a.length ? `<p class="up-names"><b>${label}: ${a.length.toLocaleString()}</b><br>${a.slice(0, 300).map(esc).join(", ")}${a.length > 300 ? " …" : ""}</p>` : "");
  const lines = Object.entries(others.buckets).map(([b, d]) => {
    if (d.error) return `<li>${esc(d.title)} <span class="muted">· ${esc(b)} · could not be checked: ${esc(d.error)}</span></li>`;
    const n = (k) => (d[k] || []).length, facts = [`${d.files.toLocaleString()} images`, n("new") ? `<b>${n("new")} new</b>` : "nothing new",
      n("replaced") && `${n("replaced")} replaced`, n("no_record") && `${n("no_record").toLocaleString()} without a record`, n("no_file") && `${n("no_file")} records without a file`,
      n("no_copies") && `${n("no_copies")} without small copies`].filter(Boolean).join(" · ");
    const body = list("New since the check before", d.new) + list("Replaced (same name, new upload)", d.replaced) + list("Without a record", d.no_record)
      + list("Named in a record, not in the bucket", d.no_file) + list("No small copies", d.no_copies) + list("Folders", Object.entries(d.folders).map(([k, v]) => `${k} (${v})`)) + list("Other files", d.other);
    return `<li>${body ? `<details><summary>${esc(d.title)} <span class="muted">· ${facts}</span></summary>${body}</details>` : `${esc(d.title)} <span class="muted">· ${facts}</span>`}</li>`;
  }).join("");
  const more = (others.unknown_buckets || []).length ? `<p><b>Buckets not known here:</b> ${others.unknown_buckets.map(esc).join(", ")}</p>` : "";
  return `<h2 class="up-others">Other buckets</h2>${more}<ul class="up-list">${lines}</ul>`;
}

function show(u, note = "") {
  const box = $("#uploads"); box.hidden = false;
  if (!u) { box.innerHTML = `<h2>Inventory card uploads</h2><p class="muted">Not checked yet. ${note}</p>`; return; }
  const when = new Date(u.checked).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
  box.innerHTML = `<h2>Inventory card uploads</h2>
    <p class="muted">Last checked ${esc(when)}: ${(u.files || 0).toLocaleString()} scans in the bucket${u.first ? " (first check: every scan’s fingerprint was taken)" : ""}. ${note}</p>
    <ul class="up-list">
      ${row("New cards", u.new, "records made; the scheduled reading reads them in their turn")}
      ${row("Rescanned", u.rescanned, "same name, new scan")}
      ${row("To read again", u.reread, "rescanned cards that were read before: the next reading run does them first, then they wait on To decide")}
      ${row("No small copies", u.broken, "usually a broken upload: upload it again under the same name")}
      ${row("Records without a file", u.gone, "the file is no longer in the bucket")}
    </ul>${othersHtml()}`;
}

async function check() {
  const b = $("#checkBtn"), before = await last().catch(() => null);
  b.disabled = true; b.textContent = "Checking…";
  try {
    await dispatch("check-uploads");
    show(before, "<b>Checking now:</b> this box updates by itself in about a minute.");
    for (let i = 0; i < 20; i++) {  // up to 5 minutes
      await new Promise((ok) => setTimeout(ok, 15000));
      const u = await last().catch(() => null);
      if (u && (!before || u.checked !== before.checked)) { show(u, "Just checked."); return; }
    }
    show(before, "The check has not finished yet: look at GitHub → Actions → Check uploads.");
  } catch (e) { show(before, `Could not start the check: ${esc(e.message)}`); }
  finally { b.disabled = false; b.textContent = "Check uploads"; }
}

$("#checkBtn").onclick = check;
last().then((u) => show(u, u ? "" : "Press Check uploads.")).catch(() => {});
