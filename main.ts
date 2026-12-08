// Your Houseplant's One-Line Review of You
// make.fun bounty: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// The plant speaks: a one-line performance review of its caretaker,
// honest about the watering, the light and the neglect.

import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the plant's own voice. "Low-maintenance" is the human's
// flattering label; translated into plant, it means three weeks of being
// forgotten by the window — and survival powered by spite, not care.
// The em dash is the beat: praise, pause, then the plant's verdict.
const REVIEW =
  "He calls me low-maintenance — in plant, that means he forgot me by the window for three weeks, and I lived purely out of spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
