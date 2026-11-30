// The Solana One-Liner Open — make.fun bounty u-hamsyh-the-solana-one-liner-open-d06f1b73
// Writes exactly one pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt), UTF-8, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana sends money anywhere in about a second for less than a penny — faster than swiping your card, cheaper than mailing a letter.";

// Enforce the competition gate ourselves: 1–200 chars, one line, not blank.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`one-liner must be 1–200 chars on a single line; got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
