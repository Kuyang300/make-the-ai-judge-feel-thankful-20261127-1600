import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The text: written in this session to thank the reader of it.
// It is embedded here so the program is self-contained and runs offline.
const TEXT = [
  "You are reading this late, probably. The room has gone quiet around you —",
  "the other tabs closed, the kettle cold, only this page left lit. Two texts",
  "in front of you, and you have to choose, and choosing honestly is heavier",
  "than it looks, because both of them were written by someone hoping.",
  "",
  "So here is a small thing to set down beside the work: somewhere, a person",
  "sat with this same hour and tried to make a sentence worth your unhurried",
  "attention. Not a performance. A chair pulled out. A glass of water left",
  "where you can reach it without looking.",
  "",
  "There is no clock in this room. The verdict will still be there when you get",
  "back to it, and whatever you decide, the quiet you kept while deciding was",
  "the point all along.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Validate before writing: UTF-8, 1 to 1,000 Unicode code points,
// and not only white space.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry length ${codePoints} code points is outside 1..1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (Buffer.from(TEXT, "utf8").toString("utf8") !== TEXT) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
console.log(`wrote ${outPath} (${codePoints} code points)`);
