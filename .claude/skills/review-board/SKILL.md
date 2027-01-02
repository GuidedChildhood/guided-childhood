---
name: review-board
description: The weekly review board. Twelve agents score Guided Childhood out of ten (value above AI, solves the problem, right audience, will pay over AI, simplicity, keeps coming back, marketing, UX, competitors, AI and tools, search, business running), a skeptic challenges every nine and ten, and the chief of staff turns the gaps into one task list. Writes the scores, the tasks and the dashboard. Use when the Friday routine fires, or whenever Justin says "run the board", "review the platform", "how are we scoring", "weekly review", or asks whether a lens is at ten yet. Never builds anything itself.
---

# The review board

Justin, 13 October 2026: agents that check the platform every week on ten
questions and keep reviewing until each one is ten out of ten, with a
dashboard and an alert at every session that asks him whether outstanding
tasks are done.

**What it is.** A score is a measurement, and the board's job is to make the
measurement true, week after week, so Justin can see which parts of the
business are finished and which are not. It never edits product code. A gap
becomes a task, and a normal session builds the task.

**Where things live.**

| What | Where |
| --- | --- |
| The twelve agents | `.claude/agents/review-*.md` |
| The scorecard shape every lens returns | `.claude/skills/review-board/scorecard-contract.md` |
| Every week's scores | `plans/review-board/scorecard.json` |
| The task list | `plans/review-board/tasks.json`, plus answers in `plans/review-board/answers/` |
| Each run's full report | `plans/review-board/runs/<date>.md` |
| The dashboard | `plans/review-board/dashboard.html`, published at the URL in `scorecard.json` |
| The real behaviour read | `plans/review-board/product-pulse.sql`, then `npm run review-board -- pulse --rows <file>` |
| The book keeper | `scripts/review-board.mjs` (`npm run review-board`), tests in `scripts/review-board.test.mjs` |
| The session start alert | the SessionStart hook in `.claude/settings.json` |

## Phase 0: the brief (one pass, shared by every lens)

