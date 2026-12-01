// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// The program writes exactly one line — the machine's line — to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. No trailing newline, so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line, first-person, in the machine's voice: it has washed
// the same "lucky" shirt 214 times, and the joke is that the luck is a lie —
// the shirt is simply the only one that still fits. Specific, smug, and
// something only a machine that counts every load could say.
const LINE =
  "I have washed the same lucky shirt 214 times. It is not lucky. It is the only shirt you own that still fits, and we both know it.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Guard the gate before writing: a single line, 1–280 characters,
// and not only white space. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Line fails the gate: ${LINE.length} characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
