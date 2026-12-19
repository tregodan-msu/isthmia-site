// Reading notes: the team's own notes on how cards and notebooks were written. The text stays in the private repo and is
// fetched with the GitHub key, so it is never part of the public site. Saving does not publish anything.
import { unlock, getText, putFiles } from "../../js/gate.js?v=0eb0d1eb2f";
import { render } from "../md.js?v=0eb0d1eb2f";

const PATH = "sites/inventory/import/reading-guide.md", $ = (s) => document.querySelector(s);
let saved = "";
const say = (t, bad) => { $("#msg").textContent = t; $("#msg").className = bad ? "bad" : ""; };

const changed = () => $("#t").value !== saved;
function mark() { $("#save").disabled = !changed(); }
function editing(on) {
  $("#t").hidden = !on; $("#view").hidden = on; $("#edit").textContent = on ? "Preview" : "Edit";
  if (!on) $("#view").innerHTML = render($("#t").value);
}

async function save() {
  const text = $("#t").value.replace(/\s*$/, "\n");
  $("#save").disabled = true; $("#t").readOnly = true; say("Saving…");
  try {
    const now = await getText(PATH);
    if (now !== null && now.replace(/\r\n/g, "\n") !== saved) throw new Error("somebody else has changed the notes since you opened them. Copy your text, reload the page and add it again.");
    await putFiles([{ path: PATH, text }], "Reading notes");
    saved = $("#t").value = text; editing(false); say("Saved.");
  } catch (e) { say("Not saved: " + e.message, true); }
  $("#t").readOnly = false; mark();
}

(async () => {
  await unlock("Reading notes");
  say("Loading…");
  const text = await getText(PATH);
  if (text === null) throw new Error("the notes file was not found (" + PATH + ").");
  $("#t").value = text; saved = $("#t").value;
  editing(false); say(""); $("#edit").disabled = false;
  $("#edit").onclick = () => editing($("#t").hidden);
  $("#t").oninput = mark; $("#save").onclick = save;
  addEventListener("beforeunload", (e) => { if (changed()) { e.preventDefault(); e.returnValue = ""; } });
})().catch((e) => say("Couldn’t load the notes: " + e.message, true));
