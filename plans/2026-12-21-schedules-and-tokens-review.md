# Schedules and tokens review, 21 December 2026

Justin asked: are all the schedules necessary, and can Claude be used more
efficiently on tokens? This is the full review, measured rather than guessed,
and the changes proposed. Justin said "apply them all" the same day; what was
done, and the three places it differs from the plan, are in "Applied" at the end.

Measure again any time with `npm run token-audit` (add `-- --days 30` for a
longer window). It reads the usage figures in the session transcripts on this
Mac, so it sees every local routine and every interactive session. It cannot see
cloud routines, which run on Anthropic's servers.

## What the numbers say (last 14 days)

"Weighted" means the input equivalent cost: a cached read counts a tenth, an
output token five times. Plan limits follow cost, so that is the fair ranking.

| Where it went | Weighted, 14 days | Share |
|---|---|---|
| Interactive sessions (Justin's own) | 207M | 65% |
| Of which, 9 sessions left open for days | 192M | 60% |
| Local scheduled routines (29 that ran) | 110M | 35% |
| Cloud routines (17 recurring, plus PR check-ins) | not measurable here | |

Plan use on the day of the review: 11% of the weekly limit, 12% of the Fable
limit, five days before reset. So nothing is about to run out this week. The
waste is real, though, and it compounds as more routines are added.

### Finding 1. Long sessions are the biggest cost by far

Nine interactive sessions made 60% of all usage. They ran for 3 to 14 days, 300
to 1,300 messages each, with an average context of about 240k tokens and peaks
near 370k (the older ones reached 966k). Every message re-reads the whole
conversation, so a session that is long and old pays for its history again on
every single turn. The same work in fresh sessions of one task each would run at
roughly 90k to 120k of context: about half the cost or less.

This is a habit, not a setting:

- One task per session. When the task is done, start a new session for the next
  one, even on the same topic.
- Start fresh once the context passes about 200k, or the next morning. The
  context meter in the composer shows it.
- Before starting fresh, ask for a three line handoff (what is done, what is
  next, which files), and paste it into the new session.

### Finding 2. Every run pays about 90k tokens before it does anything

Each scheduled run opens with about 85k to 90k tokens of context: the system
prompt, the list of every connector's tools, CLAUDE.md, memory and the skills
list. A routine that only runs one script, like the founding places check, spends
about 90% of its cost on that start up. So:

- A routine that runs a script and nearly always finds nothing should run less
  often, or be folded into a routine that already runs.
- Connector tool lists cost about 37k tokens on every message of every session
  and routine (MCP tools 27.5k, connector instructions 9.6k, measured in this
  session). Over the 8,200 messages of the last fortnight that is about a tenth of
  all usage. Turning off connectors that are rarely used (Settings, Connectors)
  trims every session at once. Candidates worth a look: Higgsfield (over 200
  tools on its own), Oak curriculum, Canva, Mobbin. Only Justin knows which ones
  he still uses.

### Finding 3. One cloud routine has been failing four times a day

"DiGi safety: carousels and explainer films" runs every 6 hours. Since at least
19 December every run has cloned the repo, found it has no GitHub push access,
made nothing, and sent a failure notification. That is 28 empty runs a week,
each loading CLAUDE.md and THE-STORY.md, plus a phone alert each time.

### Finding 4. PR check-ins are a hidden routine

There are 134 cloud scheduled items in all. 112 are one off reminders that have
already fired, and 89 of those are "Re-check PR" or "check CI" safety nets armed
by build sessions, about 3 a day over the past four weeks. Many post into one
persistent cloud session that keeps growing, so each check-in re-reads all of
the earlier ones. The app's own PR monitor (Auto-fix) already wakes a session
on CI failures, conflicts and review comments at no token cost.

### Finding 5. Several routines do the same job

- **Research.** Local "Monday research council" (09:00 Monday), cloud "Monday
  research radar" (07:49 Monday) and the cloud "Radar daily run" (weekdays,
  morning) all sweep for new research.
- **Parent problems.** Local "parent problems radar" (Sunday 16:00) and the cloud
  "Top 20 parent problems, Monday refresh" (Monday 07:23).
- **School prospects.** Local "next 250 prospect schools into Mailchimp" (Monday
  10:30) and the cloud "Monday school prospects (30 a week)" (Monday 10:23).
- **Morning briefings.** Content desk (06:30), Media Centre refresh with its
  07:00 nudge, job watch (07:15) and the cloud chief of staff check in (07:52)
  all reach Justin before 08:00.
- **Afternoon pings.** "Ready to review" (13:30) repeats what the schedulers
  that ran at 12:05 to 13:00 already know.

## Every schedule, with a verdict

Cost per week is measured (14 day total halved) for local routines. Cloud ones
are not measurable here and are marked n/m.

