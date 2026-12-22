# The Friday LinkedIn review

Justin, 10 December 2026: every Friday, before the next week's content is
prepared, a full LinkedIn performance review from the connected Metricool
account for Justin Phillips (brand 8056608). The content engine must get
better each week by learning from real audience behaviour.

Runs every Friday at 11:13 UK (scheduled task "Friday LinkedIn review"), after ChatGPT's Friday check. The goal (Justin, 10 December): every approved post goes live, and the engine improves each week. Output:
a dated file `content/analytics/friday-review-YYYY-MM-DD.md`, a new entry at the
top of `content/analytics/linkedin-learning-log.md`, the week's four posts as
drafts for Justin, and a short three part report to him.

Since 14 December 2026 the week's posts do not wait for Justin. Each finished piece is saved to Drive with CLAUDE REVIEWED and NOT POSTED YET in its title, as `.claude/skills/content-engine/autonomous-loop.md` sets out, and ChatGPT books it at its next 14:30 check. The review also records what worked across hooks, subjects, formats, animations, calls to action and actual conversions.

## Rules that do not bend

- Read only in Metricool: analytics, nothing else. Claude never schedules,
  publishes, overwrites or reschedules. Approved posts reach Metricool as drafts
  through ChatGPT's existing handoff (the manifest and a dated note in the
  catch up folder), unless Justin changes that in writing.
- A missing figure is written as MISSING with the reason. Never estimated.
- Every research claim in a new post is checked at its original source.
- Not optimised for likes. The goals, in order: trust, parents, school pilot
  sign ups, paying customers.

## 0. Read ChatGPT's Friday feedback, and check the posts went live

ChatGPT writes "FRIDAY FEEDBACK YYYY-MM-DD" in the Drive folder FRIDAY FEEDBACK
(id 19iO67V4e6oqXjLvlWSlE-Ji6pPjhuFPH) by 10:00, under its standing rules
(`content/analytics/chatgpt-engine-rules.md`, also in Drive). Read it first.

Then check every post the manifest booked in the last 7 days against the
Metricool post list (LIPO02 time, LIPO04 text). A booked post with no matching
published post is a MISSED POST: name it, give ChatGPT a corrected slot in the
next note, and put it at the top of the report to Justin. If ChatGPT's doc is
missing, say so in the report and carry on with Metricool alone.

Fold ChatGPT's tips into the learning log: adopt, adapt or decline each one with
the reason, and answer them in the next ChatGPT note.

## 1. Performance analysis

Pull from Metricool for the last 7, 30 and 90 days and the equal period before
each:

| Measure | Metricool field | Notes |
|---|---|---|
| Followers, follower growth | LIEV01, LIEV08 | |
| Impressions, average per post | LIPO12 per post; LIEV18 total | average = sum of post impressions / posts |
| Reactions, comments, reposts | LIPO13, LIPO10, LIPO18 | |
| Engagement rate | weighted: (reactions + comments + reposts) / impressions | the 10 Dec baseline uses this, keep it |
| Publishing frequency | count of LIPO rows | |
| By subject, format, hook, time | LIPO02 time, LIPO19 type, LIPO04 text; subject from `linkedin-post-tags.json` and the GDC register | |
| Website traffic, school enquiries, conversions | PostHog utm_source=linkedin, the schools enquiry table | MISSING if not reachable |

## 1b. The CTA experiment (11 December 2026 to 15 January 2027)

Profile first CTA rules: `.claude/skills/content-engine/linkedin-cta-rules.md`.
Tag every post of the week with its CTA type (`direct-link`, `profile`, `repost`,
`none`, from its pack) and compare the four groups:

| Measure | Where |
|---|---|
| Impressions, reposts | LIPO12, LIPO18 |
| Profile visits | MISSING unless Metricool or Justin's LinkedIn screenshot gives it |
| Follower growth | LIEV08 for the week |
| Newsletter subscribers | Justin's LinkedIn newsletter screenshot, else MISSING |
| Website visits | PostHog utm_source=linkedin, by utm_medium (post or profile) |
| Checker completions | schools.checker_requests source_note containing linkedin |
| Stage checks | stage check source counts, utm_campaign featured-readiness-check and each post |
| School enquiries | pilot request notes line with a linkedin source |

