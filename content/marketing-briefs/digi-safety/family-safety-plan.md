# The family online safety plan (feature E)

**Status:** PR 1772, migration 419 (applied live 1 December 2026). Live once PR 1772 is merged.

## What it does, in a parent's words

"There's one page for each of my kids that shows where we are: which screens are set up, the apps we checked before she got them, the conversations we've had, the lessons she's done, and the one thing to do next. It fills itself in as we go, and I printed it for the fridge."

## The one problem it solves

"I've done bits and pieces, but I have no idea if I've covered everything, or what comes next." Parents do the work in scraps and never see it add up.

## The real screens

| Screen | Route | Shot | Made up data |
| --- | --- | --- | --- |
| The plan, part way along | `/dashboard/safety-plan?child=` | `plan-1-plan-*.png` | `/dev/safety-plan` |
| The same plan at 150 percent text | same | `plan-1-plan-large-text-mobile.png` | |
| The empty plan: one first step | same, a new family | `plan-2-empty-*.png` | `/dev/safety-plan?empty=1` |
| The fridge copy | `/dashboard/safety-plan/print` | `plan-3-print-*.png`, `plan-3-print-a4.pdf` | `/dev/safety-plan?print=1` |
| The way in, under the passport | `/dashboard/pathway` | record live | |
| The link at the end of a set up walk | `/dashboard/devices/setup/<key>` | `setup-4-end-*.png` | `/dev/setup-walk` |

The made up family is Alma, 9, Builder stage, with an iPad set up, a Switch part way, the living room TV agreed, two apps checked and two conversations tried.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| One page per child | `/dashboard/safety-plan?child=`, read for the child in view (`lib/safety-plan/load.ts`) |
| It fills itself in, nothing to type | every part is read from rows the product already writes (`loadSafetyPlan`): `family_devices`, `device_setup_progress`, `device_setup_walks`, `child_app_checks`, `script_completions`, `lesson_completions`, `family_agreements`, `passport_pages` |
| The apps you checked with DiGi | the DiGi route writes `child_app_checks` when an app check fires (migration 419) |
| The settings you set up | the Set it up with me walks (feature D) |
| The one next step | `nextStep` in `lib/safety-plan/plan.ts`, unit tested in `plan.test.ts` |
| On the way to sixteen, tied to the passport | `stageStates` reads stamps from `passport_pages`; a stamp shows only when one is stored |
| Never a score | no percentage or total out of anything; `plan.test.ts` fails a step that carries one |
| Print it for the fridge | `/dashboard/safety-plan/print`, one A4 page (checked as a PDF) |

## What must never be claimed

- That a finished plan means a child is safe online. It records what the family has done, nothing more.
- A score, a rating, a percentage or a "safety level" for a child or a family. There is none, on purpose.
- That it watches the child, reads their messages or tracks their apps. The apps listed are the ones the parent checked with DiGi, nothing the child did.
- That it is complete for every family. It shows what is in the product: the walks, the app guide, the scripts, the lessons.
- Any comparison with other families. It never compares.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real family's plan.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- The fridge copy is the strongest visual: a real printed sheet on a real fridge is a photo Justin can take; never a mock up presented as a real family's.
- Check `lib/access.ts` before saying who can open the plan.
- To re-record: `npm run dev`, then `node scripts/safety-plan-shots.mjs` (set `BASE_URL`, and `CHROMIUM_PATH` if the pinned Playwright has no browser).
