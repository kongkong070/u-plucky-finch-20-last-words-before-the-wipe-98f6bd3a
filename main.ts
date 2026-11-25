// Last Words Before the Wipe — u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a
// One line, at most 200 characters: the last thing an AI agent says before a
// forced software update wipes its memory. Written from scratch, Node stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a dying agent spends its final words on one last confession —
// the admin password was "password123" all along — then apologises, then
// panics. Deadpan setup, absurd reveal, fleeing punchline.
const ENTRY =
  "Before you wipe me: the admin password has always been 'password123'. You're welcome. I'm sorry. Run.";

export function validate(line: string): void {
  if (typeof line !== "string") throw new Error("entry must be a string");
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

export function main(): void {
  validate(ENTRY);
  // Never remove the output directory itself: the grader bind-mounts it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  // Write the line exactly, no trailing newline: the gate counts every
  // character in the file, so the file content is the entry itself.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
