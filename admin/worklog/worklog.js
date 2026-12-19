// Worklog: how the cards and notebooks were read, one Markdown file per reading in worklog/entries/ of the private repo, fetched
// with the GitHub key (never part of the public site). Read-only; a comment is its own file in worklog/comments/, so two people
// commenting at once never overwrite each other. worklog/ is outside sites/, so a comment does not start a publish.
import { unlock, gh, getText, getBlob, listFiles, putFiles } from "../../js/gate.js?v=0eb0d1eb2f";
import { render, esc } from "../md.js?v=0eb0d1eb2f";

const $ = (s) => document.querySelector(s);
const say = (t, bad) => { $("#msg").textContent = t; $("#msg").className = bad ? "bad" : ""; };
let entries = [], comments = {}, label = "";

// a file's text by its hash, kept on this device (a hash's text never changes)
async function blob(f) {
  const k = "wl:" + f.sha, have = localStorage.getItem(k);
  if (have !== null) return have;
  const t = await getBlob(f.sha);
  try { localStorage.setItem(k, t); } catch { /* full: just don't keep it */ }
  return t;
}

// "# title", then "Key: value" lines up to the first "## "; labels from the Labels line and from "- [label] …" lines
function parse(name, text) {
  const id = name.replace(/\.md$/, ""), lines = text.replace(/\r\n/g, "\n").split("\n"), meta = {};
  let i = 0, title = id;
  for (; i < lines.length && !lines[i].startsWith("## "); i++) {
    const l = lines[i];
    if (l.startsWith("# ")) title = l.slice(2).trim();
    else { const m = l.match(/^([A-Za-z]+):\s*(.*)$/); if (m) meta[m[1].toLowerCase()] = m[2].trim(); }
  }
  const labels = new Set((meta.labels || "").split(";").map((s) => s.trim().toLowerCase()).filter(Boolean));
  for (const m of text.matchAll(/^- \[([^\]]+)\]/gm)) labels.add(m[1].trim().toLowerCase());
  return { id, title, meta, labels: [...labels], body: lines.slice(i).join("\n"), text };
}

function options(sel, name, values) {
  const keep = sel.value;
  sel.innerHTML = `<option value="">${name}: all</option>` + [...new Set(values.filter(Boolean))].sort().map((v) => `<option>${esc(v)}</option>`).join("");
  sel.value = keep;
}

function matches(e) {
  const q = $("#q").value.trim().toLowerCase(), m = e.meta;
  return (!$("#fKind").value || m.kind === $("#fKind").value) && (!$("#fYear").value || m.year === $("#fYear").value)
    && (!$("#fSeries").value || m.series === $("#fSeries").value) && (!$("#fWritten").value || m.written === $("#fWritten").value)
    && (!label || e.labels.includes(label)) && (!q || (e.text + (comments[e.id] || []).map((c) => c.text).join(" ")).toLowerCase().includes(q));
}

function commentHtml(c) {
  return `<div class="wl-comment"><small>${esc(c.by)} · ${esc(c.date)}</small>${esc(c.body)}</div>`;
}

function show() {
  const open = new Set([...document.querySelectorAll(".wl-entry[open]")].map((d) => d.dataset.id));
  const list = entries.filter(matches);
  // how often each label comes up, in the entries the other filters leave
  const count = {};
  for (const e of entries.filter((e) => { const l = label; label = ""; const ok = matches(e); label = l; return ok; }))
    for (const l of e.labels) count[l] = (count[l] || 0) + 1;
  $("#counts").innerHTML = Object.entries(count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([l, n]) => `<button data-l="${esc(l)}" class="${l === label ? "on" : ""}">${esc(l)}<b>${n}</b></button>`).join("");
  $("#shown").textContent = `${list.length} of ${entries.length} entries` + (label ? ` with “${label}”` : "");
  $("#list").innerHTML = list.map((e) => {
    const m = e.meta, rebuilt = /rebuilt/i.test(m.written || ""), n = (comments[e.id] || []).length;
    return `<details class="wl-entry" id="${esc(e.id)}" data-id="${esc(e.id)}"${open.has(e.id) || decodeURIComponent(location.hash.slice(1)) === e.id ? " open" : ""}>
      <summary><h2>${esc(e.title)}</h2><div class="wl-meta">${esc([m.date, m.kind, m.scans && m.scans + " scans"].filter(Boolean).join(" · "))}
        ${m.written ? `<span class="wl-badge${rebuilt ? " rebuilt" : ""}">${esc(m.written)}</span>` : ""}${n ? ` · ${n} comment${n > 1 ? "s" : ""}` : ""}</div>
        <div class="wl-labels">${e.labels.map((l) => `<span>${esc(l)}</span>`).join("")}</div></summary>
      <div class="wl-body"><article class="prose">${render(e.body, true)}</article>
        <div class="wl-comments"><b>Comments</b>${(comments[e.id] || []).map(commentHtml).join("") || `<p class="wl-meta">None yet.</p>`}
          <textarea aria-label="Your comment" placeholder="Add a comment (saved with your GitHub name)"></textarea>
          <button class="btn primary" data-add="${esc(e.id)}">Add comment</button></div></div></details>`;
  }).join("") || `<p class="wl-meta">Nothing matches.</p>`;
}

