# LINKEDIN RECOVERY: Content Engine Changes

16 December 2026. What changed in the engine, why, and what was deliberately
kept. Every change below is in the repository on PR 2048. Nothing touches
Metricool, and no existing booking was moved, edited, deleted or duplicated.

## A. Kept exactly as it was

These caught real errors and are not part of the problem.

- Every figure checked at its primary source; the citation verifier for
  anything new; "who disputes this number"; absolute numbers with any relative
  risk.
- The privacy levels (GREEN, AMBER, RED) and never inventing an anecdote,
  conversation, feeling or quotation.
- The proof path check for any claim about what Guided Childhood does.
- The Drive post review, the two title markers **CLAUDE REVIEWED** and **NOT
  POSTED YET**, ChatGPT's four holds, and "only finished pieces carrying both
  markers enter the publishing workflow".
- No link in the body, no keyword bait, no dashes, no GDC numbers on images.
- Claude never posts, schedules or touches Metricool beyond reading analytics.
- The company page, Instagram, Facebook and TikTok keep their current process.

## B. Changed, for Justin's personal LinkedIn profile

| Change | Where | Why (report) |
|---|---|---|
| **Claude no longer drafts in his name.** A profile post starts from his raw words, saved verbatim first; a light edit from a fixed list; `npm run own-words -- --profile` at 85 percent or more; first and last sentence his; his read aloud is the approval | `autonomous-loop.md` (new section), `linkedin-week` step 4, `friday-review.md` sections 4 and 5, `13-next-15-posts.md` | His draft reached 1,241; 25 engine posts since 16 Nov none over 1,000 (01, 04, 08) |
| **Claude never gives CLAUDE REVIEWED to a profile post Claude drafted** | `autonomous-loop.md` | The title is the last gate; it now also guards the author |
| **No raw words, no post.** An empty slot is reported, never filled with an engine draft | `autonomous-loop.md`, `config` `recoveryExperiment.noRawWordsNoPost` | Filling slots is how the one shape kept running (04, 08) |
| **Required opening retired.** Openings rotate by kind; no two posts running open the same way | `config` `linkedin.opening` | A number in line one: 214 with, 258 without, 103 posts (01) |
| **Mandatory honest pivot retired** on his posts: at most one limit line in the post, the rest in the first comment | `viral-post` header note, `friday-review.md` section 5 | Limits and hedging grew to about 18 percent of words (04) |
| **Closing question no longer required**; questions end no more than one post in three | `drive-post-review.md` section 5, `linkedin-week` | 22 of 25 recent posts ended on one, no measured benefit (01) |
| **Length band not applied** to his own words posts | `friday-review.md` section 5, `linkedin-week` | No length effect across 103 posts (01) |
| **Paper carousel and PDF document paused** as the default on his profile | `config` `visual.evidenceCarousel.performance.default` | 14 documents and multi image posts, none over 500; the default rested on one post (06, 08) |
| **The recovery experiment** block: window, slots, 08:00, RECOVERY marker, formats, MER definition, targets with floor and stretch, read dates | `config` `linkedin.recoveryExperiment` | `12-30-day-experiment.md` |
| **`own-words --profile`** at 85 percent (forums stay at 90) | `scripts/own-words.mjs` | A research post may swap his approximate figure for the cleared one |
| **Raw words store** | `content/voice-samples/raw/` | The repo holds none of his raw words today; the voice meter was tuned to mixed authorship (04) |

## C. Performance feedback, folded into the existing Friday routine

No new routine and no competing workflow. The Friday LinkedIn review
(`content/analytics/friday-review.md`, scheduled Fridays 11:13) gains section
**1b2**:

- each post read once at seven days old;
- the meaningful engagement rate defined (comments of ten words or more by
  anyone outside the business plus reposts, over impressions, pooled);
- three columns every week: the test posts, comparison arm A, comparison arm B;
- a process line (raw words on file, own words share, presence in the first
  hour, zero engine fills);
- the shape ledger in `linkedin-post-tags.json` (opening kind, limit, product,
  ending, length, format, author);
- day 14 process only; day 30 applies the fixed decision table and writes the
  verdict at the top of `linkedin-learning-log.md`.

The learning log carries the investigation's verdict as its newest entry.

## D. Proposed, not made (needs Justin or a later change)

| Proposal | Why not now |
|---|---|
| Move the schools compliance series (090 to 097) to the company page | Booked in Metricool on his word; moving bookings is his decision |
| Remove the link previews from the six booked posts | Same; flagged to ChatGPT in the CLAUDE REPLY |
| Drop the 120 word minimum in `scripts/radar/qa.mjs` for all packs | It governs ChatGPT's research packs, which no longer write his profile; change after the day 30 verdict so the test is not confounded |
| Rebuild the rhythm meter baseline from his raw words | Needs about eight raw word files first (end of January) |
| Freeze the ai-tells phrase list as a style target, keep it for artefacts | Applied in practice for his posts now; the list itself still serves the site and emails |
| Tag the profile button; analytics on the schools site; one channel field on leads | Profile button is his; the site analytics is a separate code change (07) |
| Change the headline to include "Built with AI" | Confounds the test; his call afterwards |

## E. One thing the engine must stop doing everywhere

**Signing its own work as human.** "Read aloud: PASS" written by the model
that wrote the post, and sentence lengths adjusted until a meter matched a
number, are removed from every verdict for his profile. The read aloud is his,
recorded.
