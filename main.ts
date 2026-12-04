// SOL Tomorrow: The Sharpest Call Wins
// Writes one short SOL price call for tomorrow (5 Dec 2026) to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL closes tomorrow near $70.50, up from $66.58. Thursday's flush to $62.35 washed out weak hands and left RSI near 30, so the relief bounce already underway tests the $70.63 24h high. Wrong if SOL closes below $62.75.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
