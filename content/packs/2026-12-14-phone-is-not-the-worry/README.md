# The Phone Is Not The Worry

> **State on 15 December 2026.** Corrected and in Drive under CLAUDE REVIEWED: files 01, 02, 04, 05 and carousels B, C, D. **On hold, do not use:** 03 (newsletter), 06 (quote cards), 07, clip-sheet.md, carousel A and chatgpt-handoff-prompt.md. They still carry lines the 15 December verification removed (research/2026-12-14-phone-is-not-the-worry/05-verification-15-dec.md).


A review of Jonathan Haidt's TRIGGERnometry interview (12 December 2026) built
into a six post series across every platform. Sequel to
`content/packs/2026-08-13-louder-than-the-evidence/`. Plan:
`plans/2026-12-14-haidt-series-plan.md`.

**Status: everything here is a DRAFT. Nothing is approved, scheduled or posted.
Justin approves in his own words, and Justin posts.**

## The argument in one line

The loudest argument about children and phones skipped the evidence, and while
we argued about the feed the quieter dangers grew. So we prepare children,
stage by stage, with an adult they'd tell.

## The posture (do not break)

- Concede what is true first (Project Mercury, the Meta notes, delay, bedrooms).
- Criticise claims, never the man. Nothing about why he says it.
- Ban neutral: "a deadline is not a plan". Never "the ban failed".
- Every number in the wording of `research/2026-12-14-phone-is-not-the-worry/03-verification.md`.
- No dashes. No GDC numbers on a graphic. No promise about a child.

## The arc

| # | Stage | Post | Tease into the next | Visual |
|---|---|---|---|---|
| 1 | START | The interview, and the questions nobody asked | "the numbers that grew while we argued" | text leads; carousel A as a document another day |
| 2 | START to MIDDLE | Sextortion: what grew | "the numbers that were here before the feed" | carousel B |
| 3 | MIDDLE | Poverty, waiting lists, absence, youth services | "the one thing Haidt and I agree on" | text; quote cards 3 and 6 |
| 4 | MIDDLE | AI: he's right, and where we part | "what the experts say instead" | carousel C |
| 5 | MIDDLE to END | The voices: Molly Rose Foundation, National Academies, Odgers | "what preparation looks like on a Monday" | quote cards 1, 2, 4, 5, 9 |
| 6 | END | Prepare, not prohibit: parent, teacher, child | the stage check | carousel D |
| + | After | The newsletter edition, the whole case in one read | | paper cover |

## Files

| File | What |
|---|---|
| `01-linkedin-hero-trigonometry-review.md` | Post 1, first comment, three hooks |
| `02-linkedin-series.md` | Posts 2 to 6 with first comments |
| `03-linkedin-newsletter.md` | The long form edition |
| `04-instagram-facebook.md` | Family account, three pieces, family voice |
| `05-tiktok-youtube-shorts.md` | Four paper shorts and three clip shorts |
| `06-quote-cards.md` | Nine verified quote cards |
| `07-what-to-do-parents-teachers-children.md` | The one page close |
| `clip-sheet.md` | Real clips under fair dealing: rules, cue lines, dispute wording |
| `carousels/*/carousel.json` | Four crinkled paper specs, gate PASS, still `draft: true` |
| `chatgpt-handoff-prompt.md` | The prompt to give ChatGPT |

## Why the crinkled paper

`content/analytics/visual-performance-2026-12-14.md`: the paper carousel as a
Reel did 1,237 views against a median Reel of about 137. So every evidence
piece here is paper, Instagram gets the portrait motion Reel first, and
LinkedIn keeps the text post as the lead.

## Checks run, 14 December 2026

- Numbers: citation verifier, 12 confirmed, 2 corrected, 0 demoted (file 03).
- `npm run ai-tells`: PASS on all eight files.
- `npm run rhythm`: soft notes only (sentence spread 61 to 95% against his 79%).
- Carousel gate: PASS on all four specs.
- Not done: the Drive post review (drive-post-review.md) by a second pass,
  and Justin's own read. READY means nobody has checked it yet.

## Before anything is posted (Justin or ChatGPT)

1. Hear every quoted interview line in the video and write the timestamps into `clip-sheet.md`.
2. Open the source page for quote cards 2, 3 and 8 and match the words.
3. Check the bracketed features in file 07 are live under those names.
4. Justin approves the words. Then set `draft: false` on a carousel and render it:
   `node tools/motion-engine/scripts/carousel.mjs <spec> --motion --portrait`
5. Give each post its GDC number in the register at approval, not before.
