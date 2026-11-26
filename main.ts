// Fortune Cookie Funnies for Engineers — entry program.
// Validates entry.txt (1-120 non-blank chars) and writes it to the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry path resolved absolutely from this file, independent of the CWD.
const ENTRY_PATH = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const LINE = readFileSync(ENTRY_PATH, "utf8").replace(/\r?\n$/, "");

// Gate guard: the bounty allows at most 120 characters, at least 1.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim() === "") {
  throw new Error(`entry line invalid: ${LINE.length} chars (must be 1-120)`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });
const OUT_PATH = join(OUT_DIR, "entry.txt");
writeFileSync(OUT_PATH, LINE, "utf8");

// Read back and confirm the output is byte-identical to the entry.
if (readFileSync(OUT_PATH, "utf8") !== LINE) {
  throw new Error("output mismatch: written entry differs from entry.txt");
}
console.log(`entry: ${LINE.length} chars -> ${OUT_PATH}`);
