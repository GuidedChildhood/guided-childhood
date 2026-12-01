# Requirement checker: Phase 0 and Phase 1 (MVP) plan

Week of 30 November 2026. Schools lane. Full spec: `plans/week-of-2026-11-30-requirement-checker-spec.md`
(copied verbatim from the schools-ofsted research folder, 30 Nov 2026).

## Justin's decisions (section 13 of the spec), 1 December 2026

1. Previous framework schools: date, inspection type and report link only. No old single word grade.
2. Launch region: the five LAs (North Somerset, Bristol, Bath and North East Somerset, Somerset, South Gloucestershire).
3. Address: `schools.guidedchildhood.com/check`, beside the pilot.
4. Update emails (Phase 3): monthly digest only, matching the consent line "about once a month at most".
5. Parent "tell me when the rules change" sign up: wait until Phase 4.

## Claimed

- Migration **421** (411 to 420 are taken or skipped by other open PRs on 1 Dec; claimed 419 first, then PR 1772 renumbered onto 419, so this moved to 421 rather than contest it).
- Paths: `schools/app/check/**`, `schools/lib/checker/**`, `scripts/schools-data/**`,
  `scripts/check-requirements-register.mjs`, `lib/checker/**`, `app/api/checker/**`,
  the checker branch of `app/api/cron/invoice-requests`, `config/schools-checker.json`,
  `data/schools-checker/**`.
- Stays out of PR 1771's files (`content/packs/2026-11-30-schools-ofsted-series/`).

## Build (Phase 1 only: no AI, no monitoring)

1. **Migration 421**: `schools.school_directory`, `schools.ofsted_inspections`, view
   `schools.school_latest_inspection`, `schools.search_schools()`, `schools.requirements`,
   `schools.requirement_versions`, `schools.checker_requests`, `schools.rules_subscribers`.
   RLS on, no anon or authenticated policies, service role only.
2. **Data in the repo** (`data/schools-checker/`): the register CSV, the five LA school list
   and the Ofsted rows for those schools only (public OGL data, no personal fields).
3. **Import scripts** (`scripts/schools-data/`, dry run by default): directory, Ofsted MI
   (both frameworks, predecessor flag), register (status mapping below, low confidence rows
   imported not public).
4. **Register status mapping**: statutory with a fixed date → `in_force` / `in_force_from`
   (by date); statutory TBC → `in_force_from` with no date and the source wording kept in
   `effective_note`; guidance → `statutory_guidance` only where the row is a statutory
   guidance document, otherwise `non_statutory`; expected → `non_statutory` with Ofsted
   wording; proposed → `announced_not_law` or `consultation`. The source status word is
   kept in `source_status`.
5. **Schools pages**: `/check` (search, region note), `/check/[urn]` (school, neutral
   Ofsted panel, grouped checklist, self ticks in localStorage, print, email form, pilot
   link), `/check/confirmed`, `/check/stopped`. `noindex` on school pages; `/check` in the
   sitemap; school pages never.
6. **Letterbox**: server action inserts into `schools.checker_requests` only. The parent app
   `invoice-requests` cron drains it: PDF (pdf-lib) by transactional email, confirm email
   only when ticked; `/api/checker/confirm` and `/api/checker/stop` with HMAC tokens; the
   Mailchimp tag only after confirm.
7. **Guards**: `scripts/check-requirements-register.mjs` (banned claims, sources, no dashes
   in public fields, known tokens); wiring check rule that the schools app only inserts into
   `checker_requests` and never reads `rules_subscribers`; unit tests for the `applies_to`
   engine and the MI parser.
8. **Verify**: Playwright screenshots at 375 px and desktop, every button tapped; review.md.

## Not in this build

Rules watch, AI triage, founder approval page, `/check/changes` content beyond an empty
log, notifications, `/hub/rules`, parent pages. Phases 2 to 4 of the spec.

## Before launch (Justin)

ICO registration; Mailchimp schools audience open and click tracking off; hand check five
local schools' Ofsted panels against Ofsted's site; approve the five low confidence register
rows (PHONE-04, U16-01, U16-03, CWSA-04, PARENT-02) before they show.

## What was built (1 December 2026)

As planned, with these differences, each for a reason:

- **One Ofsted file, not two.** The monthly MI file (31 October 2026) carries the directory fields and both frameworks, and is newer than the report card file, so `import-ofsted-mi.mjs` loads both tables and no separate report card importer was needed. GIAS (town names, weekly refresh) moves to Phase 2: search finds a school by name or postcode, not yet by town.
- **A status the spec did not list:** `inspection_framework`, for what Ofsted says inspectors look at, which is neither law nor guidance. RSHE, KCSIE and phone rows show as "Statutory guidance" rather than "In force", because the duty is "have regard to".
- **A second letterbox kind:** `area_waitlist`, for a school outside the five LAs (spec 2.1). Justin replies by hand.
- **Mailchimp off by default** for checker subscribers (`CHECKER_MAILCHIMP_TAG`). The list of record is `schools.rules_subscribers`.
- **The emailed PDF carries no Ofsted outcome.** It gets forwarded; the panel stays on the page.
- **Justin's daily note** goes in the 07:00 London quarter hour of the existing 15 minute cron, not a new cron.
- **Held rows, decided by Justin on 1 December 2026:** U16-01 (the ban, expected spring 2027) is public; PHONE-04, U16-03, CWSA-04 and PARENT-02 stay hidden. A low confidence row can only go public with an `approved` line in the overrides; the guard refuses it otherwise.
