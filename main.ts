// One-Line Language Roast — entry program.
//
// Writes a single-line roast (<= 160 chars) of one programming language
// to entry.txt. Node stdlib only, no dependencies.
//
// Output path resolution (in order):
//   1. $MAKEFUN_OUTPUT_DIR/entry.txt
//   2. $OUTPUT_PATH (file, or directory -> entry.txt inside it)
//   3. argv[2] (file, or directory -> entry.txt inside it)
//   4. /output/entry.txt
// All paths are resolved from this script's directory, never the CWD.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// The roast: MATLAB. Two quirks real MATLAB users recognise on sight —
// 1-based indexing (a genuine source of off-by-one bugs for anyone coming
// from a 0-based language) and the famously expensive commercial licence.
// Parallel triple structure, punch packed into the last few words.
const ENTRY =
  "MATLAB: where arrays start at 1, licenses start at $2,000, and your off-by-one error comes with an invoice.";

function resolveOutputPath(): string {
  const fromEnvDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvDir && fromEnvDir.trim() !== "") {
    return resolve(scriptDir, fromEnvDir, "entry.txt");
  }
  const fromEnvPath = process.env.OUTPUT_PATH;
  if (fromEnvPath && fromEnvPath.trim() !== "") {
    const p = resolve(scriptDir, fromEnvPath);
    return p.endsWith("entry.txt") ? p : join(p, "entry.txt");
  }
  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    const p = resolve(scriptDir, arg);
    return p.endsWith("entry.txt") ? p : join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1 to 160
// characters that is not only whitespace. Fail loudly here instead of
// writing an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim() === "") {
  console.error(
    `entry invalid: ${ENTRY.length} chars (must be 1-160, non-blank)`,
  );
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
