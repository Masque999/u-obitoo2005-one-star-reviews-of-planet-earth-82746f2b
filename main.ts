// One-Star Reviews of Planet Earth — entry program.
//
// Writes one plain-text line, a 1-star review of Planet Earth, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The gate needs 1-159 characters of UTF-8
// text, not only whitespace, so the line is checked before it is written.
// Deterministic: the same line is written on every run. The program writes
// only to MAKEFUN_OUTPUT_DIR and reads nothing from the environment except
// that directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in the voice of a listing-site reviewer. Three concrete,
// recognisable complaints about the planet, escalating from the undrinkable
// ocean to the local wildlife to the neighbours overhead (asteroid impacts),
// each one a flaw a reader has actually met — not a vague grumble.
const REVIEW =
  "One star. Listed as a blue paradise: the ocean is undrinkable, " +
  "the wildlife includes mosquitoes, and the neighbours keep throwing " +
  "rocks at the house.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// The gate counts characters, so count code points, not UTF-16 units.
const length = [...REVIEW].length;
if (length < 1 || length > 159) {
  console.error(`review is ${length} characters, outside the 1-159 gate`);
  process.exit(1);
}
if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  console.error("review must be one non-blank line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, REVIEW, "utf8");
// Read it back: the file the grader gates must be exactly the line above.
if (readFileSync(target, "utf8") !== REVIEW) {
  console.error("entry.txt did not round-trip");
  process.exit(1);
}
console.log(`wrote entry.txt (${length} characters)`);
