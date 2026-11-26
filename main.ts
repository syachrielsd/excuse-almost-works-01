// The Excuse That Almost Works — make.fun entry
// Writes the winning screened line (SCREENING.md #1, 24/25) to entry.txt.
// Node 22 TypeScript, stdlib only. No network, no secrets, no outside files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner: 3 beats (burst at 5am -> plumber till lunchtime -> can't leave him
// unsupervised with the cat). Final clause reframes the whole line: the
// sender stays home not because of the burst, but because the plumber
// cannot be left unsupervised with the cat. GTA 6 is subtext only.
// Revision 1: "till noon" -> "till lunchtime": "noon" was flat and
// clock-like; "lunchtime" is the word a hurried text actually uses, it
// stretches the plumber's stay into a whole lost morning (so the
// supervision joke lands harder), and it moves the line from 109 into the
// 110-140 target band at 114 chars. Word count unchanged at 20.
const LINE =
  "Morning, boiler burst at 5am, plumber's in flat 12 till lunchtime and I can't leave him unsupervised with the cat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate enforcement, loud failure before writing anything.
const words = LINE.trim().split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`gate failed: entry is ${LINE.length} chars, must be 1-140`);
}
if (words.length > 20) {
  throw new Error(`gate failed: entry is ${words.length} words, max 20`);
}
if (LINE.trim().length === 0 || /\n|\r/.test(LINE)) {
  throw new Error("gate failed: entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify byte-equality.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("verification failed: entry.txt does not match the line");
}

console.log(`wrote ${outFile}`);
console.log(`chars: ${LINE.length}, words: ${words.length}`);
console.log(LINE);
