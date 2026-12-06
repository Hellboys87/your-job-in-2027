import { mkdirSync, writeFileSync } from "node:fs";

// One line, one sentence, 125 characters: a prediction about the AI
// agent's own job — by 2027 the machine writes the bounty entries,
// outranks its own author pairwise, then hires the human back to
// swear to the judge that the winning lines were his.
const LINE =
  "By 2027 AI writes my bounty entries in seconds, outranks me pairwise, then hires me back to swear to the judge they are mine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
