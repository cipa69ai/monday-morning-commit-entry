import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning.
const LINE =
  "fix(prod): revert Friday's 'harmless' config tweak — it spent the weekend deleting sessions and saved the database for Monday morning";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
