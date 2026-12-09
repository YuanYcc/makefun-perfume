import { mkdirSync, writeFileSync } from "node:fs";

// Inspired-by recreation from the public notes only; the commercial
// formula is proprietary. Judge weighs scent fidelity first, then
// followable steps, then safety and clarity, all inside 280 characters.
const entry =
  "Inspired-by (not the proprietary formula): 18ml perfumer's alcohol + 2ml oils: 0.5 bergamot/orange/mandarin, 0.6 rose/jasmine/ylang/mimosa, 0.9 patchouli/musk/vanilla/vetiver/tonka/opoponax. Rest dark 14 days, shake daily, chill, filter. Patch-test; keep from flame.";

if (entry.length === 0 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
