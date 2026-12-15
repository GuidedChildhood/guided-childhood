# Safety floor and the demo family (15 December 2026)

Justin, 15 December, after the deep review: "yes build both".

## Why

The review walked 141 pages and traced the top ten parent problems into the code.
Two things stood between what is built and being able to show it.

1. "Something happened" was behind the message limit. A parent on the free days
   who had used the day's chats, a member at the fair use ceiling, and a parent
   whose free days had ended were all refused before the route looked at what
   they had asked. The ten minutes for sextortion were answered with "DiGi has
   helped all it can today".
2. Nothing could show the one change the product is about. No family has
   finished a day since 28 September, so there was no worry going from two
   stars to five on any real screen.

## What is built

### The safety floor
- `lib/digi/safety-floor.ts`: the fixed words for a message, or null. Crisis
  line first, then the bad night's ten minutes, then the CEOP line.
- `app/api/digi/route.ts`: at each of the three refusals (school pass or
  lapsed, the trial's daily limit, the member ceiling) the floor is sent in
  place of the refusal. No model is called, no chat is counted, nothing is
  saved. An ordinary question meets the limit as before.
- `DigiChat.tsx`: the Something happened tile is one component now, and it is
  also shown on the limit screen once a chat has started. The floor's reply
  does not move the day's count.

### The demo family
- `lib/demo/demo-family.ts` builds SQL for ONE named account: a "Coming off
  screens" worry rated two stars, tried, then four, then five and sorted; the
  page before the child's own stamped; one Tell my grown up alert.
- `npm run demo-family -- seed|remove --user --child [--stage]` prints it. It
  never connects to a database.
- It stops if the child is not that account's, or if the child already has a
  real worry of that kind. Every row has an id worked out from the account, so
  remove takes back only what seed wrote.

## What it does not do
- A parent whose free days have ended is sent to the upgrade page before they
  reach the chat, so for them the floor is in the route but has no button yet.
- The floor's reply is not saved to the thread, so it is gone on reload.
- The demo rows are never to be shown as a real family's result.
- Not seeded anywhere yet. Justin names the account.

## Checks
- `npm run digi-image-test` and `npm run passport-catchup-test`.
- `/dev/digi-photo?limit=1` at 390 and 1280: tile opens at the limit, the steps
  arrive, the count stays at 3 of 3, no overflow.
