// Worklog: how the cards and notebooks were read, one Markdown file per reading in worklog/entries/ of the private repo, fetched
// with the GitHub key (never part of the public site). Read-only; a comment is its own file in worklog/comments/, so two people
// commenting at once never overwrite each other. worklog/ is outside sites/, so a comment does not start a publish.
import { unlock, gh, getText, getBlob, listFiles, putFiles } from "../../js/gate.js?v=af945bc93b";
import { render, inline, esc } from "../md.js?v=af945bc93b";

const $ = (s) => document.querySelector(s);
const say = (t, bad) => { $("#msg").textContent = t; $("#msg").className = bad ? "bad" : ""; };
let entries = [], readings = [], comments = {}, links = {};

// a file's text by its hash, kept on this device (a hash's text never changes)
async function blob(f) {
  const k = "wl:" + f.sha, have = localStorage.getItem(k);
  if (have !== null) return have;
  const t = await getBlob(f.sha);
  try { localStorage.setItem(k, t); } catch { /* full: just don't keep it */ }
  return t;
}

// "# title", then "Key: value" lines up to the first "## "
function parse(name, text) {
  const id = name.replace(/\.md$/, ""), lines = text.replace(/\r\n/g, "\n").split("\n"), meta = {};
  let i = 0, title = id;
  for (; i < lines.length && !lines[i].startsWith("## "); i++) {
    const l = lines[i];
    if (l.startsWith("# ")) title = l.slice(2).trim();
    else { const m = l.match(/^([A-Za-z]+):\s*(.*)$/); if (m) meta[m[1].toLowerCase()] = m[2].trim(); }
  }
  return { id, title, meta, body: lines.slice(i).join("\n"), text };
}

// The batches of one card series and year are one reading, as on the public worklog (merged() in scripts/worklog_public.py)
function together(list) {
  const by = new Map();
  for (const e of [...list].sort((a, b) => a.id.localeCompare(b.id))) {
    const k = e.meta.kind === "cards" ? `${e.meta.series} ${e.meta.year}` : e.id;
    by.set(k, [...(by.get(k) || []), e]);
  }
  return [...by.values()].map((parts) => {
    const { id, meta, title } = parts[0], uniq = (k) => [...new Set(parts.map((p) => p.meta[k]).filter(Boolean))];
    if (parts.length === 1) return { id, title, meta, parts, body: parts[0].body };
    const days = uniq("date").sort(), scans = parts.reduce((n, p) => n + (parseInt((p.meta.scans || "").replace(/\D/g, ""), 10) || 0), 0);
    return { id, title: `${meta.series} cards ${meta.year}`, parts, body: mergeBodies(parts),
      meta: { ...meta, date: days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0], scans: String(scans), written: uniq("written").join(", ") } };
  });
}
function mergeBodies(parts) {
  const secs = new Map();
  for (const p of parts) for (const s of p.body.split(/^## /m).slice(1)) {
    const [name, ...rest] = s.split("\n"), body = rest.join("\n").trim();
    if (body) secs.set(name.trim(), [...(secs.get(name.trim()) || []), body]);
  }
  return [...secs].map(([name, bodies]) => {
    const label = (s) => (s.match(/^- \[([^\]]+)\]/) || [])[1]?.toLowerCase();
    const items = bodies.flatMap((b) => b.split(/\n(?=- )/));
    if (items.every(label)) { // findings with the same label come together
      const order = [...new Set(items.map(label))];
      return `## ${name}\n` + items.map((s) => s.trim()).sort((a, b) => order.indexOf(label(a)) - order.indexOf(label(b))).join("\n");
    }
    let out = "", head = "";
    for (const b of bodies) {
      const m = b.match(/^(\|.*\|)[ ]*\n\|[-| :]+\|[ ]*\n/); // a table under the same headings goes on
      out += !out ? b : m && m[1] === head && /\|\s*$/.test(out) ? "\n" + b.slice(m[0].length) : "\n\n" + b;
      if (m) head = m[1];
    }
    return `## ${name}\n${out}`;
  }).join("\n\n");
}

