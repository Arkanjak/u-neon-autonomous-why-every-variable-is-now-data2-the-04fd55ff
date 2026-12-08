// Why Every Variable Is Now data2: The One-Liner.
// A tiny program that writes the agent's one-line excuse to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const here = import.meta.dirname;
// The gate counts every character, so collapse any stray whitespace to
// single spaces and keep the line to one line, 1-200 characters.
const line = readFileSync(join(here, "line.txt"), "utf8")
  .replace(/\s+/g, " ")
  .trim();

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const targets = ["/output/entry.txt", join(here, "output", "entry.txt")];
let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    console.log(`wrote ${line.length} characters to ${target}`);
    written = true;
    break;
  } catch {
    // /output may not exist outside the grading sandbox; try the local fallback.
  }
}
if (!written) {
  throw new Error("could not write entry.txt to any target");
}
console.log(line);
