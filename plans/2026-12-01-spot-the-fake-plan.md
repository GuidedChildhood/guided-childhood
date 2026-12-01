# Spot the fake: the ks3-12 game (1 December 2026)

Justin: "build the spot the fake game next". This is upgrade 2 in
plans/2026-11-30-lesson-power-review.md: the replay feel the French lessons
have, built on the fakes already in the lesson.

## The game (a new interactive, `spot-the-fake`)

Three rounds, tap based, projector and phone, GSAP only, reduced motion safe.

1. **The health scare picture** (breakfast.jpg). The class points and the
   teacher taps the spot. A hit draws a ring and names the giveaway. A miss
   shows a soft "not there". It counts "2 of 3 found", and Show the rest
   reveals what is left. The three giveaways: the nonsense bottle label, the
   squiggle name badge, and the bowl handle that goes nowhere.
2. **The footballer clip, as a still.** One giveaway: the tunnel walls repeat
   like a mirror.
3. **The voice note. Nothing to look at.** It plays, and then: "Your eyes
   cannot help here. Which check would you run?" The three checks show as
   chips. This is the lesson's own point (the recap: "You cannot tell real
   from made by looking anymore"), so the game ends on the checks rather than
   teaching that giveaways always exist.

Every item is the lesson's own invented fake, badged "Made for this lesson".
No real photos are used, so nothing real is ever called fake. No new credits.

## Where it goes

Practise phase, after the spread race and before the paper practice. It
takes 3 of the paper practice's 15 minutes, so the lesson stays 75 minutes
and the 55 minute core is unchanged. The timing line in the teacher notes
becomes "spot the fake 3, paper practice 12". The paper twin is the
worksheet's items one to three.

## Files

- `shared/components/interactives/index.tsx`: the widget, registered as `spot-the-fake`
- `content/modules/ks3-12-misinfo-deepfakes.json` and migration 420: the
  slide, the paper practice minutes (12) and the timing line
- A still of the clip: `schools/public/clips/fakes/captain-still.jpg`

## Checks

Module contract, lesson core, lesson minutes, wall fit (1920 by 1080),
design tells, tap targets, tokens and tsc, plus a Playwright tap through on
the wall and a phone.
