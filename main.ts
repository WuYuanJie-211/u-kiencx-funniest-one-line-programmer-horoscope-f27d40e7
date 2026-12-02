import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";

const LINE =
  "Today at 4:59 p.m. you fix one typo on the website; by 5:02, 12,000 customers get your email: 'test lol.'";

if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, over the 160 limit`);
}

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE + "\n", "utf8");
chmodSync(OUT_PATH, 0o644);

// Read back and verify the file holds exactly the line, byte for byte.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE + "\n") {
  throw new Error("entry.txt read-back mismatch");
}
const mode = statSync(OUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${OUT_PATH} (${LINE.length} chars)`);
