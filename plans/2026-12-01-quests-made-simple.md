# Quests made simple: see what needs doing, build the chart, break homework down

Justin, 1 December 2026 (goal for the session): on Quests a parent should see
from the start what needs doing: agree, nudge, add jobs, print, update from the
fridge. The chart should be simple to build, update itself from the child's
ticks or the fridge photo, keep jobs in a sensible order, tell daily jobs
(teeth, shoes away) from longer ones (rooms checked, a project), let homework
be broken down (reading record, maths, spelling), and stay wired to the child's
app and the passport.

## What the review found (read only audit, 1 December)

The loop already works: add, child ticks, parent agrees, stars, timer, fridge
photo without double counting, reminders. The gaps are about SEEING and
SETTING, not plumbing:

1. Quests has a status board, a gate banner, shortcuts and a settings list, but
   no single "today" answer to "what do I do now".
2. A job can carry up to five steps (migration 224, shown in the child's app),
   but since PR 1795 the page parents use has no way to set them.
3. A job is school days, every day or weekends. There is no "Saturday only" or
   "Tuesday and Thursday" on the chart page, though schedule_days exists.
4. Jobs do not show on the passport.

## Build

- A. `QuestsToday`: one card at the top of Quests, at most five rows, each one
  line and one button: ticks waiting for a yes (Agree), jobs left today per
  child (Nudge), a child with no jobs (Add jobs), this week's chart (Print),
  Sunday (Snap the fridge). "All caught up" when empty. Reads /api/quests.
- B. Steps on the chart page: "Break it into steps" in a row's settings, up to
  five, with one tap homework steps. PATCH /api/quests already takes `steps`.
- C. Days on the chart page: a Mon to Sun picker in a row's settings, saved as
  `schedule_days`, so a weekly or twice weekly job is one tap.
- D. Passport: this week's jobs done on the child's passport, read only.

No migration. Never allow or deny; no dashes in copy; Mobbin references already
gathered this session (GoHenry tasks, Jomo's picker, Stoic, monday.com tiles).
