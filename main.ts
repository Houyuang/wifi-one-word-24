import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One word for the Wi-Fi speed, then a six-word note.
// Revision: note trimmed from eight words to six for economy.
const entry = "Archaeological — every page arrives like a fossil.";

if (entry.length < 1 || entry.length > 180 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
const note = entry.split("—")[1].trim().replace(/\.$/, "").split(/\s+/);
if (note.length > 8) {
  console.error(`note check failed: ${note.length} words`);
  process.exit(1);
}
if (entry.split("—")[0].trim().includes(" ")) {
  console.error("form check failed: headword is not one word");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
