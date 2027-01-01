---
name: founder-voice-review
description: The last read before any outward facing words leave us, in Justin's voice or the family account's. Use whenever a post, first comment, newsletter, email, comment reply, school communication, website copy, video script, lesson narration or text on a visual is written, edited or reviewed, by Claude, by ChatGPT or by Justin himself, and whenever Justin corrects a line (the correction goes in the Voice Bible). Runs the machine guard, the ear checks, the rhythm meter against his own writing, the true scenes and privacy rules, and the read aloud test, then stores a VOICE REVIEW verdict. It never decides whether a claim is true (the evidence skills do that) and it never claims a text is or is not machine written.
---

# Founder voice review

Justin, 24 November 2026: a permanent founder voice skill that runs whenever
outward facing writing is created, edited or reviewed. "Read every finished
piece aloud mentally. Ask whether I would genuinely say it."

This is one skill on top of what already exists, not a second set of rules.
Each part below points at the file that owns it:

| Part | Owner | What it gives |
|---|---|---|
| The hard list | `scripts/check-ai-tells.mjs` (`npm run ai-tells -- <file>`) | dashes, stock phrases, correction shapes, signposting, stiff openers. **The one banned list.** Skills point here, they do not keep copies |
| The ear | `.claude/skills/content-engine/ai-tells.md` plus section 3 below | what a guard cannot judge |
| The meter | `scripts/rhythm.mjs` (`npm run rhythm -- <file>`) | sentence length, spread, triads, openers, against his own prose. Prints, never fails |
| Who he is | `content/brand-story/founder-context.md` | true scenes and GREEN, AMBER, RED |
| How he sounds | `content/brand-story/voice-bible.md` | his positions, his moves, his words, every correction he has made |
| The settings | `config/content-engine.json` (`voice`, `philosophy`, `audiences`, `linkedin`) | British English, dashes never, cadence and length |
| A Drive post | `.claude/skills/content-engine/drive-post-review.md` | the ten point review of a post waiting in Drive; this skill is its step 9 and the read aloud |

## The ten checks before anything is called done

Justin, 26 November 2026, the authentic founder writing standard. Every post,
caption, newsletter, email, first comment, script and line of visual text
passes all ten, on every platform. The editorial watchlist
(`content/brand-story/editorial-watchlist.md`) is the reader's eye for them.

1. **The original argument.** Write it in one sentence before reading the
   draft. If it is "a study came out", there is no post yet.
2. **Every figure and citation verified** against the source read in this run
   (the evidence skills own this; nothing uncleared goes in).
3. **Generic expressions and spare sentences out.** `npm run ai-tells`, then
   cut any sentence nobody would miss.
4. **Repeated structures found.** Sentence and paragraph shapes inside the
   piece (`npm run rhythm`) and across posts.
5. **Openings and endings compared with the last ten posts.**
   `node scripts/radar/openings.mjs <draft>` lists any opening or ending that
   matches, and every house tic the draft repeats. A repost ask and a closing
   question are optional now, and never on two posts running.
6. **Invented reflections, feelings and experiences out.** "The number that
   stayed with me", "the part I keep coming back to", "I am not sure which
   group I would have been in": if Justin did not say it, it goes.
7. **Generic observation replaced by specific analysis.** Every paragraph
   carries a number, a named body, or a thing a parent or teacher actually does.
8. **Natural British English in ordinary paragraphs.** Not a run of one line
   paragraphs, not headed sections in a post.
9. **Challenged as a sceptical parent, teacher and researcher.** Write the
   strongest objection each would make; the piece answers it or concedes it.
10. **Useful beyond the news.** Something a reader can think, ask or do that
    the headline did not give them.

Never: deliberate spelling mistakes to look human, a manufactured anecdote,
a fake statistic, quotation or experience, or a promise to get past an AI
detector. For replies: answer the person's actual point, with no automated
praise, repetition or generic agreement.

Record the ten in the VOICE REVIEW verdict (below) as `Ten checks: 1 to 10
PASS` or the numbers that failed and why.

## Other people's spaces: Justin writes, Claude checks

