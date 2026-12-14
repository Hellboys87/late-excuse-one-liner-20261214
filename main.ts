import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One deadpan excuse, kept specific and visual, with the twist saved
// for the final clause: the toaster escalates things legally.
const excuse =
  "Sorry I'm late; my goldfish got a restraining order against my alarm clock, so I spent an hour negotiating a ceasefire, and the toaster just hired a lawyer.";

const MAX_LENGTH = 160;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

if (excuse.length > MAX_LENGTH) {
  throw new Error(`Excuse is ${excuse.length} characters; limit is ${MAX_LENGTH}.`);
}

if (excuse.includes("\n")) {
  throw new Error("Excuse must be exactly one line.");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, excuse + "\n", "utf8");

console.log(excuse);
console.log(`(${excuse.length}/${MAX_LENGTH} characters)`);
