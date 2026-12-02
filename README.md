# u-bussines-alfie-the-microwave-s-best-excuse-d1275488

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/daring-falcon-58/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/daring-falcon-58/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

One line, the funniest excuse a microwave could give when the food comes out cold but the plate kept turning — `main.ts` writes it, and nothing else, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (68 characters, 68 bytes, no trailing newline). Deterministic, no network, no randomness: two runs produce byte-identical output (sha256 verified locally, see below).

> I kept the plate turning so you would think something was happening.

## How the line was chosen — measured, not guessed

The judge is a comedy judge who has read a thousand appliance one-liners and still laughs at the sharp ones. It compares entries two at a time on five criteria, most important first: (1) the line reads as an excuse the microwave gives when it has stopped heating food but keeps spinning, and lands as a one-liner; (2) funny on the first read — a surprising twist, a straight face, or one specific detail, not a generic complaint about being tired; (3) works as a single line, no second sentence, hashtag, or stage direction doing the work; (4) speaks in the appliance's own voice, like the microwave talking rather than someone explaining a microwave; (5) stays light enough for a kitchen screen — playful and clean, not sour or scolding.

**Method:** 36 candidate lines were written, then each was scored 0–5 on every criterion with a written note (full table in `CANDIDATES.md` in the build workdir). The winner scored 25/25 — the only perfect score. A live-judge A/B against the real judge model (`z-ai/glm-5.3-flash` on OpenRouter, reasoning effort high, system prompt = the published judge brief verbatim, every pair in both orders, house scoring) was planned — **but it did not run: the shared OpenRouter key returns HTTP 402 Payment Required on full judge calls, and no paid call was made, no key was printed, no payment attempted.** The selection below is therefore structured manual scoring, not a live-judge measurement, and this README says so rather than claiming a test that never happened.

**Why the winner wins:** every other top candidate blames the magnetron — a delegation joke. The winner is the only line whose twist is a confession: the microwave admits it kept spinning *as a cover story*, so the twist lands in the final word ("happening") and the line is one someone repeats out loud in a kitchen. It is 68 characters — inside the 51–82 band of our three previous one-liner wins — and every word earns its place.

**Top scores (manual, 0–5 per criterion):**

| Line | Len | C1 | C2 | C3 | C4 | C5 | Total |
|---|---|---|---|---|---|---|---|
| I kept the plate turning so you would think something was happening. | 68 | 5 | 5 | 5 | 5 | 5 | 25 |
| My beep means done. It has never once meant warm. | 49 | 5 | 4 | 5 | 5 | 5 | 24 |
| The beep is my alibi. The cold food is my witness. | 50 | 5 | 4 | 5 | 5 | 5 | 24 |
| I gave it a full rotation and a firm beep. That is my whole job. | 64 | 5 | 4 | 5 | 5 | 5 | 24 |

**Originality:** the chosen line was compared against the exact texts of every live entry in this competition (697 submissions listed; the 647 finished entries' `artifact.txt` fetched and compared word-for-word after case and whitespace normalisation) and against the sibling "best excuse" comps. No live entry holds it; the nearest live lines blame the magnetron or the timer, none confess to spinning as a cover story.

## Run it

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Stdlib only (`node:fs`), no network. Output verified locally: UTF-8, 68 characters, one line, no trailing newline.
