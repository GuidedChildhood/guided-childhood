# The checks at no cost, before the repo goes private

26 December 2026. Justin: "keep close to free until we hit the 2000 then alert
when we hit", then "stay at 0, as schools is not live yet so no clients".

## Update, the same evening: the switch is automatic

Justin decided to keep the repo public until there are 10 paying customers.
Public minutes are free, so the checks went back to every push and pull
request for now. Each job asks `github.event.repository.private`, so the day
the repo goes private everything below takes effect with no edit to any file.
"What changes" below describes the private state.

## Why

The repo is going private because it holds school contact lists. On a private
repo GitHub gives 2,000 minutes a month on the free plan. The 30 days to 26
December used about 50,000: Wiring ran 1,437 times at about 43 billed minutes,
37 of them the two browser jobs, and nine runs in ten were on a draft pull
request. Left alone that is about $300 a month.

## What changes

1. The quick guards run once a night on main, as one job (it was four, and
   GitHub rounds every job up to a minute). 174 steps, about 50 seconds here.
2. `npm run guards` runs those same steps locally, read from the workflow
   file. A session runs it before asking for a merge (CLAUDE.md, and the
   reviewing-changes checklist). This is the gate now.
3. checkin-guard (the parent app in a browser) runs on Mondays.
4. wall-fit (every school slide at projector size) runs only from the Run
   workflow button until the first school signs.
5. Typecheck skips draft pull requests and runs when one is marked ready.
6. The Bing ping runs once a day, not after every merge.
7. The decisions log merge runs after a merge to main, not on every push to
   every pull request.
8. public/agents.html reads /agents-latest.json from the site, not the repo.

## Minutes a month, measured from the last 30 days of runs

| Job | Before | After |
|---|---|---|
| Wiring quick | about 8,600 | 30 runs, about 90 |
| checkin-guard | about 23,000 | 4 or 5 runs, about 110 |
| wall-fit | about 29,000 | 0 unless run by hand |
| Typecheck | about 880 | about 240 |
| Bing ping | about 1,060 | about 60 |
| Decisions log merge | about 470 | about 135 |
| Radar gate | about 430 | about 150, less while the radar is on hold |
| Language sync, Guided Planet, DiGi trials | about 150 | about 150 |
| Total | about 60,000 | about 950 |

Private runners have two cores, not four, so read the Billing page two days
after the switch.

## What it costs us

A broken wire can sit on main until the next morning unless the session ran
the guards first. A slide cut off on the wall is found only when someone runs
the check. A new page reaches Bing up to a day later. A pull request can show
a false conflict on the decisions log until the next merge to main.

## To undo

Each workflow file says how in its header. In short: put `push:` and
`pull_request:` back under `on:` in wiring.yml and delete its three `if:`
lines; restore the `push:` trigger in indexnow.yml and the `pull_request:`
trigger in decisions-union-merge.yml.
