# App check before they download (feature C)

**Status:** PR 1753, on top of 1746, 1748 and 1750. Not live until Justin merges all four.

## What it does, in a parent's words

"When my child asks for Roblox, I ask DiGi. It tells me the real risks at her age, the settings to change first, a plan in steps instead of a yes or no, and one line to add to our family agreement."

## The one problem it solves

"Everyone else has it." The ask arrives and the parent has a yes or a no to give and nothing in between.

## The real screens

| Screen | Route | Shot | Scene |
| --- | --- | --- | --- |
| The "Before they download an app" card | `/dashboard/digi` | `appcheck-roblox-1-before-mobile.png` | `appcheck-roblox` |
| The answer: risks, settings, stepped pathway | same | `appcheck-roblox-2-after-*.png` | `appcheck-roblox` |
| The agreement line and the guide link | same | `appcheck-roblox-3-more-*.png` | `appcheck-roblox` |
| The public guide the answer links to | `/is-roblox-safe` (and every `/is-<app>-safe`) | record live | |

Every setting in the example answer is one the Roblox guide lists (`lib/app-safety/apps.ts`, checked 22 November 2026). Any new example must be checked against that app's entry the same way.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| It answers from our own app guides | `lib/digi/app-check.ts`, `appCheckBlock` passes that app's entry from `lib/app-safety/apps.ts` |
| The guides are sourced at the maker or the rating body | every fact in `apps.ts` carries its source URL |
| It checks for recent changes | one `web_search` after the guide's check date, asked for in `appCheckBlock` |
| The risks are for your child's age | the age from the parent's words (`ageInText`) or the child's band |
| A plan in steps, never yes or no | `appCheckBlock`, **A stepped pathway** |
| One line for your agreement | `appCheckBlock`, **One line for your agreement** |
| 26 apps | `APPS` in `lib/app-safety/apps.ts`. Recount before you print a number |

## What must never be claimed

- That DiGi rates apps "safe" or "unsafe", or approves an app.
- Any app maker's endorsement, or a logo used as if they partner with us.
- A minimum age or setting not in that app's guide entry, or one the entry marks unconfirmed.
- That it covers every app. It covers the apps in the guide; for others it answers more generally.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real child's chat.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- DiGi never says yes or no, so no piece may say it does ("DiGi tells you if it's safe" is wrong on two counts).
- Who has it: members, and families in the four day trial with DiGi's daily limit (lib/config/trial.ts). Never say "free" about DiGi.
- To re-record any screen: `npm run dev`, then `npm run digi-safety-shots -- <scene>` (scripts/digi-safety-shots.mjs). The page is `/dev/digi-photo`, the real chat with made up family Alma, Stage 3. The script answers with a fixed made up reply, so nothing calls a model.
