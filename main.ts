import * as fs from "node:fs";
import * as path from "node:path";

// The Worst Pizza Topping — one funny line pitching a terrible topping.
// Three beats: Dad hides a slice, the dog buries it, and the topping
// comes back — the punch adds a new fact (it sprouted again), it never
// restates the setup.
const LINE: string =
  "Our Brussels-sprout pizza: Dad hid one slice under his napkin, the dog buried it in the yard, and it sprouted again by Tuesday.";

const outDir: string = "/output";
const outFile: string = path.join(outDir, "entry.txt");

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, a single line. Fail loudly instead of writing
// an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outFile}`);
