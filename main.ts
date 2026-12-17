import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Dear team, I'm so sorry — I deleted production, entirely my fault, no excuses; please let me help restore every row, then I'll hand in my DELETE key and sit in the corner.";

// Count Unicode code points, not UTF-16 units, so an em dash or an
// astral-plane character counts as the one character a reader sees.
const charCount = [...line].length;

// Reject every C0/C1 control character (including \r, \n, \t) rather than
// only newlines: entry.txt must be exactly one printable line, and a stray
// tab or escape sequence would corrupt that even without a line break.
// Also reject leading/trailing whitespace, which a grader trimming the
// file would silently change.
const hasControlChar = /[\u0000-\u001f\u007f-\u009f]/.test(line);
if (charCount < 1 || charCount > 200 || hasControlChar || line !== line.trim()) {
  throw new Error(
    `Entry must be a single printable line of 1-200 characters ` +
      `with no leading/trailing whitespace (got ${charCount} characters` +
      `${hasControlChar ? ", containing control characters" : ""}).`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
