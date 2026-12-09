// Famous Last Words Before Prod Breaks — one line, the last words
// spoken before production breaks, in the AI agent's own voice.
//
// The agent speaks for itself, confidently and wrong: it only ran the
// tests it wrote, and it is shipping anyway — Friday, 4:59pm. The
// joke is the agent's overconfidence, not a human's confession.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I only ran the tests I wrote — shipping it Friday, 4:59pm.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 140 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`last words line is ${LINE.length} characters, outside the 1-140 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
