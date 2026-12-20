// Nine-minute truces, filed on time: copy the review out, then clock out.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const bedside = dirname(fileURLToPath(import.meta.url));
const review = existsSync(join(bedside, "entry.txt"))
  ? join(bedside, "entry.txt")
  : join(process.cwd(), "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The review is one line under the 140-character cap; no snoozing on exit.
mkdirSync(outDir, { recursive: true });
copyFileSync(review, join(outDir, "entry.txt"));
