// The Printer Apology — a make.fun one-liner entry.
// The program writes one short apology line, in the printer's own voice,
// to /output/entry.txt. The line is 1-120 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry about the 'toner low' warning. It's been low since 2019 and frankly, so have I.";

// The gate only accepts 1-120 characters of non-whitespace text, so refuse
// to write anything outside that range instead of shipping a dead entry.
if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
