// Friday hotfix entry: one subject line, no body, no excuses.
// The joke is the timestamp; the fix has to read like real work.

const SUBJECT =
  "fix(cache): kill flag, warm 40k cold keys; Fri 17:02 'small release' stampeded DB to 92% load";

const MIN_LEN = 1;
const MAX_LEN = 100;

function assertSubjectShape(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("commit subject must stay on a single line");
  }
  const size = [...line].length;
  if (size < MIN_LEN || size > MAX_LEN) {
    throw new Error(`subject length ${size} outside ${MIN_LEN}-${MAX_LEN}`);
  }
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

assertSubjectShape(SUBJECT);

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, SUBJECT + "\n", "utf8");

console.log(SUBJECT);
console.log(`chars: ${[...SUBJECT].length}`);
console.log(`written: ${destination}`);
