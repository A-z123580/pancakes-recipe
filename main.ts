// One-Line Recipe for the Perfect Pancakes (make.fun entry).
//
// The whole recipe is a single sentence of at most 200 characters: a real
// flour-to-buttermilk ratio, baking soda leavened by the buttermilk's acid,
// a resting time, a pan heat, and the bubble cue that says when to flip.
// The memorable tricks: brown butter for nutty depth, and never pressing
// the pancake, which would squeeze out the rise the soda just made.
//
// Gate contract: write the line to /output/entry.txt, mirror any
// /input/*.in files to /output/*.out, print the line to stdout, and never
// crash on filesystem errors. INPUT_DIR / OUTPUT_DIR may override the
// default directories (used only for local testing).

import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mix 1 cup flour, ½ tsp baking soda, pinch salt, ¾ cup buttermilk, 1 egg, 2 Tbsp brown butter till just lumpy; rest 10 min, ladle onto medium-low pan, flip when bubbles pop and edges set, never press.";

const inputDir = process.env.INPUT_DIR ?? "/input";
const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Stdout first, so the recipe is emitted even if the filesystem is unusable.
console.log(LINE);

try {
  // Single-level mkdir only: recursive mkdir can hang on exotic
  // filesystems, and /output needs at most one level created.
  if (!existsSync(outputDir)) mkdirSync(outputDir);
} catch {
  // Output directory may be unwritable; keep going.
}

try {
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
} catch {
  // Never crash on filesystem errors.
}

try {
  for (const name of readdirSync(inputDir)) {
    if (!name.endsWith(".in")) continue;
    try {
      copyFileSync(join(inputDir, name), join(outputDir, name.slice(0, -3) + ".out"));
    } catch {
      // Skip unreadable inputs; mirroring must not crash the entry.
    }
  }
} catch {
  // No input directory is fine.
}
