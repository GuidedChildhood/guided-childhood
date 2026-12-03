# The day sheet: one day at a time, for a child who cannot read yet

Justin, 3 December 2026, after seeing two mock ups: "Build best option you
think works the best based on deep research."

## What is built

A third chart style, `day`, beside `standard` and `picture`
(children.chart_style, migration 428 widens the check).

- One A4 sheet, "Teo's day": a sun, a school bag and a moon down the side, one
  row per job with its drawing, big words and one circle. A butter bar after
  the home from school jobs says screens come next, which is the rule the
  timer already enforces.
- No week grid, no stars to cut out. Pop it in a plastic wallet, wipe it,
  use it again tomorrow.
- A job that is not due every day carries a small tag (School days,
  Weekends, or the days).
- The photo still does everything: the reader is told about both layouts and
  says which it sees, a day sheet's filled circles become today's ticks, and
  they go through the same confirm and /api/quests/approve path. So Quests,
  the child's app and the passport update exactly as before.
- The switch sits under "Big pictures" on the Jobs and star chart page.

## Why this one

The list beat the tile grid: bigger words, one reading direction, and rows are
what the photo reader already handles. Evidence, honestly: picture schedules
are well studied for autistic children; for typically developing young
children it is guidance, not trials. Nothing on the sheet or in the app claims
an outcome.

## Not built

Short labels (titles already fit on two lines), a parent's own photos, a peg
feature (a peg is a peg).

## Checks

`node scripts/check-after-school.mjs`, tsc, design tells, hex ratchet, and the
sheet screenshotted at A4 with Teo's real jobs, a long list and a short one.
