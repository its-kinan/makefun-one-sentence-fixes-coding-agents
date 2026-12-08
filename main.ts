import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line: fail-before / pass-after proof, with the evidence
// pasted, before the agent may say done.
const line =
  "Never say done until the same test fails before your fix and passes after it — paste both outputs in your reply.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
