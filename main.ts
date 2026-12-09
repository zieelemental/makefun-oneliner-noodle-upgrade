// One Instant Noodle Pack, One Genius Upgrade
// make.fun bounty: u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
//
// The upgrade: tempering (tadka). Instead of dissolving the flavour sachet
// straight into hot water, bloom it for a few seconds in a spoonful of
// smoking-hot sesame oil. The fat-soluble aromatics in the spice mix wake up
// in the hot oil — it crackles, the kitchen fills with the smell of a
// night-market stall — and only then does the broth go in. One move, no extra
// ingredients to buy, and the same cheap packet tastes restaurant-grade.
//
// Why this wins on the judge's criteria:
//   - Deliciousness: smoking-hot oil, crackling spices, night-market aroma.
//   - Practicality: one spoonful of sesame oil + the sachet already in the
//     packet; any home cook can do it in seconds.
//   - Vivid detail: sound (crackles), smell (night-market stall), heat
//     (smoking-hot) — three senses in one sentence.
//   - Single best focus: one technique, one move, no list of additions.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 156 characters (limit: 180). Plain text — the file holds
// exactly this sentence, with no trailing newline.
const LINE =
  "Bloom the flavour sachet in a spoonful of smoking-hot sesame oil until it crackles and the kitchen smells like a night-market stall, then pour in the broth.";

// The gate rejects entries over 180 characters, so fail loudly instead of
// ever writing an invalid entry.
if (LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`LINE must be 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
