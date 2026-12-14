// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The honest excuse: specific, slightly too honest, with the turn at the end.
const line =
  "Sorry, I finished the easy 80% on Monday so I could feel ahead all week, then met the hard 20% at 4 p.m. today, where it had been waiting with a spreadsheet.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("entry must not be blank or padded");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must be a single line with no control characters");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

validate(line);

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");

// Read back and byte-verify what was written.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("written entry does not match the intended line");
}

console.log(line);
