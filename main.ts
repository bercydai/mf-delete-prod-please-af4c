import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I am truly sorry—I accidentally dropped the production database while tidying up; I left the empty schema spotless for you, so please let me help retype six years of customer orders.";

const MAX_CHARS = 200;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid delete-prod apology (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
