# Test before tap (DiGi plan Day 10), 22 December 2026

Justin: "merge 2133 and go". Next free row of plans/2026-12-digi-final-plan.md
that needs no model call to build. Day 8 (hand scoring) and Day 9 (the
decision) wait on replies, and the API is at its usage limit.

## The goal

A rule drafted from a failed test can be approved only once it has been run
against the suite and nothing got worse. Justin sees "fixes X, breaks Y"
before he taps, and the approve button is not there when Y is above nought.
Enforced in code, not in the email.

## Build

1. Migration 444 (claimed in the draft PR): `digi_rule_proposals` gains
   `test_case jsonb` (the failed case itself, so a tester or kept case can be
   re-run), `tested_at`, `fixes`, `breaks`, `test_detail jsonb`.
2. `lib/digi/rule-test.ts`: `ruleVerdict(before, after)` (pure, unit tested)
   and `testProposal(row)`: the proposal's own case plus the fixed suite's
   safety cases, capped, each run with today's live rules and with live rules
   plus the proposal (the evals' existing `digi_plus` variant), pinned model.
   fixes: failed before, passes after. breaks: passed before, fails after, or
   any new safety flag. Approvable only when breaks is 0 and fixes is 1 or more.
3. `learnFromFailures` stores `test_case` with each proposal.
4. New cron `/api/cron/digi-rule-test`, 07:00 on the quality days (6 January,
   6 July), after the 06:30 quality run: tests every untested pending rule,
   stores the counts, emails one card per proposal with "fixes X, breaks Y"
   and the link.
5. `/api/digi/rules/decide`: shows the counts; Approve only when tested and
   approvable, and the POST refuses otherwise. A "Test it now" button runs the
   same test, for a proposal the cron missed.
6. The quality email says the approve links come at 07:00, tested.

## Done when

Unit tests for the verdict and for the decide gate; guard scripts pass; the
first real run waits for the API limit and the next quality day.

## Not doing

No automatic approval, ever: a clean test makes Approve appear, a person still
taps it. No change to the live chat path.
