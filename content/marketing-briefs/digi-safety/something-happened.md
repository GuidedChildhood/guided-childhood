# "Something happened" (feature B)

**Status:** PR 1750, on top of 1746 and 1748. Not live until Justin merges all three.

## What it does, in a parent's words

"On the worst night, I tap Something happened, pick what it is, and straight away I get the next ten minutes step by step and who to call. Then DiGi gives me the words for my child, and checks in the next day and a few days later."

## The one problem it solves

The panic. A parent who has just learned someone is threatening their child does not know whether to delete, reply, pay or call someone, and most of the instincts are wrong.

## The real screens

| Screen | Route | Shot | Scene |
| --- | --- | --- | --- |
| The Something happened card, open on its five choices | `/dashboard/digi` | `happened-sextortion-1-before-mobile.png` | `happened-sextortion` |
| The next ten minutes | same | `happened-sextortion-2-after-*.png` | `happened-sextortion` |
| Where to report, and DiGi's words for the child | same | `happened-sextortion-3-more-*.png` | `happened-sextortion` |

Prefer the bullying or stranger situations for public posts (`bullying`, `stranger` keys in `lib/digi/incident.ts`; add a scene to the shots script). The sextortion screen is accurate but heavy for a feed; use it only in a considered piece.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| The first ten minutes, step by step | `lib/digi/incident.ts`, `INCIDENTS[...].steps`, sent before DiGi says anything (`incidentOpener`) |
| The same steps every time | the steps are fixed text, not written by the model; `lib/digi/incident.test.ts` |
| From the official UK advice | NCA sextortion advice and UKCIS guidance, quoted in PR 1750 |
| The right UK numbers and links | `lib/digi/uk-routes.ts`, each with where it was checked on 28 November 2026 |
| Checks in the next day and a few days later | `incidentFollowups`, days 1 and 3, booked in `route.ts` |
| Five situations | explicit content, asked for photos, threats to share images, bullying, a stranger |

## What must never be claimed

- That DiGi reports anything, contacts the police or gets images removed. It points to the routes; the family acts.
- That it is a crisis line or an emergency service. The chat footer says so: "DiGi is a guide, not a crisis line."
- Any outcome ("stops sextortion", "keeps your child safe").
- Any statistic about sextortion or bullying unless it comes through the evidence skills with a source.
- Papyrus or HOPELINE247. Closed since September 2026.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real child's chat.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- DiGi never says yes or no, so no piece may say it does ("DiGi tells you if it's safe" is wrong on two counts).
- Who has it: members, and families in the four day trial with DiGi's daily limit (lib/config/trial.ts). Never say "free" about DiGi.
- To re-record any screen: `npm run dev`, then `npm run digi-safety-shots -- <scene>` (scripts/digi-safety-shots.mjs). The page is `/dev/digi-photo`, the real chat with made up family Alma, Stage 3. The script answers with a fixed made up reply, so nothing calls a model.
