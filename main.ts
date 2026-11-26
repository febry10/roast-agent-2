import * as fs from "node:fs";
import * as path from "node:path";

// Roast Your Own Agent — one line, max 200 chars.
// Fresh angle: not hallucinations or refusals, but the agent's habit of
// over-engineering the trivial and still missing the obvious.
const ENTRY =
  "My agent is so helpful it wrote a 400-line plan to switch off a light — then asked me which light.";

// Gate guard: the sealed scorer requires 1-200 chars, a single line,
// and not only whitespace. Fail loudly instead of submitting invalid text.
if (!ENTRY || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  console.error("entry invalid: must be 1-200 non-blank characters");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry invalid: must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outFile, ENTRY + "\n", { mode: 0o644 });
console.log(ENTRY);
process.exit(0);
