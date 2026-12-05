// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry
// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
// Writes one brutal Wi-Fi roast to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The roast: the Wi-Fi only ever "works" in two useless modes —
// endless buffering, or the classic turn-it-off-and-on-again advice —
// and still acts like a landlord collecting rent for both.
const LINE =
  "My Wi-Fi has two speeds: buffering and 'have you tried turning it off and on again?' \u2014 and it charges rent for both.";

const MAX_CHARS = 180;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(LINE);

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (chars > MAX_CHARS) {
  throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS}-char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must contain exactly the line,
// byte for byte, still a single line within the limit.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the entry line");
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("read-back shows a multi-line entry");
}
console.log(`Verified read-back: ${backChars} chars, single line, exact match`);