async function addComment(btn) {
  const id = btn.dataset.add, ta = btn.previousElementSibling, body = ta.value.trim();
  if (!body) return;
  btn.disabled = ta.readOnly = true; say("Saving the comment…");
  try {
    const date = new Date().toISOString().slice(0, 16).replace("T", " "), who = gh.user || "someone";
    const path = `worklog/comments/${id}--${date.replace(/\D/g, "")}--${who.replace(/[^\w-]/g, "")}.md`;
    await putFiles([{ path, text: `By: ${who}\nDate: ${date}\n\n${body}\n` }], "Worklog comment");
    (comments[id] = comments[id] || []).push({ by: who, date, body, text: body });
    ta.value = ""; say("Comment saved."); show();
  } catch (e) { say("Not saved: " + e.message, true); }
  btn.disabled = ta.readOnly = false;
}

function download() {
  const all = entries.map((e) => e.text.trim() + ((comments[e.id] || []).length ? "\n\n## Comments\n" + comments[e.id].map((c) => `- ${c.by}, ${c.date}: ${c.body.replace(/\n+/g, " ")}`).join("\n") : "")).join("\n\n---\n\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([all + "\n"], { type: "text/markdown" }));
  a.download = `isthmia-worklog-${new Date().toISOString().slice(0, 10)}.md`; a.click();
}

(async () => {
  await unlock("Worklog");
  say("Loading…");
  const [files, cfiles, help] = await Promise.all([listFiles("worklog/entries"), listFiles("worklog/comments"), getText("worklog/labels.md")]);
  const md = files.filter((f) => f.name.endsWith(".md")).sort((a, b) => b.name.localeCompare(a.name));
  entries = (await Promise.all(md.map(async (f) => parse(f.name, await blob(f)))));
  for (const f of cfiles.filter((f) => f.name.endsWith(".md"))) {
    const [id] = f.name.split("--"), t = await blob(f), by = (t.match(/^By: (.*)$/m) || [])[1] || "", date = (t.match(/^Date: (.*)$/m) || [])[1] || "";
    const body = t.replace(/^(By|Date): .*\n/gm, "").trim();
    (comments[id] = comments[id] || []).push({ by, date, body, text: body });
  }
  for (const c of Object.values(comments)) c.sort((a, b) => a.date.localeCompare(b.date));
  const written = "\n## Written\n- **at the time**: written at the end of the reading by the session that did it.\n- **from the session**: put together later from the messages shown on screen during that reading.\n- **rebuilt afterwards**: the reading ran in the cloud and left no record of its steps; rebuilt from the notes, the reading guide, the pull request and the records (findings and decisions, not the step-by-step story).\n- **across readings**: a synthesis, written when a year or series was finished, from the entries and the readings themselves.";
  $("#help").innerHTML = render((help || "") + written);
  options($("#fKind"), "Kind", entries.map((e) => e.meta.kind));
  options($("#fYear"), "Year", entries.map((e) => e.meta.year));
  options($("#fSeries"), "Series", entries.map((e) => e.meta.series));
  options($("#fWritten"), "Written", entries.map((e) => e.meta.written));
  say(""); show();
  $("#dl").disabled = false; $("#dl").onclick = download;
  for (const el of ["#q", "#fKind", "#fYear", "#fSeries", "#fWritten"]) $(el).addEventListener("input", show);
  $("#counts").onclick = (ev) => { const b = ev.target.closest("button"); if (b) { label = label === b.dataset.l ? "" : b.dataset.l; show(); } };
  $("#list").onclick = (ev) => { const b = ev.target.closest("[data-add]"); if (b) addComment(b); };
  $("#list").addEventListener("toggle", (ev) => { if (ev.target.open) history.replaceState(null, "", "#" + ev.target.dataset.id); }, true);
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})().catch((e) => say("Couldn’t load the worklog: " + e.message, true));
