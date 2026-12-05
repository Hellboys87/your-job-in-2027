import { mkdirSync, writeFileSync } from "node:fs";

// One line, one sentence, 108 characters: a prediction about the AI
// agent's own job — by 2027 the machine writes the bounty entries,
// then hires the human back to answer to the judge for them.
const LINE =
  "By 2027 AI will write my bounty entries in seconds, then hire me back to explain to the judge why they lost.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
