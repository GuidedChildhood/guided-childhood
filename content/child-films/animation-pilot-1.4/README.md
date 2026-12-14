# Animated 1.4 pilot: When screens make you sad

Built 9 December 2026 from `script.md` (the four lens panel's merged script) on
the key moments budget Justin approved on 23 November ("Key moments, 81").
**Not live anywhere.** It goes nowhere until Justin has watched it with the
sound on.

The film: `films/1.4-animated-pilot.mp4`, 16:9, 5 minutes (fully animated on 14 December, see below), the
product cut (with the recap and both pause cards), DiGi in Isla, Pebble in
Kaia. No music: the only sound is the two voices.

## How it was made

- **FULL beats** are Kling 3.0 pro shots, 5 seconds, silent, each animated
  from our own still: A6 the uh oh feeling, B1 turn it over (the November
  test), B2 go and tell, B3 the telling (two shots), C3 the high five, C5 the
  goodbye.
- **LIGHT beats** are code motion on a still, timed to the words: the painting
  spins the right way up in A1, the picture breathes in A2, the faces cut on
  each word in A4, the cloud shrinks and drifts away in C1, the chant grows
  each time in C2.
- Every word on screen is set in HTML in Nunito and IBM Plex Mono
  (`build/overlays.mjs`), never inside a generated picture.
- Every line was checked by transcript: 53 of 53 say every word.
- The screen rule holds: no tablet screen is ever in view. Each tablet is seen
  from behind or face down.

`build/media-ledger.tsv` has the job id of every picture and shot.
`python3 build/build.py overlays`, `node build/overlays.mjs`, then
`python3 build/build.py film` rebuilds it.

## What the checks found, and what was done

| Shot | Found on the contact sheet | Done |
| --- | --- | --- |
| B2 go and tell | First try: Pebble's face turned into a cross scowl | Made again with a soft, hopeful face. This was the redo allowance |
| B3b the hug | DiGi lost its star shape in the hug itself | Kept the first 2.6 s. The hug is a new still (2 credits) that holds both characters on model |
| C3 the high five | The two characters melted together for half a second as they met | Cut before the meeting. It lands on the 1.5 high five picture with a little pop |
| A1 the painting | The code spin left a trail of copies | Fixed in the build (transparent corners on the rotate) |

## Cost

About 93 credits (balance 1,950.86 before, 1,857.76 after; the balance is
shared, so this is an upper bound): 10 stills, 55 voice lines, 7 Kling shots.
That is about 12 over the approved 81, from the B2 redo and the hug still.

## 14 December 2026: fully animated, and checked against the lesson data

Justin: "can we make it animated and check it uses all the relevant lessons
data", then "Yes, about 530" credits.

- **The lesson check** is in `lesson-data-check.md`. Three gaps are closed with
  new DiGi lines: 53 the uh oh feeling is a helper, 54 telling isn't telling
  tales, 55 tell the very first time. Line 28 now says things on screens can
  just pop up. The fourth gap, the slides saying "stop and tell" and "tummy
  feeling", is a database change waiting for Justin's yes.
- **Every beat moves.** 44 new Kling 3.0 pro shots (`build/shot-list.json`,
  job ids in `build/jobs.tsv`), each started from one of our own stills so the
  characters stay on model. The beats cut to a new shot on each line. The only
  stills left are the two pause cards, where the child is meant to look away.
  A short shot can be slowed to 1.3 times at most, and a span that is still too
  long is split across two shots, so nothing freezes.
- **Remade or dropped after the contact strips:**
  - c2d, the biggest chant jump. DiGi crumpled mid jump; it was remade with a
    rigid star prompt.
  - a7b kept the tummy glow while the line says the tummy is quiet, so A7 runs
    on a7a alone.
  - Six duplicate takes, from a submit that timed out and was sent again, are
    kept as spares (`shots/*-alt.mp4`), and A6 uses two of them.

- **Checks:** each beat transcribed on its own says every one of the 56
  lines. Loudness is -15.9 LUFS with a -1.4 dB peak. The one long quiet is the
  planned 10 seconds of the walk to the kitchen. There are no dashes in any
  caption, and no tablet screen is in view.
- **Cost:** about 447 credits against the approved 530. That is 51 Kling shots
  at 8.75 each (44 planned, 6 duplicates kept as spares, 1 remake) and 4 voice
  lines.

## Not done, on purpose

- Nothing in the app or on YouTube. The app still plays the original 1.4.
- The parent note (CEOP, IWF, 999, NSPCC) goes into `parent_note` only when the
  film goes into the app, which is a database change for Justin's yes.
- The app's player needs segment cuts (full, A, B, C). The beats already split
  at A7 and B5, so the cuts are a small job once the film is approved.
