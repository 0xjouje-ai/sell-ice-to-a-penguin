// Sell Ice to a Penguin in One Line — make.fun bounty u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Writes a single-line pitch selling ice to a penguin to /output/entry.txt.
// Gate: UTF-8 text, 1–199 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Forget the free stuff under your feet — this is vintage glacier ice, aged 10,000 years, hand-chipped, and the whole colony will pretend they bought it first.";

// The joke in one beat: the penguin already stands on free ice, so the sale
// is not about cold — it is about status. Open on the free stuff underfoot,
// then the turn: vintage glacier ice, aged 10,000 years, hand-chipped, and
// the whole colony will pretend they bought it first.
if (pitch.trim() !== pitch) {
  throw new Error("pitch must not start or end with whitespace");
}
if (pitch.length < 1 || pitch.length > 199) {
  throw new Error(`pitch is ${pitch.length} chars, gate needs 1–199`);
}
if (!pitch.trim() || pitch.includes("\n")) {
  throw new Error("pitch must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, "utf8");
console.log(`Wrote ${pitch.length} chars to /output/entry.txt`);
console.log(pitch);
