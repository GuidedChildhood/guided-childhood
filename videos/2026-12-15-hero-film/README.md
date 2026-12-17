# Homepage hero film (15 December 2026)

A 19 second silent loop for the homepage hero: one worry, start to sorted, in
four steps. Ask DiGi what is hard, get the words to say, your child sees the
timer, check in until it is sorted.

- Screens: recordings of the real product with the example family (Ava, 9),
  from the walkthrough engine, `../2026-10-09-digi-shorts/assets/rec`.
- Hands: two generated plates in `plates/`, an adult's and a child's, no face.
  Justin chose generated hands on 15 December 2026. The caption strip says
  "An example family. Real app screens." on every frame.
- The timer beat stops before the end card, which carries a line the shorts
  checklist keeps off film.
- Build: `sh build.sh` writes the mp4, webm and still to `public/hero-film`.
- Shown by `components/marketing/HeroFilm.tsx`. A visitor who asks for less
  motion gets the still.

This is a hero loop, so it has no end card, music or tracker rail. A film for
social still goes through the full product-shorts checklist.

## Second cut (15 December 2026): problem, solution, system

Justin asked for moving hands, a zoom onto the part that matters, the Passport
with its stages stamped, a lesson running, and the order problem, solution,
system. `build2.sh` makes it; `make-strips.py` draws the caption strips.

- `hands/adult.mp4`, `hands/child.mp4`: the two plates turned into five second
  clips (a thumb scrolls, a thumb taps). The green is keyed out of every frame,
  so the thumb passes in front of the real screen.
- Each hands shot is followed by a tight shot of the same recording, cropped to
  the one thing worth reading: the parent's own words, "Say this", the row that
  says "Sorted, off your list".
- `screens/passport-stamped.png` is the real passport page (`/ref-passport-book`)
  with the fixture set to Ava and every stage earned for the capture only. The
  fixture in the repo is unchanged.
- The lesson is `lesson-remembers.mp4` from the shorts folder, playing.

Order: the problem (the fight, in the parent's words), the solution (the words
to say, the child's timer), the system (the check in, the lessons, the
Passport). 24 seconds, 1080 by 1250, silent, loops.

## Third pass, same day: the new script card, the check in tap, music

Justin: add music, run through the real flow (the check in, the scripts), and
the script card looked too wordy. The card was rebuilt in the app first (short
lines, see `DeckViewer.tsx`), then filmed from `/ref-script-deck`
(`screens/script-say.png`). The check in is now shown being tapped before the
row that says it is sorted. `music/bed.mp3` is a generated instrumental, 30
seconds. The homepage plays the film muted with a round button for the sound.

## Third cut (15 December 2026, afternoon): the child's side, square, plays once

Justin: more of the timer started, jobs ticked off and how time is earned; fit
it into the page properly; should it play once. `build3.sh` makes it.

- New screens in `screens/`: `jobs-before.png` and `jobs-ticked.png` are the
  real child jobs page (`/ref-kid-jobs`) before and after two ticks, and
  `kid-home.png` is the child's home (`/ref-kid-home`). The fixtures were set
  to Ava for the capture only. The timer is `timer-running.mp4`.
- Square, 800 wide, no caption strip. `HeroFilm.tsx` draws the captions in
  step with the film; its cue times follow the join at the foot of `build3.sh`,
  so change both together.
- It plays once when it scrolls into view and stops on the Passport.

## Fourth cut (15 December 2026, evening): the thumb really presses

Justin: "make the phone video with hand look real so it actually presses the
button". `build4.sh` builds it, about 36 seconds, 15 shots.

