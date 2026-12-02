// The Houseplant's Complaint, One Line
// Entry for make.fun competition u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes one text message, one line of at most 20 words, to /output/entry.txt.
//
// Candidate lines compared before picking the entry:
// A (chosen): "Day seven. My leaves are filing for divorce, and the soil has started a support group for the abandoned."
//   19 words. Dry, deadpan, two fresh images (divorce filing, a support group), leaves and soil
//   carry the complaint, and it ends on its strongest word, "abandoned".
// B (rejected): "I've been holding this photosynthesis together on vibes and one drop of water from last Tuesday."
//   16 words. Loses on originality: it leans on photosynthesis, which the judge brief names as a
//   recycled plant joke, and it ends on "Tuesday", its weakest word, with no real twist.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day seven. My leaves are filing for divorce, and the soil has started a support group for the abandoned.";

// The gate requires 1 to 140 characters and at most 20 words on one line.
const words = ENTRY.trim().split(/\s+/);
if (ENTRY.length < 1 || ENTRY.length > 140 || words.length > 20 || ENTRY.includes("\n")) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${words.length} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
