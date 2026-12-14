// Taste of Home: One Line, One Trick — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — dish, one
// doable trick, mouth-watering image, humour in the last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dad's rendang: cook it past the point you panic, until the oil splits and the beef fries dark in its own sauce — he called patience just hunger with a lid on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
