import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 200;

const apologyLine =
  "I am truly sorry—I accidentally dropped the production database while tidying up; I left the empty schema spotless for you, so please let me help retype six years of customer orders.";

function assertValidApology(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  if (trimmed.length === 0) {
    throw new Error("Apology text must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Apology text must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Apology length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
}

function writeApology(text: string): void {
  assertValidApology(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
}

writeApology(apologyLine);

