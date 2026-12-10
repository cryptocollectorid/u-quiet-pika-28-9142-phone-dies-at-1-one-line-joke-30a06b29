// Phone Dies at 1%: One-Line Joke Contest
// Entry for make.fun bounty u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// Deterministic: writes the same single line to /output/entry.txt on every run.
// No dependencies, no network, Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a phone dies at 1% mid-goodbye-text, leaving an unfinished
// sentence behind. Arc: the panic of the last percent -> the cut-off
// farewell ("tell my charger I—") -> the twist: the unfinished sentence
// accidentally makes the speaker sound more dramatic than they ever have.
// Warm and self-recognising: the joke is on the moment, not on a person.
// One line, no trailing newline, so the gate sees exactly the joke.
const ENTRY =
  "My phone died at 1% mid-text, so my last words to the group chat are 'tell my charger I—' — the most dramatic I've ever sounded.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