- Three presses are real: the hand clip is cut to the moment the thumb lands,
  held, then played backwards so it lifts, and the screen under it changes at
  that moment from a capture taken before the real tap to one taken after it
  (DiGi's "Tell DiGi what is hard right now", one job ticked, "Start 30 min").
- New beats: the step by step settings page (`/parental-controls/iphone`), one
  job ticked and "2 stars on the way", the timer being started.
- The glass ticks over the DiGi thinking shot are drawn by the page
  (`CHECKS` in `components/marketing/HeroFilm.tsx`), and each line is one DiGi
  shows while it thinks (`components/digi/ThinkingReassurance.tsx`).
- Captures used the example child Ava; the fixtures were put back afterwards.
- The lesson (Justin, same evening: "a better lesson clip, a real lesson mapped
  to the curriculum shown") is a real Builder lesson read from the `lessons`
  table, "Why stopping feels hard, and how to win at it", in the real player
  (`/dev/lesson-player` with `GC_DEV_SLIDES`). The film pans to its real chips
  (KS2, Education for a Connected World: Health, wellbeing and lifestyle, from
  `shared/curriculum-badges.ts`), then the child presses the right answer on
  its quick check. The top bar and the bottom buttons are cropped out because
  only four of its twelve slides were loaded for the capture.

## Fifth cut (16 December 2026): the check in first, then the path

Justin: open on a quick walk through of the check in that remembers, keep
finding solutions until the worry drops off the list, show the daily path, and
make it the film that covers phones, online and how children learn social
media. `build5.sh` builds it, about 42 seconds, 17 shots.

- Opens on the real follow up check in (`followup.mp4` from the shorts
  folder): "DiGi suggested... Did you get to try it?", then the parent presses
  Getting there and it stays on the list.
- The middle is the fourth cut's fixes (DiGi, the words, settings, jobs, the
  timer), then Going great takes the worry off the list.
- New: the path on Home (`/ref-today-path?name=Ava`, `screens/today-path.png`)
  and the day's tick with its streak (`/ref-day-tick?name=Ava`).
- Ends on the lesson and the Passport, as before. The lesson is still "Why
  stopping feels hard"; a lesson about social media itself would need its
  slides read from the lessons table.
- Dropped to make room: the thumb over the script card and the child's home.
- Two copies of the bed are crossfaded because the film outruns it.

## Sixth cut (16 December 2026): the same film, finished

Justin: "use all editing techniques to make it look super finished, as if Apple
created it." `build6.sh` builds it, 43.5 seconds. The story is the fifth cut's;
the finish follows `.claude/skills/talking-head-video/motion-standard.md`.

- Every screen that is not in a hand is a white card with the ink outline and
  the hard shadow, on cream with the faint dot grid (`make-card.py` draws the
  kit into `cardkit/`). The card rises into place on an ease out, the camera
  pushes in 4% on a cosine ease, and the card lifts away into the cut.
- Every shot starts on a half second. A short dissolve inside a chapter, a
  slide where the chapter changes.
- The Passport holds for 4.5 seconds at the end.
- Not done: cutting to the music's beat (the bed's tempo was not measured), and
  a HyperFrames rebuild, which would add drawn motion between screens.

## Seventh cut (16 December 2026): Apple's own films as the reference

Justin asked for Apple's demo films as the reference. YouTube refuses video
downloads to the cloud machine, so the films came from Apple's own site, where
the Apple Pay page serves them directly: three how to films (contactless, pay
online, in store), 17 to 20 seconds each, studied at three frames a second.

What they do:

- One instruction a beat, about three seconds, three to five words, with the
  key words in one accent colour.
- No dissolves. The whole canvas travels in one direction from beat to beat,
  and the type travels with the device.
- A plain white field, the device drawn as simply as it can be, one accent
  colour on the thing to touch.
- A three panel recap in three short lines ("Click. Touch. Done."), held about
  three seconds, then the logo held for two.
- Each film is three steps and under twenty seconds.

What the seventh cut takes, as structure only, in our own cream, ink, butter
and Nunito (`build7.sh`, 46.5 seconds):

- Inside a chapter the canvas now travels up instead of dissolving.
- A recap before the Passport: "Check in. Fix it. Learn." (`make-recap.mjs`).
- The key words of each caption carry the accent colour (`HeroFilm.tsx`, `em`).

Not taken: their length. Ours is still more than twice as long as theirs; a
twenty second version means dropping shots, which is Justin's call.

## Eighth cut (16 December 2026): the opening, and the check in sat straight

