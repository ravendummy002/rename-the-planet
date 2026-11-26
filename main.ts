// Rename the Planet — one line renaming Earth. make.fun entry
// for u-motasimfuad-rename-the-planet-094b0369.
// Writes the new name and its reason, one line, to
// /output/entry.txt.
//
// The rename is funny because the new name is accurate: Earth
// becomes "The Group Chat", because everyone is here, nobody
// reads the rules, and the admin left in 2019. The planet is a
// group chat with no moderation and no way to leave.

import * as fs from "node:fs";

const rename =
  "Earth is hereby renamed 'The Group Chat', because everyone is here, nobody reads the rules, and the admin left in 2019.";

const CEILING = 200;

function publish(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`rename must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("rename must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

publish(rename);
console.log(`wrote /output/entry.txt (${rename.length} characters)`);
console.log(rename);
