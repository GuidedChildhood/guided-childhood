# Review board: simple to follow, and it learns (30 November 2026)

Justin, 30 November 2026: "can we make the review board simple easy to follow
and let me know what it is all doing, and if it can be agentic, self learning,
constantly improving". On the plan: "yes go ahead, five headings, yes to draft
PRs".

## What it is not

It is not machine learning. It learns from its own track record, written down
in the repo, and read back at the start of every run.

## The build, in order (one PR: claude/review-board-learns)

1. **Five headings.** The twelve lenses fold into five a parent would recognise.
   A heading's score is the lowest whole number of its lenses' average, so a
   heading is ten only when every lens under it is ten.
   - Worth paying for: value above AI, will pay over AI, solves the problem
   - Easy to use: simple to use, UX expert
   - Keeps them coming back: keeps coming back
   - Found by parents: right audience, marketing, search
   - Business running: business running, competitor watch, AI and tools watch
2. **What the board did.** The run file carries `did` (up to eight plain lines:
   what it read, found, changed). The dashboard shows them under a plain top
   line: what it checked, what moved, which fixes landed and whether they moved
   anything.
3. **It checks its own advice.** Ingest records `fix_outcomes`: every task closed
   since the last run, and how the scores of the lenses it named moved.
4. **Lessons.** The chief of staff returns up to three `lessons` a run. Ingest
   keeps them on the run. `npm run review-board -- learnings` prints the last
   ten lessons, the fix outcomes of the last four runs and the tasks Justin
   dropped (never suggest these again). Phase 0 reads it first.
5. **Closes its own tasks.** `npm run review-board -- close-merged` reads the
   merges on origin/main since the last run and records `done` for any task id
   a merge names, with the merge as proof.
6. **Acts on one task.** After the run is saved, the routine builds Claude's
   top small task on its own branch and opens a DRAFT pull request. One a run,
   small only, never merges, never a migration, payments, lessons or outward
   copy, and the body names the task id so the merge closes it.

## Later, not in this PR

- Real family numbers on every score: needs the Supabase connector on the
  routine (Justin adds it; the health sweep already has it).
