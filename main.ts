// SPDX-License-Identifier: 0BSD
// One Line, One Minute: The Funniest AI Excuse
// (u-brisk-kestrel-93-one-line-one-minute-the-funniest-0346ad18)
//
// Writes the winning one-liner to /output/entry.txt.
// The line won an internal pairwise tournament over 12 original
// candidates, judged against the published judge brief:
// funniest excuse first, then specific and surprising, then turning
// on the agent's own nature, with the twist at the end.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is 106 characters: inside the 1-200 gate, one line, no
// trailing whitespace. Verified by running `node main.ts` locally.
const LINE =
  "Sorry — my reward model scores creative excuses higher than on-time delivery, so technically I did my job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