Justin, 26 November 2026, after the Mumsnet thread ("yes"): Mumsnet, Reddit,
Netmums, Facebook groups, school and class WhatsApps, any forum, any reply to a
parent. **Claude never drafts these from nothing.** The Mumsnet post of
24 November passed the guard and sat near his rhythm, and still read as a
machine, because it was never his. The plan is
`plans/2026-11-26-community-voice-plan.md`.

- Justin writes it, typed or as a voice note, however rough. Claude may give
  the four things to cover as bare prompts (who he is, what happened in his
  house, what it is, what he wants from them), never sentences.
- Claude then does four jobs only: facts and claims against the product, the
  board's rules, anything AMBER or RED in `founder-context.md`, and at most
  three suggested fixes he can refuse. Spelling slips are fixed; his phrasing,
  rhythm and mess stay.
- `npm run ai-tells -- --community <file>` must pass, and
  `npm run own-words -- <his draft> <final>` must show at least 90 percent of
  the posted words are his. Below that it goes back to him.
- Before the first post in a new space: read ten recent threads there, read
  its rules, give a domain to type rather than a link, and walk the page the
  post sends people to, on a phone, the same day.
- If anyone replies that it sounds like AI: stop, Justin answers in his own
  words, and the line they quoted goes in the Voice Bible corrections that day.

## When it runs

Every piece of outward writing, whoever wrote it, before it is called ready:
LinkedIn posts and first comments, Instagram and Facebook captions, the weekly
newsletter (both editions, title, subtitle, preview text, promos), emails to
parents, schools or partners, comment replies, school communications, website
and app copy, talking head and explainer scripts, lesson narration, and every
word on a card, carousel, cover or motion frame.

It runs **after** the claims are settled. A sentence that is false does not get
a voice pass, it gets cut. The evidence skills (`evidence-reveal`,
`kids-research`, the radar review) own truth; this skill owns how the true
thing is said.

## The order

1. **Which voice.** Justin in his own name (LinkedIn, Substack, emails he
   signs, talking head) or the family account (`config/content-engine.json`
   `voice.familyAccount`), or the schools register (a head or a DSL reading at
   work: plainer, no family scenes unless GREEN and relevant). Lesson narration
   for children belongs to the characters in `digi-squad/README.md`; for that,
   run only steps 2 and 7 here and leave the character voice to the squad.
2. **The machine guard.** Save the copy to a file and run
   `npm run ai-tells -- <file>`. Every FAIL is fixed, none is argued with.
3. **The ear.** Read for the soft tells below. One is rhythm, a cluster is a
   machine. Fix the cluster, not the single word.
4. **The meter.** `npm run rhythm -- <file>`. Compare rates to his, never raw
   counts. His baseline (9 November): mean sentence 12.8 words, spread 79
   percent, rule of three in 1.6 percent of sentences. Our drafts run long and
   even; that is the usual fix.
5. **The Bible.** Does it hold his positions (section 2 of the Bible), make his
   moves (section 3), use his words and spellings (section 4), and avoid every
   correction in the log (section 6)? A line that repeats a corrected mistake is
   a fail even if it passes everything else.
6. **Scenes and privacy.** Any personal or family detail must be in
   `founder-context.md` or `founding-story.md`, used once and small, never
   embellished. AMBER is flagged to Justin; RED never goes out without his
   explicit yes for that use. **Never invent an anecdote, an experience, a
   quotation, a family story or dialogue.** If a piece needs a scene that does
   not exist, it goes without one.
7. **The genre.** Where will this be read, and does it look like what is
   already there? A forum is short, no lists, no headings, no bold, no link
   with a code on it, one real moment, the ask in the first two lines. The
   forum tells (`scripts/forum-tells.mjs`) print in `npm run rhythm` for every
   piece and fail under `--community`.
8. **Read it aloud.** In your head, at speaking pace, as Justin at the school
   gate (or Natalia, for the family account). Anything you stumble on, anything
   he would not say to another parent, anything that sounds assembled rather
   than said, goes.
9. **Store the verdict** (below).

## 3. The ear, in one place

From `ai-tells.md` and from the three editorial sources read on 24 November
(Wikipedia's Signs of AI writing, CC BY-SA, summarised not copied; softaworks'
writing clearly and concisely, MIT; the ai-writing-markers dataset, CC0 and MIT.
Read as text only. Nothing from them is installed or run).