### Local routines (on this Mac)

| Routine | When | Cost a week | Verdict |
|---|---|---|---|
| weekly-safe-watch (15 agent Scout) | Mon 06:00 | 7.1M | **Keep, trim.** Biggest single run at 7.1M. Run the Scout's fifteen agents on Sonnet; keep the main run on its current model. |
| control-room-refresh | 07:00, 14:00, 21:00 | 6.9M | **Slow down to once a day (07:00).** Mostly a script and uploads; three refreshes a day are rarely read. Saves about 4.6M. |
| daily-job-watch | daily 07:15 | 5.3M | **Weekdays only,** and fold in the employer reply check below. Saves about 1.5M. |
| tiktok-schedule-posts | daily 12:45 | 4.7M | Keep (books real posts). **Sonnet.** |
| sb-reels-autobook | daily 14:15 | 4.2M | Keep. **Sonnet.** |
| daily-agency-check | daily 10:30 | 4.1M | **Your call.** A quality gate on every post, seven days a week. Weekdays only would save about 1.2M. |
| daily-content-desk | weekdays 06:30 | 3.9M | Keep (it writes in your voice). |
| youtube-schedule-posts | weekdays 13:00 | 3.6M | Keep. **Sonnet.** Make it end by sending the "ready to review" message itself. |
| job-application-replies | 09:00 and 17:00 | 2.4M | **Merge into daily-job-watch** (it checks replies first). Saves about 2.2M. |
| sb-live-check | daily 20:40 | 1.7M | Keep. **Sonnet.** |
| sb-schedule-posts | weekdays 12:05 | 1.4M | Keep. **Sonnet.** |
| school-email-drafts | Mon to Thu 07:00 | 1.3M | Keep. |
| weekly-content-sheet | Sun 18:00 | 1.2M | Keep. |
| parent-problems-radar | Sun 16:00 | 1.0M | **Keep this one, pause the cloud Monday duplicate.** |
| weekly-filming-pack | Sun 18:30 | 0.95M | Keep. |
| ready-to-review | weekdays 13:30 | 0.85M | **Pause;** youtube-schedule-posts sends the same summary. |
| daily-comment-nudge | daily 18:40 | 0.8M | Keep. |
| gc-founding-check | daily 09:00 | 0.7M | **Pause.** No paying parent yet, so no founding place can be gone. The Monday "first paying parent" check already watches for the first sale; add the founding check to it. |
| weekly-ad-loop | Mon 09:00 | 0.6M | Keep. |
| linkedin-schedule-posts (ideas) | Mon, Wed, Thu, Fri 12:30 | 0.4M | Keep. |
| curriculum-years-next-wave | daily 07:45 | 0.3M | Keep (stops itself when done). |
| evidence-library-learn | Mon 09:00 | 0.3M | **Merge into the cloud Monday research radar.** |
| first-paying-parent-custom-domain | Mon 08:00 | 0.15M | Keep, plus the founding check. **Sonnet.** |
| schools-prospect-weekly (250) | Mon 10:30 | 0.15M | Keep. Check the cloud 30 a week duplicate. |
| weekly-playlist-ideas | Sun 16:00 | 0.12M | Keep. |
| playlist-watch-reminder | Sun 18:00 | 0.12M | Keep. **Sonnet.** |
| performance-review | Mon 08:30 | 0.1M | Keep. |
| sb-school-playlist-weekly | Sun 17:00 | 0.1M | Keep. |
| sb-growth-weekly | Mon 11:30 | 0.1M | Keep. |
| gc-factcheck (Roblox, Discord, EA FC) | 8, 11, 14 Jan | one off | Keep. |

Already paused, cost nothing: the old carousel drafts and builds, sb-daily-auto-post,
gdc-schedule-posts, gc-weekly-promise and 15 finished one off checks. They could
be deleted for tidiness only.

### Cloud routines (on Anthropic's servers)