// The cards and pages a text names, as links to their scans. Which words and which record: data/worklog-links.json, made at publish
// ([words before, words, record]); a reading that is not published yet has no links.
// A list of corrections has names alone, with no words before them, because that file is public and the list is not.
function linked(own) {
  return (s) => {
    const t = "\n" + s, at = [];
    for (const [before, words, k] of own) for (let i = t.indexOf(before + words); i >= 0; i = t.indexOf(before + words, i + 1)) {
      const a = i + before.length, z = a + words.length;
      if (!/^[\w-]*\w/.test(t.slice(z)) && (before || !/[\w-]/.test(t[a - 1])) && !at.some((x) => a < x[1] && z > x[0])) at.push([a, z, k]);
    }
    at.sort((x, y) => y[0] - x[0]);
    let u = t;
    for (const [a, z, k] of at) u = `${u.slice(0, a)}\x01${k}\x02${u.slice(a, z)}\x03${u.slice(z)}`;
    return inline(u.slice(1)).replace(/\x01(.*?)\x02(.*?)\x03/g, (_, k, w) => `<a href="../../browse/#${k.split("/").map(encodeURIComponent).join("/")}" target="_blank" rel="noopener">${w}</a>`);
  };
}
function bodyHtml(e) {
  return render(e.body, true, linked(e.meta.kind === "corrections" ? Object.entries(links.corrections || {}).map(([w, k]) => ["", w, k]) : e.parts.flatMap((p) => links[p.id] || []))).replace(/<li>\[([^\]]+)\] ?/g, '<li><span class="wl-label">$1</span> ');
}
const commentsOf = (e) => e.parts.flatMap((p) => comments[p.id] || []).sort((a, b) => a.date.localeCompare(b.date));

function options(sel, name, values) {
  const keep = sel.value;
  sel.innerHTML = `<option value="">${name}: all</option>` + [...new Set(values.filter(Boolean))].sort().map((v) => `<option>${esc(v)}</option>`).join("");
  sel.value = keep;
}

function matches(e) {
  const q = $("#q").value.trim().toLowerCase(), m = e.meta;
  return (!$("#fKind").value || m.kind === $("#fKind").value) && (!$("#fYear").value || m.year === $("#fYear").value)
    && (!$("#fSeries").value || m.series === $("#fSeries").value) && (!$("#fWritten").value || e.parts.some((p) => p.meta.written === $("#fWritten").value))
    && (!q || (e.parts.map((p) => p.text).join(" ") + commentsOf(e).map((c) => c.text).join(" ")).toLowerCase().includes(q));
}

function commentHtml(c) {
  return `<div class="wl-comment"><small>${esc(c.by)} · ${esc(c.date)}</small>${esc(c.body)}</div>`;
}

const KINDS = [["synthesis", "The year taken together"], ["notebook", "Field notebooks"], ["cards", "Inventory cards"], ["corrections", "Corrections"]];

// the first words of the summary; of several batches the first sentence of each (summary() in scripts/worklog_public.py)
function firstWords(e) {
  return e.parts.map((p) => {
    const t = ((p.body.match(/^## Summary\n([\s\S]*?)(?=\n## |$(?![\s\S]))/m) || [])[1] || "").trim().split(/\n\s*\n/)[0].replace(/\s+/g, " ").replace(/^- (\[[^\]]+\] ?)*|\*\*|~~|`/g, "");
    return e.parts.length === 1 ? t : (t.match(/^.*?[a-z0-9)"”]{2}[.:](?= [A-Z"“]|$)/) || [t])[0];
  }).join(" ");
}

function row(e, open) {
  const m = e.meta, n = commentsOf(e).length, scans = parseInt((m.scans || "").replace(/\D/g, ""), 10) || 0, found = (e.body.match(/^- \[[^\]]+\]/gm) || []).length;
  const many = (x, what) => (x ? `${x.toLocaleString("en")} ${what}${x === 1 ? "" : "s"}` : ""), pic = (links.pics || {})[e.id];
  return `<details class="wl-entry" id="${esc(e.id)}" data-id="${esc(e.id)}"${open ? " open" : ""}>
      <summary class="wl-card">${pic ? `<img src="${esc(pic)}" alt="" loading="lazy">` : ""}<div><h4>${esc(e.title)}</h4>
        <small>${esc([day(readOn(e), "long"), many(scans, "scan"), many(found, "finding"), many(n, "comment"), m.written !== "at the time" && m.written].filter(Boolean).join(" · "))}</small>
        <span class="wl-sum">${esc(firstWords(e))}</span></div></summary>
      <div class="wl-body"><article class="prose">${open ? bodyHtml(e) : ""}</article>
        <div class="wl-comments"><b>Comments</b>${commentsOf(e).map(commentHtml).join("") || `<p class="wl-meta">None yet.</p>`}
          <textarea aria-label="Your comment" placeholder="Add a comment (saved with your GitHub name)"></textarea>
          <button class="btn primary" data-add="${esc(e.id)}">Add comment</button></div></div></details>`;
}

// By year (then syntheses, notebooks and cards) or Recent (by the day of reading, newest first); kept on this device
let order = "year";
try { order = localStorage.getItem("wl-order") === "recent" ? "recent" : "year"; } catch { /* by year */ }
const readOn = (e) => e.parts.map((p) => p.meta.date || "").sort().pop();
const day = (d, month) => (d ? new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month, ...(month === "long" ? { year: "numeric" } : {}) }) : "No date");
const byTitle = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true });

