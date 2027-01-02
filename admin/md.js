// The little Markdown the admin notes use (Reading notes, Worklog): headings, "- " lists, tables, bold, code.
export const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

// join: lines that follow each other make one paragraph, and an indented line continues the list item above (Worklog entries are
// wrapped by hand); without it every line is its own paragraph (Reading notes).
// inline: another way to write the text of a paragraph, item or cell (Worklog: with links to the scans).
export function render(md, join = false, text = inline) {
  if (join) {
    const lines = [], start = (l) => !l.trim() || /^(#{1,3} |- |\|)/.test(l);
    for (const l of md.split(/\r?\n/)) {
      const prev = lines[lines.length - 1];
      if (prev !== undefined && prev.trim() && !/^(#{1,3} |\|)/.test(prev) && !start(l.trimStart())) lines[lines.length - 1] = prev + " " + l.trim();
      else lines.push(l);
    }
    md = lines.join("\n");
  }
  const out = []; let open = "";
  const to = (tag) => { if (open !== tag) { if (open) out.push(`</${open}>`); if (tag) out.push(`<${tag}>`); open = tag; } };
  for (const l of md.split(/\r?\n/)) {
    const h = l.match(/^(#{1,3}) (.*)/);
    if (h) { to(""); out.push(`<h${h[1].length}>${text(h[2])}</h${h[1].length}>`); }
    else if (l.startsWith("- ")) { to("ul"); out.push(`<li>${text(l.slice(2))}</li>`); }
    else if (/^\|[-| :]+\|$/.test(l)) continue;
    else if (l.startsWith("|")) { const c = open === "table" ? "td" : "th"; to("table"); out.push(`<tr>${l.replace(/^\||\|\s*$/g, "").split("|").map((x) => `<${c}>${text(x.trim())}</${c}>`).join("")}</tr>`); }
    else { to(""); if (l.trim()) out.push(`<p>${text(l)}</p>`); }
  }
  to(""); return out.join("\n");
}