Profile traffic is the three `utm_medium=profile` links. Record the week's groups
in the learning log. Four weeks before any conclusion; small groups are reported
as counts, never as rates.

## 1b2. The recovery experiment (6 January to 4 February 2027)

LinkedIn recovery, 16 December 2026: `plans/linkedin-recovery/12-30-day-experiment.md`.
This is the one place the experiment is read. No second routine.

- **Read each post once, at seven days old.** Impressions, reactions,
  comments, reposts from Metricool; qualifying comments counted by hand from
  the post page.
- **Meaningful engagement rate (MER)** = (comments of ten words or more by
  anyone outside the business, at most three per person per post, plus
  reposts) divided by impressions, pooled across the test posts. Reactions,
  Justin's own comments, short or emoji comments and clicks are excluded.
  Under 20 qualifying events, report counts only. MER plus adds saves and
  sends from Justin's export when he gives it.
- **Three columns every week:** the test posts (GDC 112 to 126, Drive title
  carries RECOVERY), comparison arm A (the 17 Dec to 5 Jan bookings),
  comparison arm B (090, 091, 092 if they ran). Median, average, count over
  1,000, MER, weighted rate.
- **The process line:** raw words on file for each test post, own words share,
  first and last sentence his, Justin present in the first hour (from his
  Friday feedback), any slot filled by an engine draft (must be zero).
- **The shape ledger:** a row per post in `content/analytics/linkedin-post-tags.json`
  with opening kind, limit in the body or not, product named or not, ending
  kind, word count, format, author (own words or engine).
- **Day 14 (22 January): process only.** No change of course on the numbers.
- **Day 30 (12 February): apply the decision table** in section 8 of the
  experiment document as written, and record the verdict at the top of
  `linkedin-learning-log.md`.
- Targets shown against the floor and stretch in `config/content-engine.json`
  `linkedin.recoveryExperiment.targets`, never moved after the start.

## 1b3. The comment log

`content/analytics/linkedin-comment-log.jsonl` (fields in `linkedin-comment-log.md`).
Read the week's lines and report three things, briefly:

- **Qualifying comments per post** from the `words` field (ten or more, people
  outside the business), as a cross check on the hand count in 1b2.
- **Repeat objections.** Any point that has now come up three times across
  posts, with its best `postSeed`, proposed as a register row.
- **Replies that earned a reply back**, by comment type, once `repliedBack` is
  filled in. Counts only until there are twenty.

## 1c. YouTube (from 18 December 2026)

Read the channel with `content/child-films/youtube-growth-playbook.md`, section
5. Monday's performance review already scores the Shorts, so take its numbers
and do not repeat it. Here: every lesson film at day 7 and day 28, one verdict
each in the log at the foot of that file, and the next step for any winner. Report at most one winner and
one fix. If nothing has 100 views, say "too early" and stop.

## 1d. Short form (from 18 December 2026)

Instagram Reels and feed, TikTok, Facebook Reels and feed, YouTube Shorts and
Pinterest, read by this same routine so there is one Friday, not two. The plan
is `plans/short-form-recovery/17-30-day-experiment.md`; the register is
`content/analytics/short-form-register.json`.

- **Which posts.** Every short form post that turned 7 days old this week (and
  72 hours for any Instagram Trial Reel). Pinterest pins at 7, 14 and 30 days.
- **Read from Metricool** the fields in `plans/short-form-recovery/01-analytics.md`
  (views, reach, three second rate, average watch, shares, saves, comments,
  follows where offered; TikTok For You and search share). Write MISSING for a
  null, never a zero. Save the raw response to
  `content/analytics/imports/metricool-<date>-<network>.json`.
- **Read from Supabase and PostHog** opened, started and signed up per
  `/v/<code>`, and UK stage checks by utm_source, internal traffic excluded.
- **Read Justin's screenshots** in the Drive analytics inbox (profile visits,
  link taps, follows per Reel, non follower share, TikTok Studio completion).
