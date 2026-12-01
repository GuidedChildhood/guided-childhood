# Set it up with me (feature D)

**Status:** PR 1769, migration 413 (applied live 1 December 2026). Live once PR 1769 is merged.

## What it does, in a parent's words

"I got the new Switch out of the box and DiGi walked me through the parental controls one step at a time. It showed me exactly what to tap, picked the right setting for her age, and even reminded me our agreement says screens off at half seven, so I set the bedtime to match. Three weeks later it asked how it was holding up."

## The one problem it solves

"I know I should set up the controls, but every menu is different, the guides online are out of date, and I give up halfway." Nobody tells a parent what to tap on the device in their hand, for the child they actually have.

## The real screens

| Screen | Route | Shot | Made up data |
| --- | --- | --- | --- |
| The start: what you need, how long | `/dashboard/devices/setup/<key>` | `setup-1-intro-*.png` | `/dev/setup-walk` |
| One step: the exact path, numbered | same | `setup-2-step-*.png` | `/dev/setup-walk`, tap Start |
| A step that keeps the family agreement | same | `setup-3-agreement-*.png` | step 5 of the iPad walk |
| The same step at 150 percent text | same | `setup-3-agreement-large-text-mobile.png` | |
| Done: every step, what the settings do not do, DiGi checks back | same | `setup-4-end-*.png` | |
| The recheck after a big update (iOS 27) | same | `setup-5-recheck-*.png` | `/dev/setup-walk?p=iphone&done=1` |
| Broadband: pick your provider | `/dashboard/devices/setup/home_broadband` | `setup-6-broadband-*.png` | `/dev/setup-walk?p=home_broadband` |
| The way in, on each device row | `/dashboard/devices` | record live | |
| Asking DiGi "help me set up the Switch" | `/dashboard/digi` | record live | |

The made up family is Alma, 9, with Alma's iPad and an agreement that says screens off by 7.30pm. Nothing is saved and nothing calls a model.

## Proof path for every claim

| Claim | Where it is true |
| --- | --- |
| It walks you through, one step per screen | `components/devices/SetupWalk.tsx`, one step rendered at a time |
| The exact menu path, from the maker's own help page | every step in `lib/setup-with-me/verified.ts` and `from-guide.ts` carries `sourceUrl` and `checked`; `setup.test.ts` fails a step with no source or a source off the maker's site |
| Ten walks: iPhone and iPad, Android, Switch, Xbox, PlayStation, broadband (BT, Sky, Virgin Media, TalkTalk), Roblox, YouTube, TikTok, Snapchat | `PLATFORMS` in `lib/setup-with-me/walk.ts`. Recount before you print a number |
| Matched to your child's age | `stepsFor(platform, band)`; steps carry `bands` and `byBand` |
| It uses your family agreement | `agreementLine` quotes the family's own words; it never invents a rule |
| Never lock everything | every step has "Not for us yet"; a walk of only skips is recorded as agreed, never as done (`finishStatus`) |
| It saves as you go, per device | `device_setup_walks`, migration 413 |
| It counts on the passport | finishing writes the existing `device_setup_progress` row (`app/api/devices/walk/route.ts`) |
| DiGi checks back a few weeks later | `followupForWalk`, 21 days, written to `digi_followups` |
| DiGi offers when you add a device | `offerForNewDevice`, written to `digi_prompts` by `app/api/devices/family/route.ts` |
| It offers a recheck after a big update | `recheckDue` and `MAJOR_UPDATES` (iOS 27, 14 September 2026, Apple's security releases page) |
| Up to date with iOS 27 | the iPhone steps use Apple's October 2026 en-gb pages: Screen Time Schedule, Time Allowances, Allowed Contacts |

## What must never be claimed

- That it makes a child safe, or that the settings catch everything. Every walk ends on what the settings do not do.
- That it locks everything down, or that it is parental control software. We are not parental controls; we help the parent use the ones they already have.
- Any maker's endorsement, or a logo used as if Apple, Google, Nintendo, Microsoft, Sony or a broadband provider partners with us.
- That it covers every device or every provider. It covers the walks listed above; Xbox covers Microsoft's family website steps only (screen time and spending), not the Xbox app's age filters or chat.
- That the paths can never go out of date. They are checked on a date shown under every step, and rechecked when a maker ships a big update.
- That it monitors the child or reads their messages. It does neither.

## Rules for anything made from this brief

- Every piece ends at the stage check: *What stage is your child? Three questions, no sign up.* Every button and link goes to `/starter-pack`.
- Show the real screen from the shots folder, or record a new one from the dev page with made up data. Never draw an invented screen, never a synthetic parent, never a real child's device.
- Never show a maker's real interface as ours. The walk shows the words to tap, not a copy of their screens.
- No dashes in any copy. Justin's voice for his posts, the family voice for the family account. Run founder-voice-review before anything leaves.
- Who has it: the walk lives on the devices page and uses no DiGi message; the chat answer is DiGi, with its daily limit for families in the four day trial (lib/config/trial.ts). Check `lib/access.ts` before saying who can open the devices page. Never say "free" about DiGi.
- To re-record: `npm run dev`, then `node scripts/setup-walk-shots.mjs` (set `BASE_URL`, and `CHROMIUM_PATH` if the pinned Playwright has no browser).
