// The Funniest 2030 Prediction in One Line — make.fun entry
// A believable 2030 headline needs one familiar ritual and one small
// humiliation technology adds to it. The robot barista remembering the
// order is the plausible part; remembering how you take bad news is the
// sting, and oat milk with no eye contact keeps it gentle and specific.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "2030: the robot barista remembers your order, your birthday, and exactly how you take bad news — oat milk, no eye contact.";

// Revision note: dropped a self-driving-bus draft because the barista
// version lands in one read and the last three words do the punchline.

// Gate: UTF-8 text of 1 to 160 characters, one line.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-160 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
