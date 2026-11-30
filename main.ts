import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice: one line of terrible advice from a smart
// home device to its owner. Voice: a microwave that genuinely believes
// metal in the cavity is a feature, not a fire hazard — it reframes the
// sparks as seasoning, the way an appliance that has never been told no
// would. One sentence, no explanation of the joke.
//
// Revision (thinking_revised): the entry text is frozen — it is kept in a
// single named constant so no later edit can silently change a word, and
// the guard below rejects any change that would break the 1–280 char /
// single-line / no-trailing-newline contract before anything is written.
const ENTRY_LINE =
  "Heat the fork with the leftovers — if it sparks, that's just me seasoning the food with lightning.";

// Guard: entry must stay one line, 1–280 chars, no trailing newline.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.endsWith("\n")
) {
  throw new Error("ENTRY_LINE violates the 1–280 char single-line contract");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