Justin on the seventh: he loves "Check in. Fix it. Learn.", the first screen
needs to grip, and the check in screen sat off centre in the phone.
`build8.sh`, 50.5 seconds.

- Opens on "Screens off. Same fight, every single day." (the line the example
  parent types to DiGi later in the film), then the three panels rise over it.
  The film closes on the same three panels.
- `screens/checkin-ask-before.png` and `-after.png` are recut from
  `followup.mp4` with a vertical scroll only. The old ones had been shifted
  sideways to put the button under the thumb, which left the page off centre.

## Ninth cut (16 December 2026): the path is the spine

Justin on the eighth: after the opening show the path, open each part from its
stop on the path, show the lessons by class, and end on the small passport
flicking open slowly, a page a stage, each friend stamped, with the years.
`build9.sh`, 56 seconds.

- Opening, then the path on Home scrolls past. A butter ring opens on a stop
  (`node()`, `cardkit/ring-*.png`) and the part it leads to follows: Check in,
  Ask DiGi, The words, Quests, Passport.
- New real screens: `screens/lessons-classes.png` (`/dev/lessons-filter?name=Ava`,
  the Social Media Ready module and the lessons with their key stage) and
  `screens/passport-years.png` (`/dev/passport-howto?name=Ava`, a page for
  every stage with its school year).
- The last shot is the real small passport (`PassportMini`) with all five
  pages stamped, recorded frame by frame by `make-mini.mjs` and played at 0.8
  speed. The years sit in the page captions, taken from the passport page.
- Out, to keep the length: the settings guide, the day's tick, the lesson
  title and two follow up shots.

## Tenth cut (16 December 2026): the ending is the call to action

Justin on the ninth: "perfect", and make the ending "more like a CTA, check
your child's stage", with the 16, floating apps, device settings now set up
and a child taught what to look out for. `build10.sh`.

- A new last shot, `fin`, drawn and stepped frame by frame by `make-fin.mjs`.
  Second pass the same day, on Justin's note (better colours to match the
  site, a squiggle under "Ready at 16", glass notifications with the real
  platform marks, ticked): the site's own tokens, four glass notifications
  that drop in with the mark of WhatsApp, Instagram, Roblox and Facebook and a
  tick, then a row of ticked marks, two lines and the homepage's own button.
  A squiggle under the headline was tried and taken out at his word.
- Third pass: the film opens on the real homepage at phone width in the hand
  (`screens/homepage-top.png`), the thumb presses Find my child's stage and
  the real first question (`screens/stage-check-q1.png`) answers it. Every
  later start moved three seconds. 66 seconds.
- The marks are in `cardkit/app-icons.json` (Simple Icons). They name the apps
  a family meets. Nothing says those companies endorse us.
- The ticks say what a family has done. "Ready at sixteen" is the name of the
  Passport's last page. Never "safe".
- On the page, once the film has ended the whole window is a link to the stage
  check (`data-track="home-film-cta"`).

## The advert cut (16 December 2026)

Justin: add the film to the advert engine. `build-ad.sh` joins ten of the
tenth cut's shots into a 42.5 second vertical film (1080 by 1920) with the
homepage's captions baked in above it (`make-ad-captions.mjs`) and the stage
check hook word for word on the end card. It lands in
`content/packs/2026-12-16-hero-film-ad/`, whose README has the rest.

## Tenth cut, last pass (16 December 2026): colours, close ups, the hand

Justin: the three panels need much nicer colours, the close ups should still
look like a phone screen, zoomed in with motion, and the hand must look real.

- "Check in. Fix it. Learn." is in the site's pastel stage colours (yellow,
  sky, coral from `shared/tokens.css`) with ink words and a white badge
  (`make-recap.mjs`). It was ink, white and butter.
- Every close up is the phone itself, zoomed in: the screen between two dark
  rails that run off the frame (`cardkit/phone-frame.png`), with a slow push.
  It was a white card with an ink outline. `card()` and `node()` in
  `build10.sh`.
