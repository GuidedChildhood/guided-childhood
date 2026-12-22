# Two films made from real footage (22 December 2026)

Justin, 22 December 2026: "this can not look AI, so make human". Nothing in these
two films is generated: filmed hands and rooms, the live script card from the
app, plain type and hard cuts. No voice, so no cloned voice and no AI label
needed. Not posted. Justin has not watched them yet.

| Film | Length | Shape |
|---|---|---|
| 01 where does it sleep | 24 s | The first phone. Less sleep is the cost. Script 9653 is the answer |
| 02 everyone is on Snapchat | 24 s | Left out. Yes and no both cost something. Script 9600 is the answer |

Film 01 is for Christmas week. "October" on its card is the live script's wording.

## Captions

**01. Title:** They're getting a phone for Christmas. Where does it sleep?
Decide it before the box is opened. A phone in the bedroom is linked to less sleep (Carter, 2016, 20 studies, 125,198 children aged 6 to 19). The words on screen are a real script from the app. What stage is your child? Three questions, no sign up. guidedchildhood.com/v/where-it-sleeps

**02. Title:** Everyone is on Snapchat. They are not.
They are not making it up, and the app is still 13 and up. So solve the real problem: how do they hear about the plans? The words on screen are a real script from the app. What stage is your child? Three questions, no sign up. guidedchildhood.com/v/left-out

## Proof path

- Less sleep: Carter et al, JAMA Pediatrics, 2016. A link, not a cause. It holds for a phone in the room that is not used (odds ratio 1.79).
- Left out: script 9600. The hook is the one from our best performing post, 9,794 reached and 20 stage checks.
- We have no parent results yet, so neither film claims any.

## Footage

Mixkit, each page marked Stock Video Free License (commercial use, no credit
needed). The raw clips are not in this public repo. Clip ids: 1793 (lamp and
phone), 51124 (hands texting), 144 (phone at a window), 4009 (park).

To rebuild, cut each clip to 1080 by 1920, 30 frames a second, no sound, as
`assets/rec/film-real-<name>.mp4`, then run `python3 cuts/make-real.py`, `node
build.mjs cuts/real-<name>.json` and the HyperFrames render in
`videos/2026-10-09-digi-shorts`. Record the cards with `tools/record2.mjs` from
scenes `film-d02-deck` and `film-d04-deck` at height 1300, 9 seconds, no actions.

| Name | Clip | From | Source seconds | Speed | Crop |
|---|---|---|---|---|---|
| lamp1 | 1793 | 1.05 | 4.45 | 1.25 | none |
| lamp2 | 1793 | 5.5 | 5.1 | 0.45 | none |
| text | 51124 | 0.9 | 7.6 | 1.25 | 1215 by 2160 at x 1312 |
| window | 144 | 6 | 10 | 1.25 | 1215 by 2160 at x 900 |
| park | 4009 | 0 | all | 1 | 608 by 1080 at x 300 |
