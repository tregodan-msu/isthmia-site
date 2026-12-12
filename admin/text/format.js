// The reading files (sites/<site>/readings/<code>.txt, see scripts/readings.py), shared by the pages Page text and To decide.
// One block per scan: "== <scan>", then "@checked who, date" once a person has checked it, then the text.
export function parse(text) {
  const p = text.split(/^== (.+)$/m), scans = [];
  for (let i = 1; i < p.length; i += 2) {
    const m = p[i + 1].match(/^\n@checked ([^\n]*)/);
    scans.push({ id: p[i].trim(), by: m ? m[1] : "", t: (m ? p[i + 1].slice(m[0].length) : p[i + 1]).replace(/^\n+|\n+$/g, "") });
  }
  return { head: p[0], scans };
}
export const write = (f) => f.head + f.scans.map((s) => `== ${s.id}\n${s.by ? `@checked ${s.by}\n` : ""}${s.t}\n`).join("\n");
// a line that looks like the start of another scan would break the file
export const clean = (t) => t.replace(/^(==|@checked)(?= )/gm, "").replace(/^\n+|\n+$/g, "");
// where a question stands. Older questions have only answer and settled ("who, date"); the page Page text still sets only those.
//   open · answered (not acted on yet) · done · object (someone must look at the object) · unknowable (the doubt is kept, also in public)
export function status(q) {
  if (q.status === "object" || q.status === "unknowable") return q.status;
  return q.settled ? "done" : q.answer ? "answered" : "open";
}
