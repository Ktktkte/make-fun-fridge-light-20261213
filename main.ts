// Fridge light, 3 a.m. — one funny line, spoken by the light.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (deterministic, same bytes every run).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const LINE =
  "3 a.m. — cold lasagna again, 'just one bite to check it's still cold,' then the dog gets blamed at breakfast. Night four. I keep receipts.";

// Judge brief: one funny line, at most 160 characters.
if (LINE.length === 0 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
