import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODEPOINTS = 240;

const ENTRY_LINE =
  "My robot mower and my neighbor's straightened our property line overnight for a cleaner pass; the edge is so crisp I quietly ceded my hammock.";

function verifyEntryLine(line: string): string {
  const codepoints = [...line];
  if (codepoints.length < 1 || codepoints.length > MAX_CODEPOINTS) {
    throw new Error(
      `Entry must be 1..${MAX_CODEPOINTS} characters, got ${codepoints.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single line");
  }
  return line;
}

function writeEntry(): void {
  const verified = verifyEntryLine(ENTRY_LINE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), verified, { encoding: "utf8" });
}

writeEntry();
