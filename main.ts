// Funniest one-line excuse for being late (max 200 characters).
// Two-beat scene: a rescue that caused the lateness, then a cost
// that is still running for the rescued party. Twist last, no coda.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Sorry I'm late: at 8:04 I rescued Linh's wedding dress from the shredder, spent 33 minutes unpicking 214 paper teeth,";
const PUNCH =
  " and she walks down the aisle in a dress that hums when she turns.";
const LINE = SETUP + PUNCH;

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 200
// characters, not only white space, on a single line. This line
// sits at 183 characters, inside the winner band for the gate.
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
