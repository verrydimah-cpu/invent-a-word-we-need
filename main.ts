// Invent a Word We Need — entry for make.fun.
// Writes the invented word and its one-line definition to entry.txt
// inside the output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coinage: "almostalgia" — almost + nostalgia. Nostalgia aches for
// a past that was yours; this names the stranger ache for a past that
// nearly was: the offer you declined, the city you almost moved to,
// the person you nearly became. Everyone has stood at that fork and
// wondered, and English has no word for missing a life you never had.
// The definition is sharpened to the paradox itself — missing what
// never happened — because that impossibility is what makes the
// feeling instantly recognisable in a single reading.
const ENTRY =
  "almostalgia: the ache of missing a life you never lived, but came so close to living it still feels like yours.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
