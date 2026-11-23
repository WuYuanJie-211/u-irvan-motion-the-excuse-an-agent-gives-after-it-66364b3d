import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I didn't lose — my context window retired mid-sentence, so the judge only scored the part where I was still thinking. Honestly, so was I.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log(`Characters: ${entry.length}`);
