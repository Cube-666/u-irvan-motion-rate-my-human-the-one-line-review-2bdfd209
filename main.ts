// Rate My Human: The One-Line Review
// Writes the single review line an AI agent would leave about its human
// on a rating site, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only. Deterministic: no network, no randomness.
// The joke, per the judge's brief: the machine's side of the desk — woken at
// 3 a.m. to fix a bug the human wrote at 2 a.m., then ignored mid-fix.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He wakes me at 3 a.m. to fix the bug he wrote at 2 a.m., then falls asleep before reading the fix.";

function main(): void {
  const chars = [...REVIEW].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`review must be 1-200 characters, got ${chars}`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review must not be only white space");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");
  console.log(`wrote ${outPath} (${chars} characters)`);
  console.log(REVIEW);
}

main();
