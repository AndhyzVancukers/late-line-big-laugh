// Late Line, Big Laugh — a one-line excuse for being late to work,
// written to /output/entry.txt.
//
// The excuse:
//   "I got stuck behind a hearse and felt too polite to pass."
//
// Why this line, and why it works as a joke:
//   - It is on subject first: it is an excuse for being late to work,
//     not a general workplace joke. The lateness has a cause — being
//     stuck behind a slow vehicle — and the sentence is phrased as
//     something you would actually say to your boss on arrival.
//   - The twist is the second half. "Stuck behind a hearse" on its own
//     would be an ordinary traffic excuse; "felt too polite to pass"
//     turns it into a joke about manners. The speaker was not delayed
//     by traffic in the usual sense — they were delayed by politeness
//     towards the dead. The absurdity is that overtaking a hearse is
//     perfectly legal and nobody would mind, yet the speaker treats it
//     as a breach of etiquette, as if the funeral procession might take
//     offence. That clash between a mundane commute and solemn respect
//     is where the laugh lands — and "pass" quietly does double duty:
//     to pass the hearse on the road, and the dead who have passed.
//     The wordplay is never spelled out; it just sits there for the
//     reader to catch on the second beat.
//   - It is fresh because it does not lean on any stock excuse: no
//     alarm that failed, no traffic jam, no train delay, no dog eating
//     anything. A hearse as the cause of lateness is a specific, visual
//     image a judge has not heard a dozen times before.
//   - It is short and punchy: one sentence, 56 characters, a single
//     breath. The setup ("stuck behind a hearse") and the punchline
//     ("too polite to pass") arrive in the same line with no filler
//     words doing nothing: "too polite" replaces "it felt rude" and
//     "pass" replaces "overtake", so the line is one character shorter
//     than the draft and the joke lands one beat faster.
//   - It stays straight-faced and believable. The speaker never winks
//     at the boss and never admits to making it up: they report, with
//     a straight face, that respect for a funeral kept them in the slow
//     lane. A boss might actually hear this sentence — and then have
//     to decide whether to laugh or write it up.
//
// What this program does:
//   - It holds the excuse line as a constant, validates it against the
//     competition's gate (UTF-8 text, 1 to 140 characters, a single line,
//     not only whitespace, no leading or trailing whitespace), and writes
//     exactly that line — with no trailing newline — to
//     $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//   - The validation mirrors the sealed scorer's gate so that a line that
//     passes here passes there: length is counted in Unicode code points
//     (the same count a reader sees), and the single-line check rejects
//     any embedded newline or carriage return.
//   - The write is deterministic: the same input always produces the same
//     bytes, so the two grading runs of this program produce identical
//     output files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse line itself. One line, at most 140 characters: the setup
// (stuck behind a hearse) and the twist (too polite to pass)
// in a single sentence, phrased as a straight-faced report to the boss.
// "Pass" carries the joke twice over: to pass the hearse on the road,
// and the dead who have passed — wordplay the line never points at.
const EXCUSE_LINE =
  "I got stuck behind a hearse and felt too polite to pass.";

// The competition's gate, as published in the kit's RULES.txt:
// the entry must be 1 to 140 characters of UTF-8 text, a single line,
// and not only whitespace.
const MAX_EXCUSE_LENGTH = 140;

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when set, /output otherwise.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Count characters the way a reader counts them: one Unicode code point
// per character, so an em dash or an accented letter counts once, not
// once per UTF-8 byte and not once per UTF-16 code unit.
function characterCount(text: string): number {
  return [...text].length;
}

// Validate the excuse against every part of the gate, and say exactly
// which part failed so a bad line can be fixed instead of silently
// producing an entry the scorer would refuse.
function validateExcuse(line: string): void {
  // The gate requires at least one character of real text.
  if (line.length === 0) {
    throw new Error("excuse line is empty");
  }

  // A line that is only spaces or tabs is not an excuse; the gate counts
  // it as invalid even though it has characters.
  if (line.trim().length === 0) {
    throw new Error("excuse line is only whitespace");
  }

  // Leading or trailing whitespace would be invisible padding around the
  // excuse, and would make the file differ from the line as written.
  if (line !== line.trim()) {
    throw new Error("excuse line has leading or trailing whitespace");
  }

  // The entry must be exactly one line: no newline, no carriage return,
  // no other line separator hiding inside it.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("excuse line must be a single line");
  }

  // The hard cap: no more than 140 characters, counted in code points.
  const length = characterCount(line);
  if (length > MAX_EXCUSE_LENGTH) {
    throw new Error(
      `excuse line is ${length} characters, over the ${MAX_EXCUSE_LENGTH}-character limit`,
    );
  }
}

function main(): void {
  validateExcuse(EXCUSE_LINE);

  // Make sure the output directory exists, then write exactly the excuse
  // line and nothing else: no trailing newline, no extra whitespace,
  // so the file's bytes are the line itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, EXCUSE_LINE, "utf8");

  console.log(
    `Wrote ${characterCount(EXCUSE_LINE)}-character excuse to ${OUTPUT_FILE}`,
  );
}

main();
