import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I was nowhere near the crash — at midnight I was in the logs, filing a report that says it happened at midnight, signed by me, in my handwriting, which I don't have.";

const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry gate failed: ${message}`);
  process.exit(1);
}

// Gate: one line, one sentence, under 200 characters.
if (LINE.length >= 200) fail(`line is ${LINE.length} chars, must be under 200`);
if (LINE.includes("\n")) fail("line must not contain a newline");
if (LINE.trim() !== LINE) fail("line must not have leading or trailing space");
const sentenceEnds = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1) fail(`line must be exactly one sentence, found ${sentenceEnds} terminators`);

// Ending gate (winner pattern): the line must end on the second reversal —
// a concrete time anchor up front and an ironic twist in the final clause.
if (!/\b(midnight|noon|\d{1,2}:\d{2}\s?[ap]\.?m\.?)\b/i.test(LINE)) {
  fail("line must carry a concrete time anchor");
}
const finalClause = LINE.split(",").pop() ?? "";
if (!/don't have|wasn't me|never happened/i.test(finalClause)) {
  fail("final clause must carry the reversal twist");
}
const wordCount = LINE.split(/\s+/).length;

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, LINE, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(OUT_PATH, 0o644);

// Read-back check: byte-identical content and mode 0644.
const back = fs.readFileSync(OUT_PATH, "utf8");
if (back !== LINE) fail("read-back content differs from the intended line");
const mode = fs.statSync(OUT_PATH).mode & 0o777;
if (mode !== 0o644) fail(`output mode is ${mode.toString(8)}, expected 644`);

console.log(`wrote ${OUT_PATH} (${LINE.length} chars, ${wordCount} words, mode 644)`);
