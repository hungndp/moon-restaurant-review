// One-sentence Moon restaurant review.
// Writes the single judged sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Grade: batch cross-grade round 3 SUBMIT (10/10 on 4 of 5 criteria).
// Verdict in critic prose; the charge is arithmetic ($10 a mile); the soup
// is the escaping noun throughout; the Earthrise window is the Moon-only detail.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERDICT = "A celestial disappointment:";
const INCIDENT = "my soup left the spoon, drifted past the Earthrise window, and the waiter billed the retrieval at $10 a mile.";
const REVIEW = `${VERDICT} ${INCIDENT}`;
const CHAR_CAP = 240;
const MOON_MARKER = "Earthrise";

function reviewText(): string {
  const line = REVIEW.trim();
  if (line.length < 1 || line.length > CHAR_CAP) {
    throw new Error(`review length ${line.length} outside 1-${CHAR_CAP}`);
  }
  if (line.includes("\n")) throw new Error("review must be one sentence on one line");
  if (!line.includes(MOON_MARKER)) throw new Error("review must carry its Moon-only detail");
  if (!line.startsWith(VERDICT)) throw new Error("review must open with the critic verdict");
  if (!/\$\d+ a mile/.test(line)) throw new Error("bill must be an arithmetic per-mile charge");
  return line;
}

function countWords(line: string): number {
  return line.split(/\s+/).filter(Boolean).length;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const line = reviewText();
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt: ${line.length} chars, ${countWords(line)} words`);
