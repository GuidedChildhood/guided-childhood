# One screen time button, on both apps (7 December 2026)

Justin: "a prominent use screen time timer button on child app and parents, wired into time
available, starts the timer when pressed on both apps; if no time, how to earn it or request
debt time with parent ok; the app reminds them to bring this back to positive. Super simple,
prominent, can drive a lot from there."

## What already exists (so nothing is built twice)
- Child: the ask page (/k/[token]/ask), the timer, My time card under the day's jobs.
- Parent: the timer page (/dashboard/quests/timer) with start, approve and add time.
- Owed stars ledger (migration 429): a yes without enough stars is owed, and the next jobs pay it back first.
- Gap: neither Home opens with it. The child's owed stars only show on the jobs page. An empty
  bank says "you can still ask" but not how to earn or that it is paid back.

## Build
1. Child home, top of Today: one full width button. Timer running: Back to my timer. Minutes
   ready: Use my screen time, N min ready. None: Ask for screen time, with the first job that
   would earn some. Owed stars: one line, N stars to pay back, each job pays some back.
2. Parent home, under the now slot: one row for the chosen child from /api/quests/time/active.
   Start screen time (goes to the timer page on that child), minutes ready, or what earns it,
   and what is owed.
3. Ask page copy when the bank is empty or short: how to earn, and that a yes is paid back with the next jobs.

No migration. No new API. Reference: Mobbin balance screens (Lightyear, Venmo, Wealthfront):
the number, then one full width action directly under it.
