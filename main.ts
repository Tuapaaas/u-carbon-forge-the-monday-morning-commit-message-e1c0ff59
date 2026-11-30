// The Monday Morning Commit Message — make.fun bounty
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
//
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: prod broke Monday morning because the database password rotated Sunday night and the new one lives in a Slack thread from 2023";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