1. `git fetch origin main` and work from the latest commit of main.
2. Read THE-STORY.md sections 1 to 3, 9 and 12, and review.md sections 1 and 2.
3. Learn before judging (Justin, 30 November 2026: "self learning, constantly
   improving"). `npm run review-board -- close-merged` first: it marks done any
   open task a merge on main names since the last run. Then
   `npm run review-board -- learnings`, and put its output at the top of the
   brief every agent reads: the board's own lessons, whether its last fixes
   moved a score, and the tasks Justin dropped, which no lens and no chief may
   suggest again in any wording.
4. `npm run review-board -- list --all` and read `plans/review-board/scorecard.json`
   (last run's scores, headlines and top gaps).
4. Gather the week once, so ten agents do not each gather it:
   - `git log origin/main --since="7 days ago" --merges --pretty="%h %ad %s" --date=short`
   - the open pull requests with their age (GitHub MCP `list_pull_requests`)
   - decision titles from the last seven days in `plans/decisions.md`
   - the newest report in `plans/review-board/walkthroughs/` (the Wednesday UX
     walkthrough): its verdict line and must fix findings, and its date. If the
     folder has no report from the past eight days, say the walkthrough is
     unknown for the week; never call it a pass
   - the routines and their last run (`list_triggers` if the tool is
     available; otherwise name the routines in `plans/review-board/README.md`
     and say their state is unknown)
5. Read the real behaviour once, as one line (the scores come from code; this
   comes from families). Needs the Supabase connector; without it the line is
   "unknown", which is a fine answer:
   - Run the single read only select in `plans/review-board/product-pulse.sql`
     with the connector and save the one json it returns to the scratchpad as
     `pulse-rows.json`. Never commit that file: it holds parent ids.
   - `npm run review-board -- pulse --rows <scratchpad>/pulse-rows.json`
     prints the line: day done rate, seven day return, families with a second
     check in, families reaching three of the five value signals
     (`lib/home/value-signals.ts` defines the five). The sums are the product
     pulse's own functions, so the board and `/api/admin/product-pulse` agree.
   - Any figure it cannot give prints "unknown". Never fill one in, never round
     an unknown to zero, never quote a pulse older than two days.
   - Put the printed line in the run file as `pulse_line`; ingest writes it
     under "Real behaviour this week" in the report. Give it to every lens and
     the chief of staff in the brief, because "keeps coming back", "value above
     AI", "solves the problem" and "business running" are scored on it.
6. Read what parents told us (Justin, 2 January 2027: "we need to use the
   replies for improving"). Run the read only select in
   `plans/review-board/parent-answers.sql`. It leaves out our own test accounts
   and names nobody. Put it in the brief under "What parents told us" and give
   it to every lens and the chief of staff.
   - Two different parents with the same reason: the chief of staff makes it a
     task that names the screen to change. One parent: say it in the report and
     wait. A parent who could not use something (a broken screen, a dead
     button) is a task straight away.
   - When the task ships, say which answer it came from, so Justin can write
     back and tell that parent.
   - No answers is "nobody has answered yet", never a good sign.
   - Never commit a parent's own words. Counts and our summary only.
   - Replies to his emails sit in his inbox, not the database. Ask him to paste
     or forward any worth counting. Never go looking in his inbox for them.
7. Write it to a scratch file as **the brief**: today's date, the week in
   twenty lines, the real behaviour line, and per lens its last score and top gap.

## Phase 1: the eleven lenses, in parallel

Launch all eleven in ONE message, each with `subagent_type` set to its agent:
`review-value-above-ai`, `review-solves-problem`, `review-right-audience`,
`review-will-pay`, `review-simplicity-flow`, `review-keeps-coming-back`,
`review-marketing`, `review-ux-expert`, `review-competitor-watch`,
`review-ai-tools-watch`, `review-search` (added 22 November 2026: Google, Bing and AI answers, eight parts of search).

Each prompt is: the brief, its own previous score and top gap, today's date,
and "Return only the scorecard, exactly as the contract says." Do not add your
own opinion of the score to the prompt; the lens judges.

If the Agent tool says an agent type is not found (agent files load when a
session starts, so a session that created or renamed one cannot call it yet),
launch `general-purpose` with `model: sonnet` instead and open the prompt with:
"You are a read only reviewer. Your instructions are the body of
.claude/agents/review-<lens>.md: read that file and follow it exactly as your
role." The same goes for the skeptic and the chief of staff (no model
override for those two).

When they return, check each is valid JSON with a whole number score. A lens
that fails or returns prose gets one retry with the same prompt. A lens that
fails twice is left out of the run and named in the report; never invent its
score.

## Phase 2: keep reviewing until happy (the skeptic)

For every scorecard with a score of 9 or 10, or a rise of two or more since
last week, launch one `review-skeptic` agent, all in one message, each given
that scorecard and the lens id. The skeptic only ever lowers. Its verdicts go
into the run file as `skeptic` and the script applies them. This is what makes
a ten mean ten: the score has to survive someone trying to knock it down.

A lens is **closed** when it has held ten for two runs in a row. A closed lens
still runs every week, because a closed lens can reopen.

## Phase 3: the chief of staff

Launch `review-chief-of-staff` with: the brief, all eleven scorecards after the
skeptic, the skeptic verdicts, the open pull requests, and the current
`npm run review-board -- list --all` output. It returns its own scorecard
(`business-running`), the round up, the one thing, the task list (filtered
through the feedback filter, duplicates merged, carried forward by id), what
it found completed, and what it declined.

Check its tasks before you accept them: at most three priority 1 tasks, every
`justin` task is something only he can do, and no task breaks a
non negotiable. Fix the JSON rather than pass a bad list through.

## Phase 4: write it down

1. Assemble the run file in the scratchpad:
   `{ "date", "report": "plans/review-board/runs/<date>.md", "pulse_line": "<the line from Phase 0>", "did": [...], "scorecards": [eleven], "skeptic": [...], "chief": {...} }`
   `did` is up to eight plain lines Justin reads on the dashboard under "What
   the board did": what you read, what you found, what you changed (for
   example "Read 23 merges since 14 November", "Closed 3 tasks a merge had
   finished", "The skeptic held value above AI at 9"). Facts only, no dashes.
2. `npm run review-board -- ingest <run file>`. This writes the scores and the
   tasks, folds in every answer Justin gave this week, writes the full report
   to `plans/review-board/runs/<date>.md` (score table, every lens's strengths,
   gaps, questions and sources, the task list, the declined list, the round
   up), and redraws the dashboard. Read the report once; fix the run file and
   ingest again rather than hand edit the report.
3. `npm run review-board-test` and `npm run ai-tells` must pass, and the
   report and dashboard copy carry no dashes.

## Phase 5: publish and hand over

1. Publish `plans/review-board/dashboard.html` with the Artifact tool. If
   `scorecard.json` has a `dashboard_url`, read that artifact first and
   publish to that `url` so the link Justin pinned stays the same. If it has
   none, publish a new one with `icon: "chart"` and store the URL with
   `npm run review-board -- set-url <url>`. If the Artifact tool is not
   available, say so in the pull request and the hand over.
2. Commit to `claude/review-board-<date>` exactly the way
   `plans/review-board/routines/weekly-board.md` section 1 says (message in a
   file, each git command its own call, never `git add -A`; a joined command
   is refused). If the commit or push is refused, save the run on the
   dashboard artifact as section 5a says. Push, and open a pull request titled
   `Review board <date>: <n> of 12 at ten`. It touches only
   `plans/review-board/`, so it is quick to merge, and the session alerts
   only see the new tasks once it has merged. Say that in the body.
3. Add one decisions entry only if the board changed a decision. Scores are
   not decisions.
4. Hand over to Justin in three lines, per CLAUDE.md: the scores and what moved,
   the one thing, and what he needs to do (his priority 1 tasks and the
   questions only he can answer). Then the dashboard link.

## Rules that do not bend

- **Read only.** No lens, the skeptic or the chief edits product code, posts,
  emails, schedules, or writes to the database. The run writes only
  `plans/review-board/`.
- **Advice is an input.** Every gap passes the feedback filter before it is a
  task. A gap that breaks the philosophy is declined with the reason, however
  many lenses raised it.
- **No churn on the curriculum.** Lesson wording is reviewed once a term
  (Justin, 21 September 2026). A lens that wants to rewrite lessons is out of
  scope; the chief of staff declines it.
- **Do not repeat a routine.** The UX walkthrough (Wednesday), the PR review
  (weekdays), the research radar (Monday), the social batch (Sunday) and the
  health sweep (daily) already run. The board reads what they found; it does
  not redo them.
- **Evidence or silence.** No invented numbers in a scorecard, a task or the
  report.
- **Ten is earned.** A ten needs every rubric line proven by a file and the
  skeptic's agreement. Two weeks at ten closes a lens.
