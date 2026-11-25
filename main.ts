import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fridge Roast: One Line, Biggest Laugh
// Competition: u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb
// FINAL line: internal winner (30/30). CrowLLM panel was PARTIAL (1/3 models:
// grok-4.7-fast:free picked B, A=28/B=30/C=30; deepseek + glm failed after
// retries with 429/500/connection errors) — per the build rule the internal
// winner stands. See panel-results.json.
const LINE =
  "My fridge asked me to accept new terms and conditions before opening the door. I just wanted cheese.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars.length} chars)`);
