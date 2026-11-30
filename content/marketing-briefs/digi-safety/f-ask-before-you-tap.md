# "Ask before you tap" (feature F)

**Status:** PR 1770 (migration 412). Not live until Justin merges it and the migration has run.

## What it does, in a parent's words

"When something feels off, my child opens their own app, taps the worry that fits, like 'someone wants a photo', and their Planet Friend tells them what to do in words for their age: you are not in trouble, stop replying, do not send anything, keep it, tell a grown up now. Then there is one big button, Tell my grown up, and my phone buzzes with what they picked, so I know to go and find them."

## The one problem it solves

The gap between the moment and the telling. A child who is messaged by a stranger or asked for a photo has to decide, alone and fast, whether to reply, and whether telling will get them in trouble. Most say nothing, and a parent hears about it much later, if at all. This puts the right first steps and the way to tell in the child's hand at that moment, starting with the one line they most need: you are not in trouble.

## The real screens

All recorded from the dev fixture with a made up child (Jonny), no database, the answers read from the migration itself. Folder: `content/marketing-briefs/digi-safety/shots/`.

| Screen | Route | Shot | Fixture |
| --- | --- | --- | --- |
| The tile on the child's home | `/k/[token]` | `ask-home-tile-mobile.png` | `/dev/kid-home` |
| The six worries, Builder (8 to 10, Bloop) | `/k/[token]/check` | `ask-list-builder-mobile.png`, `ask-list-builder-tablet.png` | `/dev/ask-before-tap?stage=builder` |
| Someone wants a photo, Explorer (11 to 13, Orbit) | same | `ask-photo-explorer-mobile.png`, `ask-photo-explorer-desktop.png` | `?stage=explorer&open=photo` |
| After Tell my grown up | same | `ask-photo-explorer-told-mobile.png` | `?stage=explorer&open=photo&told=1` |
| The same worry for a 4 to 7 year old (Pebble) | same | `ask-photo-foundation-mobile.png` | `?stage=foundation&open=photo` |
| A stranger messaged me, Shaper (Nova) | same | `ask-stranger-shaper-mobile.png` | `?stage=shaper&open=stranger` |
| Should I download this? (a check, never a yes or no) | same | `ask-download-builder-mobile.png` | `?stage=builder&open=download` |

For a public feed, lead with the six worries list, the download check or the scam check. The photo screen is accurate and calm, and it is the strongest proof of the care, but use it in a considered piece, not as a scroll stopper.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| Six worries a child can check in the moment | `lib/kid/ask-before-tap.ts` `SITUATION_KEYS`; `app/k/[token]/check` |
| Answers written for each age, in their Planet Friend's voice | 30 rows in `supabase/migrations/412_ask_before_you_tap.sql`, one per stage per worry; the Friend from `lib/content/stage-characters.ts` |
| Reviewed, fixed answers, not an AI chat | the page reads `ask_before_tap_answers`; there is no text box and no model call anywhere in the feature |
| Always "you are not in trouble" on photos, strangers and unkind messages | the photo rule, `PHOTO_RULE_LINES`; `lib/kid/ask-before-tap.test.ts` fails if any row breaks it, and `stepsWithRule` puts a missing line back |
| Childline and Report Remove where they belong | `helpLinesFor`; numbers from `lib/digi/uk-routes.ts`, checked 28 November 2026, Report Remove rechecked on the IWF page 30 November 2026 |
| One tap tells the grown up | `POST /api/kid/ask-before-tap` pushes the parent and leads their bell and Home (`lib/notifications/collect.ts`, `components/home/HomeLive.tsx`) |
| The parent gets help with what to do next | the alert opens DiGi; for a photo or a stranger, the Something happened playbook (feature B), held by the test |
| Keeps almost nothing | only which worry and when, only if they tap Tell; only their parent sees it; deleted after 30 days (migration 412 header, privacy policy, the child's What my grown up can see note) |
| Never says yes or no about an app | the download answers are a check to do together; the test rejects allow or deny wording |

## What must never be claimed

- **That it monitors, reads, scans or sees the child's messages, photos or apps.** It sees nothing. The child chooses to open it and chooses to tell. The parent learns only which of six worries they picked, and only if the child taps Tell my grown up. "Know what your child is seeing online" is wrong.
- That it detects scams, strangers or grooming. The child decides something feels off; the app helps with what to do.
- That it is an AI chat for children, or that DiGi talks to the child. The answers are fixed, written and reviewed words.
- That it reports anything, contacts the police, or gets images removed. It points to Childline and Report Remove; the young person or the family acts.
- That it is a crisis line or replaces Childline.
- Any outcome ("keeps your child safe", "stops sextortion", "children tell more").
- Any statistic about children being asked for images, unless it comes through the evidence skills with a source.
- That the child is anonymous to the parent. The parent sees which worry and when; the child's own privacy note tells them so.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from `/dev/ask-before-tap` with made up data. Never draw an invented screen, never a synthetic parent or child, never a real child's chat.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- Never shame and never scare, in the post as in the product. No "would your child know what to do?" fear hooks.
- Who has it: every family that has set up their child's app. It is not behind the paywall, on purpose, because a safety step should not depend on a subscription. Say "in your child's app", never "free forever".
- To re-record: `npm run dev`, open `/dev/ask-before-tap` with the query strings above at iPhone 13 size (Playwright `devices['iPhone 13']`).
