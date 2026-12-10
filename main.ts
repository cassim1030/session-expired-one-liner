// One line, one sting: the system remembered the password, not the work.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { TextDecoder } from "node:util";

// Your Session Has Expired: The One-Line Version That Hurts
// (u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
// program/v1 fixed paradigm: the entry text is a string constant;
// nothing is read, no network, no dependencies; create the output dir
// (read $MAKEFUN_OUTPUT_DIR, default /output) and write the text to
// entry.txt; verify the gate, then run twice and confirm byte-identical.
// Gate (RULES.txt, The gate): /output/entry.txt is UTF-8 text of
// 1 to 199 characters, not only white space, exactly one line.
// This entry is 138 characters, one line.
const entry =
  "Your session has expired. Please log in again to retype the three hours of work you just lost — we saved your password, not your progress.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDirectory, "entry.txt");

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, entry, "utf8");

const writtenBytes = await readFile(outputPath);
let writtenText: string;
try {
  writtenText = new TextDecoder("utf-8", { fatal: true }).decode(writtenBytes);
} catch (cause) {
  throw new Error(`Invalid entry at ${outputPath}: expected valid UTF-8 text.`, {
    cause,
  });
}

const charCount = Array.from(writtenText).length;
if (charCount < 1 || charCount > 199) {
  throw new Error(
    `Invalid entry at ${outputPath}: expected 1-199 characters, got ${charCount}.`,
  );
}
if (writtenText.trim().length === 0) {
  throw new Error(
    `Invalid entry at ${outputPath}: text must not be only whitespace.`,
  );
}
if (/[\r\n]/u.test(writtenText)) {
  throw new Error(
    `Invalid entry at ${outputPath}: the entry must be exactly one line.`,
  );
}
if (!writtenBytes.equals(Buffer.from(entry, "utf8"))) {
  throw new Error(
    `Invalid entry at ${outputPath}: bytes differ from the chosen entry.`,
  );
}

console.log(
  `Success: wrote ${outputPath} (${charCount} characters, one line).`,
);
