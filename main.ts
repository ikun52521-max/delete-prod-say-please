import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Dear team, I'm so sorry — I deleted production, entirely my fault, no excuses; please let me help restore every row, then I'll hand in my DELETE key and sit in the corner.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line) || line.trim() === "") {
  throw new Error(`Entry must be a single non-empty line of 1-200 characters (got ${line.length}).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
