# Requirement checker data

Inputs for the free schools Requirement checker (`schools.guidedchildhood.com/check`).
Plan: `plans/week-of-2026-11-30-requirement-checker-plan.md`.

| File | What it is | Loaded by |
|---|---|---|
| `requirements-register.csv` | The research register, 54 rows, each read on a primary source on 30 November 2026. Kept exactly as written. | `npm run checker:import-register` |
| `register-overrides.json` | Every editorial choice that turns a CSV row into a checklist line: topic, applies_to tokens, date wording, held rows, and the toolkit corrections. | the same |
| `ofsted-mi-latest-2026-10-31-five-las.csv` | Ofsted's monthly management information, latest inspections as at 31 October 2026, filtered to the five launch LAs (697 schools). Every column as Ofsted publishes it. | `npm run checker:import-ofsted` |

Both imports are dry runs unless given `--sql=<file>` or `--apply`. After the first
register import the database is the source of truth.

Contains public sector information licensed under the Open Government Licence v3.0.
No personal data: the MI file carries no names of staff.
