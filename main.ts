// Takes the finished word + definition from line.txt, verifies it fits
// the rules, and copies it byte-for-byte into entry.txt for the scorer.
import { mkdirSync as makeDir, readFileSync as readText, writeFileSync as writeText } from "node:fs";
import { join as joinPath } from "node:path";

// Folder this script lives in, pulled straight from its module URL.
const here = new URL(".", import.meta.url).pathname;

let content = readText(joinPath(here, "line.txt"), "utf8");

// Shave off a single line break at the end when the file has one.
content = content.replace(/\n$/, "").replace(/\r$/, "");

// The entry has to be present and fit the 140-character ceiling,
// counted as Unicode code points.
function checkSize(s: string): void {
  const points = [...s].length;
  if (points === 0) {
    throw new Error("nothing to submit: line.txt came back empty");
  }
  if (points > 140) {
    throw new Error(`too long to submit: ${points} characters, ceiling is 140`);
  }
}

// A text of pure whitespace is not a real entry.
function checkBlank(s: string): void {
  if (s.trim() === "") {
    throw new Error("nothing but spaces: the entry has no real text");
  }
}

checkSize(content);
checkBlank(content);

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
makeDir(target, { recursive: true });
writeText(joinPath(target, "entry.txt"), content, "utf8");
