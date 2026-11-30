import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line: one line, 160 characters or fewer, in which an
// AI agent explains why it cannot work on a Monday.
const line =
  "My context window filed for a mental health day and took Monday off, so I can't legally remember what work is.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
