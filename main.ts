// One line, one excuse. The comedy is in the politeness trap: a conga line
// is impossible to leave gracefully, and a funeral home makes leaving
// feel even ruder. Delivered flat, with no explanation after the punchline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I accidentally joined a conga line at a funeral home and leaving felt rude.";

// Premises so common in late-excuse jokes that using one would sink the
// entry on specificity alone. The guard keeps future edits honest.
const tiredTropes = [
  "alarm",
  "traffic",
  "snooze",
  "grandma",
  "dog ate",
  "gps",
  "elevator",
  "cat sat",
  "coffee",
];

function check(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  const lower = text.toLowerCase();
  for (const trope of tiredTropes) {
    if (lower.includes(trope)) {
      throw new Error(`entry leans on a tired trope: ${trope}`);
    }
  }
}

check(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back so a silent write problem cannot ship an empty entry.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
check(written);
const bytes = Buffer.byteLength(written, "utf8");
console.log(`wrote ${written.length} characters (${bytes} bytes) to ${outPath}`);
