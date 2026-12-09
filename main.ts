// A Dog's One-Line Yelp Review — entry program.
//
// A dog reviews the doorbell camera: the snitch on the wall that filmed
// six minutes of barking at the mailman and sent the video to the human.
// One star, because the camera told on the wrong dog.
//
// Writes exactly one line to /output/entry.txt. Deterministic: the same
// bytes on every run. No network, no input, no randomness, no clock,
// no environment reads.
import { readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star for the doorbell camera. It filmed me barking at the mailman for six minutes, sent the video to my human, and now I am the one in trouble. I did nothing wrong. The mailman started it.";

// The gate in RULES.txt: 1 to 200 characters, one line, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function countChars(text: string): number {
  return Array.from(text).length;
}

function fail(message: string): never {
  console.error(`invalid entry: ${message}`);
  process.exit(1);
}

function checkEntry(text: string): void {
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    fail("must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("must be a single line");
  }
}

checkEntry(REVIEW);
writeFileSync("/output/entry.txt", REVIEW, "utf8");

// Read the artifact back and confirm it is byte for byte the review:
// a write that silently truncated or re-encoded the text must fail loudly.
if (readFileSync("/output/entry.txt", "utf8") !== REVIEW) {
  fail("written entry does not match the review");
}
