// Funniest One-Line Programmer Horoscope — entry writer.
// Writes the chosen horoscope line to /output/entry.txt.

import {
  writeFileSync,
  chmodSync,
  readFileSync,
  statSync,
  mkdirSync,
} from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Today your code review ends with one comment: 'who wrote this?' It was you, 14 months ago, at 4:47 a.m.";

const OUT = "/output/entry.txt";

// Self-check: the competition hard limit is UNDER 160 characters.
if (LINE.length >= 160) {
  throw new Error(`line is ${LINE.length} chars, must be under 160`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");
chmodSync(OUT, 0o644);

// Read-back check: content must be byte-identical and mode must be 0644.
const back = readFileSync(OUT, "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back mismatch: written file differs from the line");
}
const mode = statSync(OUT).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
}

console.log(`wrote ${OUT} (${LINE.length} chars, mode 644, read-back OK)`);
