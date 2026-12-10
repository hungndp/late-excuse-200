// Funniest one-line excuse for being late (max 200 characters).
// Two-beat scene: the incident that caused the lateness, then a cost
// that is still running for someone else. Twist last, no coda.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: the elevator stalled at 8:06, I held bride Maya's bouquet for 31 minutes, and groom Ben is still downstairs signing his car over to the $25-a-song string quartet.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 200
// characters, not only white space, on a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte what the judge will see.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from LINE");
}
console.log(`wrote ${chars} characters to ${outPath}`);
