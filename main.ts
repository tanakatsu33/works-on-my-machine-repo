// make.fun entry (program/v1): writes exactly one line of text to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), 1-280 chars, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the classic developer excuse, delivered with full confidence.
const SETUP = "It works on my machine — ";
// Punch: the "machine" is a demo prop, and even the prop can't handle scrutiny.
const PUNCH =
  "the machine in question is a cardboard prop I built for the demo, and even it segfaults whenever anyone asks a follow-up question.";

const ENTRY = SETUP + PUNCH;
const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} chars`);
// Reject every Unicode line break, not just \r and \n, so the entry is truly one line.
if (/[\n\r\v\f\u0085\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
