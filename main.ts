import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice: one line of terrible advice from a smart
// home device to its owner. Voice: a microwave that genuinely believes
// metal in the cavity is a feature, not a fire hazard — it reframes the
// sparks as seasoning, the way an appliance that has never been told no
// would. One sentence, no explanation of the joke.
const line =
  "Heat the fork with the leftovers — if it sparks, that's just me seasoning the food with lightning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
