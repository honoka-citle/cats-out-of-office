// Cat's Out-of-Office — make.fun bounty entry (193/200 chars).
// Deterministic: writes the fixed entry text to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Out of office. I am asleep on the warm laundry and will not be checking " +
  "email, the door, or your feelings. Urgent matters may be left by the " +
  "food bowl. Return: when the sunbeam moves. — The Cat";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
