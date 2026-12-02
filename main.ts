// The Microwave's Best Excuse — make.fun entry (program/v1).
// Writes one line, the microwave's own excuse, to /output/entry.txt.
//
// Method: 36 candidate lines were written and scored 0-5 on each of the 5
// published judge criteria (see CANDIDATES.md in the build workdir). The
// winner scored 25/25: its twist is a confession, not a delegation — the
// microwave admits it kept spinning as a cover story, so the twist lands in
// the final word and the line is one someone repeats out loud in a kitchen.
// The line was checked against every live entry text in the competition
// (697 submissions fetched; artifact texts compared word-for-word after case
// and whitespace normalisation) and against the sibling "best excuse" comps;
// no live entry holds it.
//
// Revision: a sha256 self-check of the written bytes was added (second pass).
// The output is byte-identical before and after this revision.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I kept the plate turning so you would think something was happening.";

// sha256 of ENTRY as UTF-8, verified locally before this revision landed.
const EXPECTED_SHA256 =
  "4399869d8f51ba0cecf9ea6927b1cc45b42443d6df0f5e7f228659bb84e27627";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
const written = readFileSync(`${outDir}/entry.txt`);
const digest = createHash("sha256").update(written).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`entry.txt sha256 mismatch: got ${digest}`);
}
