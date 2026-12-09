import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: keep real commit voice, but make the gap do the work.
// One renamed variable against 214 files and a near-even diff stat
// is the understatement; the parenthetical quietly admits the rest.
const commitLine =
  "refactor: small cleanup, one variable renamed; 214 files, +8,204 -8,203, no behaviour change (allegedly)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (commitLine.length < 1 || commitLine.length > 140) {
  throw new Error(`commit line must be 1-140 characters, got ${commitLine.length}`);
}
writeFileSync(join(outDir, "entry.txt"), commitLine + "\n");
console.log(commitLine);
