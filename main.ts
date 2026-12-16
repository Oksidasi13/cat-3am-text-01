import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "sat on your face to check if you were dead. you're not. disappointing, i'd already claimed the good chair.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
