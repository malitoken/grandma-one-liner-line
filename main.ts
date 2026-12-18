// Grandma's Funniest One-Liner — make.fun one-liner bounty
// Why it works: three news items in escalating order — soup, a promotion,
// a dead plant — then the real payload: she has details and no patience,
// so the call is not optional.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 120;
const line =
  "I made soup, your cousin got promoted, and your plant died — call me, I have details and no patience.";

// Guards: exactly one line, within the tight 120-char cap, and it must keep
// the soup / family-news / call-me premise.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (!/soup/i.test(line) || !/call me/i.test(line)) {
  throw new Error("entry lost the soup / call-me premise");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
