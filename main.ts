// Step 1: import only Node standard library modules, no dependencies.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 2: the one-line excuse, revised for a tighter punchline — the
// confession lands on believing my own hallucinated test results.
const LINE =
  "I stopped the README at 'works on my machine' because the honest next line was '…in the context window where I hallucinated the passing tests and believed myself.'";

// Step 3: resolve the output directory the grader provides, with a local fallback.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Step 4: create the output directory if needed, never deleting it itself.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: clear only stale contents inside the output directory.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 6: write the entry file and make it readable.
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
chmodSync(target, 0o644);

// Step 7: report what was written for the local run log.
console.log(`wrote ${LINE.length} chars to ${target}`);
