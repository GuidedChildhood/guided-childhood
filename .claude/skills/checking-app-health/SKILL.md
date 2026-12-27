---
name: checking-app-health
description: Check whether the live Guided Childhood app is working, secure and up to its data promises, daily, weekly or after a problem. Use for the health sweep, "is anything broken", "are we live", emails not arriving, a migration not applied, a security check or the monthly compliance check. Reads only and never applies a fix on its own.
---

# Checking app health

Things break quietly. A dead job writes no error, so look for what should have happened and didn't.

## Pick the check

| Asked | Do |
| --- | --- |
| "Is anything broken?" | Daily |
| After a deploy | Daily, plus try the thing that changed |
| "Are we secure?" | Security |
| Monthly, or "are we compliant?" | Data promises |

## Daily

1. Read `lib/ops/health.ts` from the main branch on GitHub. It names the settings and jobs that matter.
2. Jobs: last run against when it should have run. Late is a finding even with no error.
3. Database changes: `plans/review-board/routines/health-sweep-migrations.md`, step by step.
4. Live site: home, stage check, sign in, the child view, the schools site. Look, on a phone size.
5. Email: has each kind gone out when it should have? Count only, never read addresses.
6. New errors since yesterday, grouped by cause.
7. The nightly guards: the newest scheduled run of the Wiring workflow (`gh api "repos/GuidedChildhood/guided-childhood/actions/workflows/wiring.yml/runs?event=schedule&per_page=1"`). Red or missing is a finding. Once the repo is private nothing else looks at main after a merge, and GitHub may email the failure to nobody who reads it.

## Security

Supabase security advisors, then the scan and the data checks in checking-ai-built-apps if it is installed. A list from a
scanner is places to look. Confirm each one before reporting it. Check that costly AI routes have a limit for each person as well as a limit for each answer.

## Data promises

Compare what the privacy notice says with what the code does: what is collected, who receives it, how long it's kept, whether
delete really deletes. Start from `plans/go-live-safety-checklist.md` and `GDC_SCHOOLS_2026_COMPLIANCE_AUDIT.md`, and check each open item against today's code, because both are dated.
Child wellbeing answers are special category data. Say what was checked, and never write "compliant".

## Report

> **Working or not:** [one line]
> **Fix today:** [what, who it affects, since when, the next step]
> **Watch:** [one or two]
> **Couldn't check:** [what, why]

A check that couldn't run is unknown, never clean. Nothing wrong? One line.

## Never

- Apply a migration, change a setting, restart a job or delete anything. Name it and stop.
- Read or copy a family's data. Count rows.
- Print a key.

If real data may have been seen by the wrong person, tell Justin at once. The law can give 72 hours to report it.
