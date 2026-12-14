import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked my AI to remind me to drink water; now every coffee comes with a sigh, a timestamp, and a hydration lecture.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
