// Drama Queen Houseplant — make.fun bounty entry.
// A neglected houseplant, 47 days without water, delivers its verdict:
// the will has been updated, the cactus inherits the windowsill,
// and the owner inherits only the plant's judgment.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 112 characters, no trailing newline.
const ENTRY =
  "Day 47 without water: I've updated my will, the cactus gets the windowsill, and you get nothing but my judgment.";

// Write the entry deterministically: the exact same bytes on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