- **Write one row per post** into the register with its shape tag (platform,
  date, time, category, arm, opening type, first frame text, face, voice, look,
  length, seconds to payoff, still tail, code) and the 24h, 72h and 7d reads.
- **Verdicts** only by the decision rule in the experiment plan: two of three
  pairs and a median at least a fifth higher. Never rank a group under five.
  One line per network into `content/analytics/short-form-learning-log.md`.
- **Report** at most one winner and one fix per network. Before 5 January
  everything is shakedown: log it, do not judge it.
- This section replaces the Monday Shorts review the YouTube playbook mentions;
  no such routine exists.

## 1e. The right viewer scoreboard (from 8 January 2027)

Views don't say who came. Fill the table in section 7 of
`plans/reach/2026-12-22-right-viewers-system.md` and put it in the dated file.

- Score each short form post at 7 days with the after table in
  `.claude/skills/content-engine/right-viewer-gate.md`: shares per 1,000 views,
  own child mentions in the first 50 comments (`ownChildComments50` in the
  register, MISSING if the comments can't be read) and stage checks begun.
- Stage checks and accounts use the filter in `plans/review-board/real-visitors.md`.
- Under 1,000 views, "too early" and the counts.
- Schools: pilot requests, schools willing to be named, families per school link.
- Until 10 February this only scores. It never changes, fills or stops an
  experiment arm. From 10 February it picks the next three shots.

## 2. Learn from previous content

Five strongest and five weakest posts in the 30 days, by impressions and by
weighted engagement. For each: opening line, subject, style, length, image or
format, call to action, the comments' substance. Say which patterns repeat
across several posts and which is one post that travelled. One viral post is
never a trend.

## 3. Compare with the baseline and last week

The benchmark is the first entry in `linkedin-learning-log.md` (10 December
2026). Flag: engagement rate below 1.5 percent; impressions falling two weeks
running; any format or subject that has now beaten or fallen below its baseline.

## 4. Prepare next week

**From 6 January 2027, Justin's personal profile works differently** (LinkedIn
recovery, 16 December 2026). His posts start from his own words: next week's
work here is to check the raw words for the next slots have arrived (Drive
folder LINKEDIN RECOVERY RAW WORDS), turn each into a post by the own words
process in `plans/linkedin-recovery/13-next-15-posts.md`, and remind him once
of any slot still missing them. Claude writes no sentence in his name and never
fills an empty slot with an engine draft. Schools compliance posts go to the
company page, not his profile. The paragraph below applies to the company
page, Instagram and Facebook, and to his profile only after the day 30
verdict says so.

Four LinkedIn posts, Monday to Thursday at 12:30 unless Justin has set other
days: one founder story (true GREEN scenes only, never invented), one research
led, one practical for parents, one for schools and the pilot. Instagram and
Facebook versions in the family voice. Newsletter ideas only where the evidence
carries a longer piece. Check the GDC register, the manifest and the planner
audit first so no subject repeats without a new angle and nothing booked is
touched.

## 5. Writing quality control

The founder voice review, the human voice pass and `npm run ai-tells` on every
post. 120 to 220 words, one call to action, no pointer to the comments, no
manufactured anecdote, no outcome claimed for a child.

For Justin's own words posts the measured gates replace the style checks:
`npm run own-words -- --profile raw.md final.md` at 85 percent or more, first and last
sentence his, every figure as cleared, his read aloud as the approval. No
length band, no required closing question, at most one limit line in the post
(the rest in the first comment). `npm run ai-tells` still runs for artefacts
(dashes, placeholders, citation debris), not as a style target, and a model
never writes "Read aloud: PASS".

Across the week as a whole: `npm run queue-repeats --` on every post that
went out, all platforms, and list in the learning log any pattern it found, so
next week's pieces avoid it.

## 6. One experiment a week

Name one change, its target (impressions, weighted engagement, comments of
substance, enquiries) and how it will be read next Friday. Record it in the log
and score it the following week.

## 7. Workflow

Update the GDC register, the completion queue and the founder dashboard note.
Drafts go to Justin for approval; nothing is scheduled by Claude. Report to
Justin in three parts: what changed, whether it worked, what he needs to do.
