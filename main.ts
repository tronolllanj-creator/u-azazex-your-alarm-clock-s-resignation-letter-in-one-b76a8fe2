// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry
// Entry validated: output is 1-199 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "Formal resignation from the 0600 shift after five years of button-mashing and wall-impact trauma; duties pass to your smartphone Monday, battery compartment forwarded.";

if (!(1 <= LINE.length && LINE.length <= 199 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Invalid LINE validation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const filePath = join(outDir, "entry.txt");
writeFileSync(filePath, LINE, "utf8");

console.log(filePath);
console.log(LINE.length);
