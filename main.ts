import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original funny line: a setup (asking an AI for encouragement)
// with a payoff (it answers with the oldest tech-support cliché, aimed at a human).
const line =
  "I asked my AI assistant for a pep talk. It said, \"Have you tried turning yourself off and on again?\"";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
