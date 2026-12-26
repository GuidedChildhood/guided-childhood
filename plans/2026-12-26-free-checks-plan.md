# The checks, close to free, before the repo goes private

26 December 2026. Justin: "keep close to free until we hit the 2000 then alert when we hit."

## Why

The repo is going private because it holds school contact lists. On a private
repo GitHub gives 2,000 minutes a month (3,000 on Pro). The 30 days to 26
December used about 50,000: Wiring ran 1,437 times at about 43 billed minutes,
37 of them the two browser jobs, and nine runs in ten were on a draft pull
request. Left alone that is about $300 a month.

## What changes

1. Wiring runs on a merge to main, not on pull requests. Its four quick jobs
   become one job (GitHub rounds every job up to a minute). 174 steps, 52
   seconds here.
2. The two browser jobs (checkin-guard, wall-fit) run on Mondays and from the
   Run workflow button.
3. `npm run guards` runs the quick job's steps locally, read from the workflow
   file. A session runs it before asking for a merge (CLAUDE.md, and the
   reviewing-changes checklist).
4. Typecheck skips draft pull requests and runs when one is marked ready.
5. public/agents.html reads /agents-latest.json from the site, not the repo.

## Estimated minutes a month

| Job | Runs | Minutes |
|---|---|---|
| Wiring quick, on merge | about 415 | about 830 to 1,250 |
| Browser jobs, weekly | 4 or 5 | about 200 |
| Typecheck, ready pull requests | about 60 | about 250 |
| Decisions log merge | about 230 | about 470 |
| Radar gate | about 200 | about 470 |
| IndexNow, language sync, Guided Planet | about 150 | about 500 |
| Total | | about 2,700 to 3,100 |

That is over 2,000 and about level with 3,000. Private runners have two cores,
not four, so the real figure may be higher. Read the Billing page two days
after the switch. The next cuts, if needed, are the decisions merge and the
radar gate on every push, which are jobs rather than checks and were left
alone here.

## What it costs us

A broken wire can sit on main for the minutes the quick job takes, and a slide
cut off on the wall for up to a week, unless the session ran the guards first.

## To undo

Put `pull_request:` back under `on:` in wiring.yml and delete the two `if:`
lines. Nothing was removed.
