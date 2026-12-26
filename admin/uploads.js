// Check uploads (admin overview): the last check of the inventorycards bucket, and the button that starts a new one.
// The check runs as the GitHub Action check-uploads.yml (sites/inventory/scripts/check_uploads.py) and writes
// sites/inventory/readings/uploads.json, which this box reads from the private repo with the GitHub key.
import { getText, dispatch } from "../js/gate.js?v=298c40f24c";
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const FILE = "sites/inventory/readings/uploads.json";

async function last() { const t = await getText(FILE); return t ? JSON.parse(t) : null; }

function row(label, list, help) {
  if (!list || !list.length) return `<li class="muted">${label}: none</li>`;
  const names = list.map((x) => esc(typeof x === "string" ? x : x.scan));
  return `<li><details><summary><b>${label}: ${list.length}</b>${help ? ` <span class="muted">· ${help}</span>` : ""}</summary><p class="up-names">${names.join(", ")}</p></details></li>`;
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
    </ul>`;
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