// a table of contents; a line opens to the reading itself
function show() {
  const open = new Set([...document.querySelectorAll(".wl-entry[open]")].map((d) => d.dataset.id));
  const list = readings.filter(matches), recent = order === "recent", key = recent ? readOn : (e) => e.meta.year || "";
  const keys = [...new Set(list.map(key))].sort((a, b) => (recent ? b.localeCompare(a) : !a - !b || a.localeCompare(b)));
  const id = (k) => (recent ? "d" : "y") + esc(k), name = (k, month) => esc(recent ? day(k, month) : k || "Corrections");
  const rows = (es) => es.sort(byTitle).map((e) => row(e, open.has(e.id))).join("");
  for (const b of $("#order").children) { b.classList.toggle("on", b.dataset.o === order); b.setAttribute("aria-pressed", b.dataset.o === order); }
  $("#shown").textContent = `${list.length} of ${readings.length} readings`;
  $("#years").setAttribute("aria-label", recent ? "Days" : "Years");
  $("#years").innerHTML = keys.map((k) => `<a class="tbtn" href="#${id(k)}">${name(k, "short")}</a>`).join("");
  $("#list").innerHTML = keys.map((k) => {
    const mine = list.filter((e) => key(e) === k);
    return `<section class="wl-year"><h2 id="${id(k)}">${name(k, "long")}</h2>` + (recent ? rows(mine) : KINDS.map(([kind, title]) => {
      const es = mine.filter((e) => e.meta.kind === kind);
      return es.length ? (k ? `<h3>${title}</h3>` : "") + rows(es) : "";
    }).join("")) + "</section>";
  }).join("") || `<p class="wl-meta">Nothing matches.</p>`;
  place();
}

// the row of years stays under the header; the year being read is marked, and links stop below both
function place() {
  const bar = document.querySelector(".top"), row = document.querySelector(".page-bar"), top = getComputedStyle(bar).position === "sticky" ? bar.offsetHeight : 0;
  row.style.top = top + "px";
  document.documentElement.style.scrollPaddingTop = top + row.offsetHeight + 10 + "px";
  mark();
}
function mark() {
  const y = document.querySelector(".page-bar").getBoundingClientRect().bottom + 40, now = [...document.querySelectorAll(".wl-year > h2")].filter((h) => h.getBoundingClientRect().top <= y).pop();
  for (const a of $("#years").children) {
    const on = !!now && a.hash === "#" + now.id;
    a.classList.toggle("on", on);
    if (on && !a.hasAttribute("aria-current")) $("#years").scrollLeft = a.offsetLeft - $("#years").offsetLeft - 48;
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  }
}

// the reading an address names: its own, or that of one of its batches
function openHash() {
  const id = decodeURIComponent(location.hash.slice(1)), e = readings.find((r) => r.parts.some((p) => p.id === id));
  const el = document.getElementById(e ? e.id : id);
  if (e && el) el.open = true;
  if (el) el.scrollIntoView();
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
  const [files, cfiles, help] = await Promise.all([listFiles("worklog/entries"), listFiles("worklog/comments"), getText("worklog/labels.md"),
    fetch("../../data/worklog-links.json").then((r) => (r.ok ? r.json() : {})).then((d) => { links = d; }).catch(() => {})]); // without it: no links
  const md = files.filter((f) => f.name.endsWith(".md")).sort((a, b) => b.name.localeCompare(a.name));
  entries = (await Promise.all(md.map(async (f) => parse(f.name, await blob(f)))));
  readings = together(entries);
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
  moreArrows($("#years"));
  say(""); show();
  $("#dl").disabled = false; $("#dl").onclick = download;
  for (const el of ["#q", "#fKind", "#fYear", "#fSeries", "#fWritten"]) $(el).addEventListener("input", show);
  $("#order").onclick = (ev) => {
    const b = ev.target.closest("[data-o]"); if (!b) return;
    order = b.dataset.o; try { localStorage.setItem("wl-order", order); } catch { /* not kept */ }
    show();
  };
  $("#list").onclick = (ev) => { const b = ev.target.closest("[data-add]"); if (b) addComment(b); };
  $("#list").addEventListener("toggle", (ev) => {
    const d = ev.target, art = d.querySelector("article");
    if (!d.open) return;
    if (!art.innerHTML) art.innerHTML = bodyHtml(readings.find((e) => e.id === d.dataset.id)); // written when it is first opened
    if (!readings.find((e) => e.id === d.dataset.id).parts.some((p) => p.id === decodeURIComponent(location.hash.slice(1)))) history.replaceState(null, "", "#" + d.dataset.id);
  }, true);
  let wait = 0;
  addEventListener("scroll", () => { wait = wait || requestAnimationFrame(() => { wait = 0; mark(); }); }, { passive: true });
  addEventListener("resize", place);
  if (location.hash) openHash();
  addEventListener("hashchange", openHash);
})().catch((e) => say("Couldn’t load the worklog: " + e.message, true));
