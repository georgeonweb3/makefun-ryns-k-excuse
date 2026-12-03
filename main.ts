// The Worst Excuse for Replying "k" — make.fun program/v1 entry (Node 22).
// Tournament winner (5-0): the quantified response-rate punch with the
// blue-screen excuse at paragraph two. One line, 131 chars, inside the
// 1-280 char gate. Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output), then reads it back and re-checks the gate.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "214 words, three paragraphs; my brain blue-screened at paragraph two, so I sent one letter: a 0.5% response rate, above my average.";

const MAX_CHARS = 280;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
