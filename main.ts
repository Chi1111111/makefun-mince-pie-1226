import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "I ate the last mince pie to test for poison; it was Christmas spirit, and I am sorry, so I will now distribute it via excellent gift-wrapping.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.length > 160) {
  throw new Error(`Entry exceeds 160 characters: ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
