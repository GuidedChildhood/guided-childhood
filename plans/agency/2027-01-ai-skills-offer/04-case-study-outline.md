# Case study outline: Justin's own system

The only proof this offer has is Justin's own working repo for Guided
Childhood. There are no client results yet, so none are claimed. Every line
below points to a file that is there today (checked 1 January 2027). No
figure is invented; where a figure is missing it says so.

Before any of this is shown to a prospect, Justin decides what of the
Guided Childhood system he is happy to show (question 5 in
05-questions-for-justin.md).

## Working title

"I taught my own business to Claude. Here is what it learned, and where it
still needs me."

## 1. The problem (Justin's words, to be written by him)

Leave for Justin. The honest version of why he started writing jobs down as
skills. No scene is invented here.

## 2. What is there now, with the file that proves each line

| Claim | Proof path | True today? |
|---|---|---|
| About 75 jobs are written down as skills | `.claude/skills/` holds 75 folders, each with a SKILL.md | Yes, 75 on 1 January 2027 |
| One context folder Claude reads before anything else | `CLAUDE.md`, `THE-STORY.md` and `plans/decisions.md` at the repo root | Yes |
| Corrections are written down so they are not repeated | `content/brand-story/voice-bible.md` section 6, the corrections log: 14 rows from "since the start" to 1 January 2027, each with the rule it teaches and what enforces it | Yes |
| A correction that can be checked by a machine becomes a check | `npm run ai-tells` (scripts/check-ai-tells.mjs) and `npm run rhythm`; the log names which rows each one enforces | Yes |
| "The same correction twice is a missing instruction" | `.claude/skills/improving-skills/SKILL.md`, plus a Friday skills check that looks for jobs done twice with no skill | Yes |
| A weekly learning loop on real numbers | `content/analytics/friday-review.md` (every Friday, read only in Metricool), `content/analytics/linkedin-learning-log.md` (newest first), `content/analytics/what-is-working.json` | Yes |
| A scheduled job that drafts and waits for his ok | `content/analytics/ig-comment-alerts.md`: twice a day (10:47 and 18:47 UK) it drafts replies to new Instagram comments, runs the voice checks, and posts only the numbered replies he says ok to | Yes |
| The cost of carrying all this is watched | `npm run context-guard` and `npm run token-audit` | Yes |

## 3. Where it went wrong, and what that taught (the honest middle)

This section is what makes the case study believable. Both are in the repo.

- **A draft passed every check and still read as machine written.** Voice
  Bible section 6, 24 to 26 November 2026: a Mumsnet post drafted by Claude
  passed the guard and the rhythm meter, and Justin called it painful to
  read. The rule that came out of it: in other people's spaces Justin
  writes and Claude only checks. Lesson for a client: the checks catch the
  mechanical faults; the owner's ear is still the last word.
- **The loop found that something had stopped working.** The LinkedIn
  learning log entry of 16 December 2026 records that the breakout posts
  had stopped, lists the ranked causes, and retires several rules on his
  profile, including Claude drafting in his name, followed by a 30 day
  experiment in his own words. Lesson for a client: a learning loop is worth
  having precisely because it tells you when a job should go back to you.

## 4. What does not exist yet (say so plainly)

- **The per skill pinned page** in the offer (each skill, what it learns
  from, corrections this week, improving or not) does not exist in our own
  system. The nearest thing is the weekly review board dashboard
  (`plans/review-board/dashboard.html`), which scores the business, not each
  skill. It should be built for our own skills first, so the case study can
  show the real thing rather than a mock up.
- **No count of hours saved.** Nothing in the repo measures it. Do not
  estimate one.
- **No client has used the offer.** The first client's results, with their
  written permission, are the next case study (writing-case-studies skill).

## 5. Shape for each place it might go (all drafts, nothing published)

- **Proposal paragraph:** three lines: what Justin built, the corrections
  log, the Instagram ok step. Link to nothing public until he agrees.
- **Web page section:** before and after in his words, the table in section
  2, the honest middle from section 3.
- **Post:** one true scene from Justin, chosen by him, never invented.

## Checks

- [ ] Every row in section 2 reopened on the day it is used (the counts
      change)
- [ ] No child, family member or parent customer named or shown
- [ ] No Guided Childhood figure presented as an agency result
- [ ] `npm run ai-tells` passed and founder-voice-review read done
