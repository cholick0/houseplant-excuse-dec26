// My Houseplant Died, One Sentence: Its Funniest Excuse
// A petty plant ranks the holiday care it received against the cat's
// and the mail's: a sitter, a neighbour, and for itself a sticky note.
// The three-item list builds the grievance; "composted myself" is the
// wounded punchline, so the sentence needs no extra joke after it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Before your holiday you arranged a sitter for the cat, a neighbour for the mail, and a sticky note saying 'water me' for me, so I took the hint and composted myself.";

// Gate: UTF-8 text of 1-200 characters, one sentence, no links.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one sentence with no edge whitespace");
}
if (/https?:|www\.|@/.test(entry)) {
  throw new Error("entry must carry no links or account names");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
