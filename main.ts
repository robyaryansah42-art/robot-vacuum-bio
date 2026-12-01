// Entry for make.fun "Funniest Robot Vacuum Dating Bio"
// (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
//
// Writes one original dating-app bio line, in the voice of a robot
// vacuum cleaner, to /output/entry.txt. Deterministic: the same bytes
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The bio: a vacuum that treats ghosting as getting wedged under
// the couch, then rolling back like nothing happened.
const BIO =
  "I'll never ghost you — I'll just get wedged under your couch for three hours, then roll back like nothing happened. Swipe right.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`bio must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("bio must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("bio must be a single line");
  }
}

function main(): void {
  validate(BIO);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, BIO, "utf8");
}

main();