| Routine | When | Verdict |
|---|---|---|
| DiGi safety: carousels and explainer films | every 6 hours | **Pause now.** Failing every run (no repo access). If you still want it, re add the repo with push access and set it to once a day. |
| Radar daily run | weekdays 09:17 and 13:17 | Keep (already on Sonnet). |
| Chief of staff morning check in | weekdays 07:52 | **Your call.** Opus with 10 connectors, overlaps the Media Centre to dos and the content desk. |
| Daily content engine loop | daily 10:37 | Keep (it feeds ChatGPT's 14:30 check). |
| Guided Childhood daily health sweep | daily 09:30 | Keep, or weekdays only. |
| Weekday PR review against review.md | weekdays 07:30 | Keep. |
| Monday research radar | Mon 07:49 | Keep; absorbs the local Monday research council. |
| Top 20 parent problems, Monday refresh | Mon 07:23 | **Pause;** the local Sunday radar does it. |
| Monday school prospects (30 a week) | Mon 10:23 | **Check:** the local routine now imports 250 a week. If this is the older version, pause it. |
| Weekly SEO fix | Mon 08:47 | Keep. |
| Weekly search and traffic report | Mon 08:00 | Keep. |
| LinkedIn week | Mon 08:47 | Keep. |
| Friday LinkedIn review | Fri 11:13 | Keep. |
| Weekly platform review board | Fri 06:49 | Keep. |
| Weekly UX walkthrough | Wed 07:00 | Keep. |
| Sunday social batch | Sun 18:55 | Keep. |
| Go live compliance checklist | monthly | Keep. |
| Three one offs (news sweep, stage check funnel, hero buttons) | 22 and 23 Dec | Keep; they fire once and stop. |

## What the changes save

Local routines, measured: about 55M a week today. Pausing, slowing and merging
as above saves about 10M a week (almost a fifth). Moving the mechanical routines
to Sonnet moves about another 16M a week, plus the Scout's agents, onto the
Sonnet limit and away from the Opus and Fable limits.

Cloud: 28 failing DiGi runs and about 20 PR check-ins a week stop, and two
duplicates pause.

The habit change in Finding 1 is worth more than all of the schedule changes
together: roughly half of the 104M a week that interactive sessions use.

## The rules from now on

These go in CLAUDE.md's context budget section, short, so every session follows
them:

1. **One task per session.** Fresh session past about 200k context or the next day.
2. **No PR check-in reminders.** The app's PR monitor watches CI; a session does
   not arm cloud check-ins for its own PR.
3. **Before adding a schedule:** could a script do it? Could an existing routine
   do it as one more step? What will it cost per run (`npm run token-audit` shows
   similar routines)? Mechanical work (booking, checking, counting) runs on Sonnet.
4. **Monthly:** run `npm run token-audit -- --days 30` and pause anything that
   costs more than it returns.

## Applied, 21 December 2026

Justin: "Apply them all". Done the same day and checked in the schedule list
afterwards. The original prompts are backed up outside the repo.

- **Paused (local):** job-application-replies, ready-to-review, gc-founding-check.
  Each one's description now says where its job went.
- **Paused (cloud):** DiGi safety (every 6 hours, failing) and Top 20 parent
  problems Monday refresh.
- **Folded in:** daily-job-watch checks employer replies first (step 0, reading
  ~/.claude/job-watch/replies-check.md); youtube-schedule-posts sends the
  ready to review message as its step 4 (reading
  ~/Carousels/_build/routines/ready-to-review.md), even on days with nothing to
  upload; first-paying-parent runs the founding places check once payers exist.
- **Slowed:** control-room-refresh to 07:00 once a day; daily-job-watch to weekdays.
- **Sonnet 5.5:** sb-schedule-posts, tiktok-schedule-posts, youtube-schedule-posts,
  sb-reels-autobook, sb-live-check, first-paying-parent, playlist-watch-reminder.
  A test run of first-paying-parent on Sonnet finished cleanly with no permission
  stop. weekly-safe-watch now asks for Sonnet on every Scout agent except the Red
  Team and the Brain.
- **Not touched:** connectors (Justin: leave Higgsfield for now), daily-agency-check
  and the cloud chief of staff (both his call).

Three places the plan changed on contact:

1. **evidence-library-learn stays on.** It works on files that only exist on the
   Mac (the evidence library under ~/.claude/skills and the scripts in
   ~/Carousels), which a cloud routine cannot reach, so it cannot merge into the
   cloud Monday research radar. It costs about 0.3M a week.
2. **The cloud school prospects routine stays on.** It is not an older copy of
   the local one: it finds 30 schools a week from the government GIAS data and
   schedules its own invitation and reminder, while the local one imports 250 a
   week from a prepared list into flow 749. Both work nearest first from BS25, so
   they compete for the same schools (the cloud one skips anyone already in
   Mailchimp). The local one also skips the school holidays and the cloud one does
   not. Justin then chose to pause it until January: paused 21 December, and a
   one time local task (resume-school-prospects-2027-01-04) switches it back on
   at 08:00 on Monday 4 January. That morning's run had already booked an
   invitation to 30 schools for 22 December 09:30 (campaign 6223668052) and a
   reminder for 5 January (1f2c2de440); pausing does not cancel those. It also
   cannot push its log.csv to GitHub (the repo is not in its sources), so the
   weeks of 30 November to 21 December are in Mailchimp but not in the log.
3. **The Sonnet test run flagged one "active" profile** created 12 July 2026 with
   no subscription tier. It reads as Justin's own checkout test, not a payer.
