---
name: improving-sign-up
description: Improve how a parent goes from landing on Guided Childhood to signing up, using it on a second day and paying. Use when Justin says onboarding, the first page, homepage, stage check, starter pack, sign up, trial, pricing page, funnel, nobody is signing up or they join and vanish. Reads the real numbers first, changes one leak at a time, and says in advance what would prove it worked.
---

# Improving sign up

This has been rebuilt many times. The way to stop going round in circles is to fix the biggest leak, set the test before building, and leave it alone until the number is in.

## Read first

1. The newest plan for the step in question. `plans/2026-12-22-first-page-plan.md` for the first screen, `plans/2026-12-22-onboarding-value-first-plan.md` for what follows,
   `plans/2026-11-27-activation-and-funnel-plan.md` for the leaks, `plans/2026-12-17-homepage-finish-plan.md` for the homepage.
2. The latest decisions on it in `plans/decisions.md`. Something already tried and dropped needs a new reason to come back.
3. The counts in PostHog for real phones. Automated visits have distorted desktop before.

## The steps, in order

| Step | The question |
| --- | --- |
| Lands on a page | Does it reach the stage check? |
| First screen | Do they tap an age? |
| Plan shown | Did they get something useful before we asked for anything? |
| Save | Do they make an account? |
| First evening | Do they answer how it went? |
| Second day | Do they come back? |
| Free days end | Do they pay? |

Write the count beside each. Fix the first big drop, not the easiest screen.

## The run

```
- [ ] Counts for each step, with the dates and the number of people
- [ ] A test already running here? Then wait, or say what it would spoil
- [ ] One leak chosen, one reason, one change
- [ ] Pass mark, sample size and end date written in the plan before building
- [ ] Mobbin and best practice looked at, and sellers' claims marked as weak
- [ ] Built with building-app-features and frontend-design
- [ ] Checked at 375 wide with webapp-testing, as a new parent and a returning one
- [ ] npm run starter-order-guard, first-days-road-test, stage-check-guard, price-guard, checkout-test
- [ ] A date in the plan to read the result
```

## What we hold to

Value before the ask. One question on a screen. No made up urgency, no hidden price, no guilt. A returning parent always sees a sign in link.
With small numbers, say the count and not a percentage alone, because three people out of ten is not a finding.
