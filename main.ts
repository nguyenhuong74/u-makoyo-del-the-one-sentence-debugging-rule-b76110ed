// The One-Sentence Debugging Rule.
// Writes a single debugging rule to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: same bytes every run,
// no randomness, no network, no file reads.
const fs = require("node:fs");
const path = require("node:path");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

// The rule: a silent failure — a call that reports success while
// changing nothing — is the trap; asserting the side effect is the move.
const ENTRY = "When a call returns success but nothing changed, stop trusting the return code and assert the side effect it was supposed to cause.";

// Gate check from the kit: 1 to 200 characters, not only whitespace,
// exactly one sentence (a single terminating period).
function validate(text) {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  const sentences = text.split(".").filter(function (part) {
    return part.trim().length > 0;
  });
  return sentences.length === 1 && text.trim().endsWith(".");
}

if (!validate(ENTRY)) {
  throw new Error("entry failed validation: must be one sentence of 1-200 characters");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");
