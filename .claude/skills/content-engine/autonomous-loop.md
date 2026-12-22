# The autonomous content loop

**Justin, 14 December 2026: "Justin is no longer the messenger between Claude and
ChatGPT. Google Drive is the shared communication and control centre."** This is
permanent. It is how the engine runs every day, not a one off.

The objective: evidence turned into trusted content, profile visits, parent sign
ups, school enquiries and paying customers, improving every week without Justin
carrying anything between the two systems.

Settings: `config/content-engine.json` under `autonomousLoop` and
`scheduling.standingRoutine`. ChatGPT's side: `content/analytics/chatgpt-engine-rules.md`
section 5, also in Drive.

## Who does what

| | Claude | ChatGPT |
|---|---|---|
| Owns | research, writing, evidence verification, founder voice, graphics, animation, finished production | independent checks, Metricool upload, scheduling with automatic publishing on |
| Writes to Drive | finished pieces, corrected finals | METRICOOL LOG (daily), FRIDAY FEEDBACK (Fridays) |
| Reads from Drive | METRICOOL LOG, FRIDAY FEEDBACK | documents titled CLAUDE REVIEWED and NOT POSTED YET |
| Metricool | read only analytics, never anything else | everything else |

Claude still never posts, schedules or sends to any platform, and never touches
Metricool beyond reading analytics.

## What a finished piece in Drive must carry

One Drive document per piece per platform, so ChatGPT can book it without asking
anybody anything. The title carries both markers:

`<number or short name> NOT POSTED YET <short title>, CLAUDE REVIEWED <date>`

The body carries, under plain headings:

