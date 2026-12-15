# The weekly digest: counts that agree, a family subject, and a way through a long page (15 December 2026)

Justin, 15 December, after the test digests: the count and the left figure
disagreed, the email read like one child's with another's page in it, and
"if a large number outstanding should we give a plan and solution to 1 keep on
track and 2 encourage and show how and why to fix ... a haste free easy way to
keep up the tasks to gain passport ... proven in the way it works to solve a
real parent problem."

## What was found (root cause, shown to Justin first)

- The digest is per family by his 18 August rule: one email, one passport row
  per child. Rows are read per child; nothing crosses between children.
- "0 of 80 done" counts lessons, talks and the big check. The pace line's
  "left" counted lessons and talks only, so it said 79. The passport page had
  the same gap.
- The subject, heading and stage sentence named the lead child only, so a
  three child email read as one child's digest.
- "AI mastery and data rights" for Teo was data: that test account's Teo is 16.

## What is built

1. **One left count.** `pageLeft(count)` in lib/pathway/page-count.ts is
   total minus done, the same number the page prints. The digest and the
   passport page both read it, so "of 80" and "left" cannot disagree.
2. **A family email reads as one.** With two or more children the subject is
   "Your family's week on the pathway", the heading names them all, and the
   scripts sentence stops naming one child's stage. One child: unchanged.
3. **A way through a long page** (lib/pathway/catchup-plan.ts, pure, tested).
   Shown under a child's row only when the page is long: the pace is past its
   birthday or beyond one a week, or 20 or more are left with no clock. Never
   on a page that is on track, so it cannot become wallpaper.
   - This week: one lesson for the child (about ten minutes) and one talk for
     the parent (about two minutes), each named with its count left.
   - The honest shortcut: a talk counts once read to the end, and one that
     does not fit the family can be set aside in a tap and still counts.
   - How long: at one lesson a week, the lessons are done in N weeks.
   - Why: each page is taught before the freedom it covers arrives.

## Every claim has a proof path in the product

| The email says | The code that makes it true |
|---|---|
| A talk counts once you have read it | lib/pathway/script-status.ts, `read` |
| Set aside counts, and comes back later | `not_needed`, ScriptStatusButtons, 90 days |
| One lesson a week | lib/lessons/school-path.ts `newMissionAllowed` |
| Nothing expires, the stamp lands when you finish | lib/pathway/progress.ts `contentComplete` has no date |

No outcome is claimed for a child. No deadline is printed (pace.ts rule).

## What it does not do

- No new push or second email (17 October decision stands).
- No change to what earns a stamp.
- No bulk "set all aside" button. Sorting stays one talk at a time for now.

## Checks

Type check, the new test, the passport catch up test, wiring, AI tells, design
tells, founder voice review on the new copy, and the email rendered at phone
and desktop width for Justin to see before merge.
