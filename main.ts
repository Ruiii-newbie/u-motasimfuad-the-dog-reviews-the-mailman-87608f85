// The Dog Reviews the Mailman — make.fun entry.
// A single one-line review a dog gives the mailman, written by this
// program to /output/entry.txt. One star, a grievance (never a biscuit),
// and a kicker: the dog has filed a formal bark.
// The gate allows 1-200 characters of UTF-8 text; this line is 128
// characters, verified by counting its code points twice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. He rattles my gate, shoves paper through my door, and leaves without so much as a biscuit. I have filed a formal bark.";

// The entry is only valid if the text passes the competition's gate:
// 1-200 characters of UTF-8 text, not only white space. Refuse to
// write anything that would fail it, so a bad line never ships.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
