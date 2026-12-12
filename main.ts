// Laptop Dying — make.fun one-liner entry (v2).
// Node 22, standard library only, no network. Writes the entry line to
// /output/entry.txt and ignores stdin and the environment.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line itself: 85 characters, no trailing newline. A dying laptop
// delivers one last verification code and notes that the code gets ten
// minutes while it gets one — the same one percent it has left.
const LINE =
  "1% left. Your verification code is 739201. It expires in 10 minutes. I expire in one.";

// The gate only judges UTF-8 text of 1 to 120 characters that is not
// only white space, so refuse to leave an invalid entry behind.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-120 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Confirm what landed on disk is byte-for-byte the intended line.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("output entry.txt does not match the entry line");
}
