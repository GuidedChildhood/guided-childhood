# 12 December 2026: the "Your plan is ready" screen, reworked from research

Justin: the plan is ready screen (`app/(marketing)/starter-pack/ResultScreen.tsx`)
is the first page a parent sees after the stage check. It must be really clear,
solve their problems, show how the platform does it, and convert to sign ups.
Research how the best subscription apps do this screen, and what parents say on
Reddit and Mumsnet. The story: children educated and prepared for the under 16
ban, ages 4 to 16, linked to the statutory RSHE curriculum so they get every
lesson and help as the new curriculum lands in schools.

## Steps
1. Research, in parallel:
   - Plan reveal patterns from the best apps (Mobbin screens plus web teardowns:
     Noom, Duolingo, Headspace, Calm, Flo, BetterHelp, Good Inside, Greenlight).
   - Parent voice on Reddit and Mumsnet: the ban, RSHE, screen fights, objections
     to paying, what makes them sign up.
2. Audit the current screen at phone size, top to bottom, against both.
3. A short findings list for Justin: keep, change, cut, each with the reason.
4. Build the change, voice check, phone and desktop check, PR.

## Findings (12 December)
- Best apps reveal on one short screen, one button: their answers read back,
  a road with "you are here", one honest promise, the trial beside the button.
  Ours was about 11 phone screens before this change.
- Parents (Mumsnet 2025 to 2026): every exchange gone sour, fear of the child
  being left out, regret, relief at not being the bad guy but doubt about the
  ban, and wanting to see what school teaches first. Reddit was blocked here.

## Built in this PR (the top only)
- Subtitle names the ban date (26 May 2027) for stage 3 up, ban neutral.
- Three ticks: their worry word for word, RSHE lessons so they know first,
  the end of nightly policing (stars to screen time).
- The road to 16, five stages, this one marked, Passport named.
- Trial line: "Free for 4 days. No card, and we email you before it ends."

## Then, on Justin's goal (most sign ups, simplest page)
- Everything below this week's conversation and What happens next now opens
  from one "See the whole plan" row: the six problems, the worries answered,
  the Passport, the timer and DiGi. Nothing cut.
- The second Finish setting up at the foot only shows once the plan is open;
  the price and sign in line moves under the one door that is left.
- Phone length closed: about 3.4 screens, from about 11.
- The help first path (risk gate) is unchanged: everything open, help first.

## The layered scroll video (Justin, 12 December), through the feedback filter
- Adopt: depth from layers moving at different speeds. Done with GSAP on the
  road to 16, using the approved Planet Friend PNGs (already transparent).
- Adapt: "consistent character" is already true; we use our own characters,
  never regenerated ones (brand/GDC_SOCIAL_VISUAL_SYSTEM.md).
- Decline: AI generated or "enhanced" product shots (no invented screens, and
  trust is the whole sale); Three.js and full 3D scenes (design rule, and
  phone weight on the page that decides the sign up); text hidden behind
  subjects on this page (readability before effect).
- Park: a layered hero on the public home page, built from existing art, if
  Justin wants it, as its own small piece of work.

## The Passport opening (Justin, 12 December)
- The road strip became the app's own burgundy cover opening onto the child's
  stage page: their Planet Friend as the stamp, the stage's three lesson
  outcomes quoted word for word, each with an empty box.
- Adapted, not taken literally: nothing is shown as achieved or stamped for a
  family that has just arrived. About a second and a half, GSAP only, skipped
  for reduced motion.