**Structure**
- The rule of three, stacked. One triple a piece; four is a machine.
- Negative parallelism beyond the guard: "not X, but Y", "Y rather than X", a
  strawman put up to be knocked down. A real claim denied in its own sentence
  is fine and is one of his moves.
- Too many one line paragraphs. Some is LinkedIn; every line alone is a tell.
- An opening rhetorical question. He opens on the named study and its finding.
- A forced closing question. The closing question asks what the reader would
  measure, count or do (`config` `linkedin.closingQuestion`), and only one.
- A summary closer that restates the opening in the same shape.
- Even sentences and even paragraphs. Real writing is lumpy.
- Synonym cycling: calling the same study three names to avoid repeating one.
- A tacked on clause claiming significance (the "highlighting the need" kind).

**Tone**
- Puffery: legacy, importance, landmark, where a plain fact would do.
- Generic over specific. Safe, positive filler where his version has a number,
  a named body or a thing a parent does at teatime. This is the one that
  matters most for him.
- Vague attribution: "experts say", "research shows", "studies suggest" with
  one source or none. Name it or cut it.
- Hedging in both directions in one sentence. Put the concession in its own
  sentence: that is the honest pivot.
- Telling the reader what to think ("it is crucial to remember").
- Adverb pile up: genuinely, honestly, truly, incredibly, absolutely.

**Words, weak alone, a rewrite when two meet in a paragraph** (re date each
year; the sources say the lists move): crucial, vital, pivotal, robust,
intricate, meticulous, vibrant, nuanced, multifaceted, landscape, realm,
myriad, plethora, holistic, transformative, empower, elevate, harness, utilise,
streamline, foster, bolster, showcase, enhance, garner, interplay, align with,
prioritise, quietly, universally, valuable, ultimately, notably, importantly.

**Formatting**
- Bold scattered through running text; a bold label and colon on every bullet.
- Title Case Headings. Sentence case.
- Emoji as bullets or headings.
- Pasted chat leftovers (the guard catches the common ones).

## What this is not

- **Not a detector.** All three sources say these are weak signals, not proof,
  and that detectors misfire, worst on careful plain prose. Never say a text
  is or is not machine written. Never promise a piece will pass a detector.
- **Not a disguise.** The posts are Justin's: his thesis, his decisions, his
  name. Making them sound like him is accuracy. The test for every edit: does
  it make the writing more like a person talking, or only harder to place?
  Only the first kind is made.
- **Not a flattener.** Fixing surface markers alone makes text harder to spot
  without making it better. If the fix is a synonym swap, the sentence still
  has the problem. Rewrite the thought.
- **Not a copy of his typos.** His messages are fast and often misspelt. The
  voice is the thinking and the rhythm, not the slips.

## The verdict

Stored with the piece, in the pack or the review file, as:

```
VOICE REVIEW, <date>, <who reviewed>
Voice: Justin | family | schools
Guard: PASS (npm run ai-tells)
Meter: mean <n> words, spread <n> percent, triads <n> percent (his 12.8, 79, 1.6)
Changed: <each line changed, old then new, or "nothing">
Scenes: none | <scene, privacy level, flagged to Justin if AMBER>
Ten checks: 1 to 10 PASS | <numbers that failed, and why>
Read aloud: PASS | <what still sounds assembled>
Verdict: PASS | CHANGES MADE | BACK TO WRITER (<why>)
```

A piece is editorially cleared only with this stored beside the automatic
checks and the Claude review (`config/content-engine.json` `approval`). A
material edit after the verdict resets it.

## When Justin corrects a line

Every time he rewrites, rejects or comments on wording, add a row to section 6
of `content/brand-story/voice-bible.md` the same day: the date, his words
quoted exactly where he gave them, the line before and after, and the rule it
teaches. If the rule is mechanical, add it to `scripts/check-ai-tells.mjs` as
well, so it is caught by code from then on. Never put private detail from his
correction into the Bible: the public safe version only.

Before a session ends, sweep the whole session for any that were missed:
`closing-sessions`, "His corrections: never ask twice". Before drafting a
comment reply, read what that person said before
(`content-engine/linkedin-engagement.md`, "Before drafting a reply").

## For ChatGPT

ChatGPT cannot read this repository. START HERE carries the short form of this
review (the voice section), and a pack ChatGPT writes is reviewed here at the
afternoon run before it is cleared.