- The thumb moves at the speed it was filmed. `press()` plays the clip forwards
  then the same stretch backwards, with no slowed stretch and no frozen hold,
  which is what had read as fake.

## The opening (16 December 2026): logo, what we do, the apps

Justin, with a reel for a new AI assistant as the reference: the first second
has to grab, their film goes logo, then what it does, then a grid of objects,
and ours could use the icons of the apps we help with. Structure taken, message
ours (`make-intro.mjs`, 4.5 seconds, before the hand on the homepage):

1. The logo alone, on screen from the first frame.
2. "Guided Childhood gets your child ready for social media by 16", a word at
   a time, with DiGi, a Planet Friend and the 16 set in the line.
3. A grid of the apps we have a guide for (`cardkit/app-grid.json`, 21 marks,
   each one a slug in `lib/app-safety/apps.ts`), pulling back, our icon in the
   middle and three of our own characters among them.

The homepage film is 70.5 seconds. The advert cut uses this opening in place of
the hand on the homepage and is 44 seconds.

## The cover and the camera (16 December, evening)

Justin: "should we have a better thumbnail that says explore the Guided
Childhood from 4 to 16", and "we always zoom in, are there better types of cuts
or zooms".

- **The cover.** `make-cover.mjs` draws it: "Explore Guided Childhood from 4 to
  16", the two ages as butter badges, the five Planet Friends on their stage
  colours with the ages the homepage's stage cards print. Square for the
  homepage poster, tall for the advert's cover. It replaces a frame lifted from
  the middle of the film.
- **The camera.** `cam` in `build10.sh` has seven moves (push, pull back, drift
  left or right, tilt up or down, a snap in) and neighbouring shots never share
  one. A tapped stop on the path zooms through into the part it opens, and two
  chapter changes are a blurred whip. No shot changed length, so the cues in
  `HeroFilm.tsx` did not move.
- **Later that evening.** Justin prefers the adult hand, so every press now uses
  it (the job tick and the lesson answer were the child's hand). The opening
  logo, the middle of the app grid and the cover carry the 3D DiGi, not the flat
  app icon. The signature line under the 16 on the small passport is hidden in
  the recording (`make-mini.mjs`); the component in the app is unchanged.
- **The passport's cover.** Justin: "a bold title, Guided Childhood Passport,
  glistening gold writing like a real passport cover". This one is a change to
  the app, not only the film: `PassportCover` takes `foilTitle`, and
  `PassportMini` sets it and runs one glint across the letters before the cover
  opens. The other covers (stage check result, order card) are unchanged and
  still read "Digital Childhood Passport".
- **A pop up for each page.** Justin: "just a pop up for each page, what each
  stage means, key points". `make-pops.mjs` draws five glass cards (stage, ages,
  device, three key points), every word from the homepage's own stage cards
  (`HOME_STAGES` in `app/page.tsx`). `build10.sh` raises one under each page of
  the small passport as it lands. Film only.

## Eleventh cut (17 December 2026): the homepage as it is now

Justin: the opening hand shot showed the old homepage ("Get Started" in the
header, "ready before 16"). `build11.sh`, 69.5 seconds.

- `screens/homepage-top.png` is the homepage from main at 390 wide (PR 2055,
  PR 2060): logo, menu and Log in, the new line, the small print and the drawn
  cover. `screens/stage-check-q1.png` is the stage check's first question,
  whose promise line was changed in the app to match ("ready for each step:
  their first phone, then social media at 16. Ten minutes at a time.").
  Same hand plate, same press, same camera move.
- The intro starts at its line (`START=1.0 FRAMES=114 node make-intro.mjs`),
  now "ready for each step up to 16". The logo alone on cream is gone from
  the film, so `HeroFilm.tsx` plays from 0 again (the cover still comes
  first) and every cue moved a second earlier.
- The three panels after "Screens off" rose over half faded text, which read
  as a broken frame. The text now clears first and the panels rise into an
  empty field, as the recap near the end does.
- The poster `how-it-works.jpg` is untouched. Sizes: mp4 5.9 MB, webm 5.6 MB.
