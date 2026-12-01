// Funniest One-Line Programmer Horoscope
// Writes the entry line to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1 to 159 characters, not only whitespace, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Gemini, your pager stays silent all week — until the one night you finally sleep, when it rings for a service you've never heard of.";

// Gate limits from RULES.txt: the sealed scorer accepts 1 to 159 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

// Gate validation: 1–159 characters, not only whitespace, no trailing newline.
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} characters, must be ${MIN_CHARS}–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