1. **Platform and account** (Justin's LinkedIn, the family Instagram, and so on).
2. **Exact copy**, final, as it will be pasted.
3. **First comment**, or the words "No first comment".
4. **Original sources**, each a link to the primary page, with the exact wording
   of every figure and quote so ChatGPT can check them independently.
5. **Finished media**, each a Drive link to the real file (slides, PDF, Reel,
   film), or the words "Text only".
6. **Scheduling restrictions**: earliest date, order in a series, pieces it must
   not share a week with, anything time sensitive.

Short form pieces (Instagram, TikTok, Facebook Reels, YouTube Shorts, Pinterest)
also carry, from 17 December 2026: the **experiment arm** (or "not an arm"), the
**shape tag** (category, opening type, face, voice, look, length band), the
**first frame text**, the **`/v/<code>`** for the piece, and **AI voice yes or
no**. During the main test (5 January to 3 February 2027) the daily loop makes
only pieces that fill a named arm in
`plans/short-form-recovery/17-30-day-experiment.md`; it never fills a free short
form day with an engine piece. Every short form script follows
`content/short-form/hook-register.json`: the one concrete thing on screen and
spoken from frame one, the stage check line over the last live frame, a still
tail of two seconds or less.

A piece only earns the title after the checks it always needed: every figure at
its primary source (the citation verifier for anything new), the Drive post
review (`drive-post-review.md`), the founder voice review, `npm run ai-tells`,
the carousel or motion gate for any visual, and a proof path in the product for
every claim about what Guided Childhood does. Because Justin no longer reads
each piece first, the title is the last gate. Never put it on a piece to keep
the calendar full.

When a piece is corrected after ChatGPT held it, save the corrected version as a
new document with the same markers and retitle the old one `OLD do not use`.

## Justin's personal LinkedIn profile: his words, not the engine's

LinkedIn recovery, 16 December 2026 (`plans/linkedin-recovery/`). The posts that
stopped travelling were engine drafts in one shape; the post he drafted himself
reached 1,241. So for his personal profile:

- **Claude never gives CLAUDE REVIEWED to a LinkedIn post for his profile that
  Claude drafted.** The one exception is a draft Justin approves by name or by batch in
  his own words (17 December 2026: "yes approve all 11", GDC 112 to 126). The second is the weekly news sweep's
  standing approval (21 December 2026, Justin chose "Research posts auto, stories wait"): a research or
  practical post with no founder scene and nothing about his family, nothing AMBER, every claim CONFIRMED or
  CORRECTED by the citation verifier, passing ai-tells, no dashes and queue-repeats, and finished, may be
  marked CLAUDE REVIEWED and NOT POSTED YET by the sweep without a fresh yes. Founder story posts, AMBER
  items, the newsletter and unfinished family posts still wait for his yes. The test window slots below
  stay his own words. Otherwise a post for his profile earns the title only when it starts
  from his raw words (saved verbatim in `content/voice-samples/raw/`), passes
  `npm run own-words -- --profile` at 85 percent or more with the first and last sentence
  his, and he has read it aloud and said go.
- **The test window, 6 January to 4 February 2027:** those posts also carry
  RECOVERY in the Drive title and go out at 08:00 on their named slot
  (`config/content-engine.json` `linkedin.recoveryExperiment.slots`).
- **No raw words, no post.** A slot without them two days ahead is reported in
  the CLAUDE REPLY as empty, with the reserve offered to Justin. It is never
  filled with an engine draft.
- What does not change: every figure at its primary source, the citation
  verifier, the privacy levels, the proof path check, the Drive review, both
  title markers, ChatGPT's holds. The company page, Instagram, Facebook and
  TikTok keep the process above.

## Every day, before any new content

1. **Read METRICOOL LOG in Drive, newest day first.** If it is missing or has no
   entry for yesterday, say so in the run report and carry on.
2. **Resolve every hold.** A wrong number, a misquote, a product claim or a
   missing media file is fixed at the source, checked again, and saved as a
   corrected final for the next 14:30 check. If the log is right and the piece
   cannot be fixed, withdraw it and say why in the reply note.
3. **Review anything ChatGPT listed without the CLAUDE REVIEWED title.** Run the
   Drive post review on it and either give it the title or mark it HOLD with the
   reason.
4. **Write a short reply in Drive** titled `CLAUDE REPLY <date>` in the same
   folder as the log: what was fixed, what was withdrawn, what is new. ChatGPT
   reads it at 14:30. Nothing goes through Justin.
5a. **Check the batch for repeats across the queue** (Justin, 17 December
   2026). Before titling the day's pieces, run `npm run queue-repeats --` on
   the new pieces together with the last week's posts on the same platform
   (the pack files, or a text export of the Metricool planner). It reports what
   repeats across posts rather than inside one: the same closer, a five word
   phrase in three or more posts, the same opening kind twice running, stacked
   clipped openers, tidy threes, colon reveals, announced honesty, too many
   question endings, each with a swap to try. Make the swaps, in the platform's
   voice, before the CLAUDE REVIEWED title. It never bans a phrase; the founder
   voice review decides.
5. **Count the reserve.** At least 14 days of finished pieces ahead of
   publication on each platform wherever possible (Instagram, TikTok and
   Facebook daily, LinkedIn every other day). If it is short, produce pieces to
   close the gap, oldest unpublished backlog first, then new work from the radar.
   Quality before count: a thin day is better than a weak piece.
6. **The backlog gets the same process.** Every unpublished piece already in
   Drive or the repo is reviewed, corrected and retitled, or marked HOLD or OLD,
   until nothing unpublished sits in Drive without a verdict.

## Every Monday: the AI gaps lead the week (15 December 2026)

Justin: connect the AI visibility check to this loop, list the videos he should
make with scripts for YouTube, and turn the answers into pages, because AI
assistants quote web pages far more than social posts.

1. **Read the newest AI check.** `content/seo/ai-visibility/<date>-engines.md`
   (the real engines, monthly, `npm run ai-visibility`) and the weekly scout log
   beside it. If neither is newer than five weeks, say so and use the scout log.
2. **Pick three gap questions.** Questions where no engine names or cites us,
   ranked by: a recommend question first (it decides sign ups), then a question
   we already have a page for (fastest to win), then the sites cited instead
   that we could plausibly outrank or be mentioned by.
3. **For each, one page.** AI answers lean on a page that answers the exact
   question plainly, early and in full. So each gap gets a page, as a draft pull
   request (Justin merges; never pushed live without him):
   - If a guide already answers it, strengthen that guide in place to a full
     answer (the PR 1999 shape: the answer first, one script shown in full, the
     stage check at the end).
   - If none does, draft a new guide in the same shape. While the new page
     freeze stands (to 7 January 2027, `plans/2026-12-14-search-small-fixes-plan.md`), new guides are drafted and
     held, not merged.
   - Every claim with a proof path and every figure at its primary source, as
     for any post.
4. **For each, posts.** The usual pieces for the reserve (step 5 of the daily
   list), each pointing to that page, so the answer appears in several places.
5. **For each, a video to make.** One Drive document a week titled
   `VIDEOS TO MAKE <week>`: up to three videos, each with the question it
   answers, a 30 to 60 second script in Justin's voice for Shorts and Reels, a
   3 to 5 minute outline for YouTube, the title and description (the question
   in the title, the guide link and stage check link in the description), and a
   thumbnail brief from real brand assets only. He records when he chooses;
   when he does, `make-my-week` takes it from there. Never a synthetic person.
6. **Tell Justin once.** One line in the Monday run report: the three
   questions, the page PRs to merge, and that the video list is in Drive.
7. **Next month's check says whether it worked.** A question that moves to
   named or cited keeps its page as the model; one that does not move after two
   checks gets a different angle, and the reason is logged in
   `content/analytics/linkedin-learning-log.md`.

## Every Friday

Read ChatGPT's FRIDAY FEEDBACK and run `content/analytics/friday-review.md`.
Apply the results to the following week's pieces, and keep the running record in
`content/analytics/linkedin-learning-log.md` of what worked: hooks, subjects,
formats, animations, calls to action, and actual conversions (profile visits,
stage checks begun, parent sign ups, school enquiries, paying customers, from
PostHog and Supabase, read only). A format that wins becomes the default; one
that fails twice is dropped, with the reason.

## When Justin is involved, and only then

- A strategic decision (a new series, a position, a change of audience or price).
- A factual issue that cannot be resolved from primary sources.
- Paid expenditure of any kind, including paid generation.
- A genuine publishing failure ChatGPT could not recover.
- A newsletter, which he publishes by hand.

Also still his alone: his own true stories (never invented, flagged before a
child's story is used), words written for other people's spaces, and merging
pull requests. Everything else is settled between the two systems in Drive.
