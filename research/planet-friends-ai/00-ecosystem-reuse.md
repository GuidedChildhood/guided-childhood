# What we already have, and what a Planet Friends toy can reuse

Checked against the repo on 7 December 2026 (branch from main `c342b1c8e`).
File paths are real. The growth engine paths are under
`~/guided-childhood-growth-engine`.

## The headline

Most of what a routines toy needs already exists on the server: routine
packs, jobs, parent approval, stars, protected windows, quiet hours, streaks,
Friend unlocks, character voices and erasure. What does not exist is a device
identity, an audio library, and permission for a model to talk to a child.

## Reuse as it is

| Need on the toy | What exists | Where |
|---|---|---|
| Spoken routine checklists | Routine packs: school morning, after school, dinner, bedtime, weekend reset, holiday, with steps, stars and schedules | `lib/quests/routines.ts` (`ROUTINE_PACKS`) |
| Jobs and chores | Job templates; play jobs earn the same stars as chores | `lib/quests/templates.ts`, `lib/quests/job-guide.ts`, `job-load.ts` |
| Parent confirmed achievements | Approval route lands the stars and fires the streak celebration | `app/api/quests/approve/route.ts`, `lib/kid/jobs-step.ts` |
| Reward chart | Weekly star bank, computed on the server | `lib/quests/bank.ts` |
| Stay quiet at bedtime and school | Protected windows; child quiet hours 19:00 to 07:00 London, enforced in the sender; two nudges a day cap | `lib/quests/time-tiers.ts`, `lib/push/quiet-hours.ts`, `lib/push/nudge-cap.ts` |
| Earning the plush in the story | Streak currency and Friend unlocks: Pebble at 2 days, Bloop at 10 | `lib/pathway/streak-unlock.ts` (`FRIEND_STREAKS`) |
| The Friends' own rules | Planet Friends state machines as pure functions: starlight, rests (the pod, real sunshine, the slow orbit), the night; flagged off | `lib/planet/logic.ts`, `lib/planet/flag.ts`, `plans/planet-friends-architecture.md` |
| Safe answers to a worried child | Six reviewed situations (scam, photo, stranger, mean, upset, download) | `lib/kid/ask-before-tap.ts`, migration 412 |
| Help me tell my grown up | Child to parent cards in the child's voice | migration 163 (`child_scripts`, `tell_a_parent_cards`) |
| Character identity | Pebble and Bloop data, intro and unlock lines, art, behaviour bible | `lib/content/stage-characters.ts`, `public/digi-squad/friends/`, `digi-squad/README.md` |
| Character voices | Pebble is Kaia on ElevenLabs; DiGi is Isla; Castilian Spanish Marisol; a guard keeps voices consistent | `digi-squad/README.md`, `scripts/check-character-voices.mjs` |
| Erasure | Deleting a child cascades and leaves nothing | migrations 120 and 122, `app/api/account/delete/route.ts` |
| Selling the plush | `plush_pebble` seeded at £28, inactive pending toy safety testing; prices live in the database | `supabase/migrations/102_shop.sql`, `app/api/shop/checkout` |
| Subscription, payment, email | Access rules, Stripe checkout, portal, webhook, Resend | `lib/access.ts`, `lib/stripe/`, `lib/email/index.ts` |

## Reuse with changes

- **Device identity.** The child link token (`kid_links`, migration 029) can
  act as the credential pattern, but `unique (child_id)` allows one link per
  child, so a toy needs its own `child_devices` table with its own revocable
  token. `lib/kid/link-health.ts` could double as toy health.
- **Five a day.** `lib/kid/five-a-day.ts` steps include a lesson and a quiz
  that assume a screen; they need audio versions.
- **Delivery to the toy.** `lib/push/send.ts` is web push. A toy needs its own
  channel that calls the same quiet hours check.
- **DiGi rails and verifier, if the toy ever speaks generated words.** Model
  config `lib/config/digi.ts`; lanes `lib/digi/lane.ts`; prompt
  `lib/digi/system.ts`; verifier `lib/digi/safety.ts`; dash stripper
  `lib/digi/text.ts`; knowledge bank `lib/digi/brain.ts`. Note the verifier
  runs after a reply completes and does not block it. For a toy it must block
  before a single word is spoken.
- **Lessons.** 35 modules in `content/modules` (EYFS 3, KS1 4, KS2 10, KS3 9,
  KS4 7, KS5 2). EYFS to KS2 fit Pebble and Bloop's ages; slides need audio
  scripts.
- **Spanish.** `content/languages/es/spine.json`: about 450 KS2 words with a
  sound sequence, and 12 Spanish audio lines already rendered.
- **The Guided Planet.** The monthly paper for 7 to 12s (`publishing/`) could
  become a monthly audio episode on the toy.
- **Sounds.** `lib/sound/kidSounds.ts` and `lib/planet/sounds.ts` synthesise
  in the browser; they would need rendering to files.
- **Parent side pages.** Pairing, a toy settings page and a "what the toy
  heard and said" log would sit under `app/(dashboard)/dashboard/`.

## Conflicts a talking toy would hit

1. **The guard.** `scripts/check-child-has-no-model.mjs` bans the Anthropic
   SDK, its host, model ids and `DIGI_MODEL` under `app/k`, `app/api/kid`,
   `lib/kid`, `components/kid`, `lib/quests/kid-push.ts`, `lib/planet`,
   `components/planet`. Two exceptions exist (the homework hint card, ages 10
   and over, one call, no stream, fixed card; and the worry classifier, one
   call, fixed output). The file says a new model route on the child's side is
   a new decision and names what it needs: a child safe prompt, its own safety
   layer, logs a parent can read, and age gating.
2. **THE-STORY and the product promise.** "The child never chats with a model"
   is listed as a load bearing mechanism (THE-STORY section 7).
3. **The privacy policy** (`app/(marketing)/privacy/page.tsx`, effective
   30 November 2026) says children have no accounts, "there is nowhere to
   type", Anthropic receives the parent's questions, and says nothing about
   voice or a microphone. A toy that records a child's speech contradicts all
   of that. Separately, the homework hint already sends a child's text or photo
   to Anthropic and the policy does not say so: a gap today, worth fixing
   regardless of the toy.
4. **Voice code** (`lib/voice/digi-voice.ts`) keeps no audio and is parent
   only.

## Not present

- **Boop.** No character of that name. The cast is Pebble, Bloop, Orbit, Nova,
  Cosmo.
- **RHYTHM framework.** Nothing by that name in the repo or Drive. TRUST
  exists as four elements in `digi/07-trust-framework.md` (repair over
  punishment, curiosity before consequence, the open door, modelling over
  monitoring), not as an acronym. If RHYTHM is a framework Justin has in his
  head or elsewhere, it needs writing down before the toy is designed on it.
- **Bloop's voice** ("to be set"), Nova's and Cosmo's.
- **Any routine or lesson audio library.** Existing audio is video voice over
  and test samples (about 54 English, 12 Spanish and 9 French lesson lines,
  65 DiGi shorts lines, 25 test files).
- **Device or hardware code** of any kind.
- **La Casita Spanish games.** La Casita is an Etsy competitor teardown, not
  our content.
- **Social Billboard playlists in the toy's world.** They are 44 human vetted
  YouTube videos for 6 to 14s (`data/watch-list/catalogue.json` in the growth
  engine). Video, so a parent side extra, not toy content.
