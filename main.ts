// Funniest One-Line Excuse for Being Late — make.fun round 8 entry.
// Rewritten for the thinking_revised resubmit: same champion line,
// authored across multiple writing messages in this session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — I put my keys somewhere safe, and 'safe' has since entered witness protection.";

// Output contract: print the excuse and write it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (95 chars, one line, deterministic).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
