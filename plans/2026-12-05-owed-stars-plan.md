# Owed stars: screen time is always paid for

Justin, 5 December 2026: "timer does not seem to deduct time used when timer
runs", extending time "goes into debt amount", and a child's ask can "run as
a debt amount for future jobs".

## What was wrong

Teo's 30 minutes on the Smart TV on 3 December ran as a gift: no stars taken,
six stars "owed", and the very next approved job marked the whole debt
settled (migration 080, "a gesture, never a ledger"). So the balance never
moved. A yes to an ask the stars could not cover gave the rest away the same
way. And an early stop on such a block could charge more stars than the
start had.

## The rule now

Screen time always costs stars. What the stars cannot cover is owed, and each
approved job pays its own stars towards the oldest debt before anything is
spendable again. Never a refusal, never a punishment: the block still starts.

## Built (migration 429)

- `lib/quests/debt.ts`: the rules, tested in `scripts/check-owed-stars.mjs`.
- Approvals (tap, child tick, chart photo) pay owed stars and say so to the child.
- The bank counts a repayment against this week.
- Gift, a short yes, and the new Add time on a running timer all write a debt tied to the block; stopping early owes only the minutes used.
- Parent's running timer: Add time buttons. Child's countdown follows a block that got longer.

## Not built here

Notifications (no child device has them on, see the report), a "jobs first"
reply to an ask, and a usage record screen.
