# KS2 35 "Who made this, and why?" (wave 2 of the curriculum gaps)

1 December 2026. Justin: build wave 2 of plans/2026-12-01-curriculum-gaps-plan.md.
Claimed in PR 1843: module **ks2-35-who-made-this-and-why**, migration **424**
(claimed as 423; main then landed two 423s, wave 3 and the quest bonus, so 424). PR 1829, now merged, carried
shared/schools-nc-tags.ts and the tag guard.

## What it must close

| Gap row | Draft wording | Where the lesson teaches it |
|---|---|---|
| Citizenship KS2 74a89983 | what misinformation and disinformation are, and how to check accuracy and distinguish between facts, opinions and false information | Cycle one (fact, opinion or false; mistaken or on purpose), cycle three (the three checks), the fact, opinion, false sort |
| Computing KS2 d623030b | how digital artefacts can be manipulated to mislead and the impact and motives behind this | Cycle two (five reasons a post is made; three ways a picture is changed: crop it, swap the words, edit it; who it hurts) |

When both tags turn TAUGHT, both GAP rows come out of shared/schools-nc-tags.ts.
The tag phrases sit on core slides, so a teacher who drops the extension set
still teaches both requirements.

## Where it sits

The jump is ks1-03 (real, pretend, or made by a computer: "looking clear is
not proof") to ks3-12 (misinformation and deepfakes, the three checks). This
lesson teaches the three checks at a Year 5 level, word for word as ks3-12 has
them, so Year 7 meets them as a reminder. It does **not** teach deepfakes,
cloned voices or AI made faces: that stays ks3-12's. Its pictures are edited by
hand (cropped, recaptioned, retouched), which is the Year 5 version of the idea.

## Oak, checked first (Oak Curriculum connector, 1 December 2026)

Nearest: RSHE Year 6 unit "Media influence: How do I decide what is true
online?" (five lessons: motivations and bias, fake and AI images, echo
chambers, verifying, health information), RSHE Year 4 "Deciding what is real
and what is fake", Computing Year 4 "Reliability of content on the World Wide
Web", and Computing Year 4 "Combining images" (why images are edited).

What ours must do better:
- **Interaction.** Oak's are a video with pause points and a quiz. Ours puts a
  decision in the class's hands every few minutes: a fact, opinion or false
  sort on the wall, a class tally on motives, a cropped picture to argue over.
- **Motion.** The player's own interactives (verdict sort, class tally, star
  breath), not a talking head.
- **One lesson, not five.** Oak spreads misinformation, motive and editing
  over a Year 6 unit; the draft wording asks for them together.
- **The link home.** Oak sends nothing home. Ours ends on Bloop's mission and
  a parent note with one teach me question, and fills the passport page.

Nothing of Oak's is reused (no text, image or question), so no OGL credit is
owed. If that changes, credit goes in teacher_notes.evidence_base.

## The lesson

KS2, Years 5 and 6, Bloop opens (Bloop's beat in digi-squad/README.md includes
"who made it"), DiGi closes. Scaffold NOTICE. Passport area AI (as ks3-12).
Tool: the three checks. 75 minutes, a 55 minute core (20 minutes marked
extension, teach and practise only).

- Starter 11: title, Bloop arrives, objective, pairs talk, four words
  (fact, opinion, misinformation, disinformation), a retrieval check from ks1-03.
- Cycle one 12, "Fact, opinion or false": a fact can be checked, an opinion is
  somebody's view, false is wrong; mistaken (misinformation) or on purpose
  (disinformation); Gran shares a wrong post and is not lying.
- Cycle two 14, "Who made this, and why?": five reasons a post gets made (to
  tell, to sell, to make you laugh, to get clicks, to trick); a picture can be
  changed to mislead; three ways (crop it, swap the words, edit it); a cropped
  school fair picture; who it hurts.
- Cycle three 11, "The three checks": who made this, what do other places say,
  how is it trying to make me feel; how a ten year old checks (two other
  places, a trusted news site, a grown up).
- Practise 18: star breath (Bloop), the fact, opinion or false sort (six
  posts), a class tally on why a post was made, the detective sheet on paper,
  pairs swap, a check.
- Prove 4, close 5: two exit checks, recap, Bloop's mission, passport, DiGi.

Worksheet "The detective sheet"; parent note with the teach me question;
evidence base from the draft curriculum and our own ks3-12 sources only.

## Build

1. scripts/oneoff/ks2-35-who-made-this.mjs holds the lesson object and writes
   content/modules/ks2-35-who-made-this-and-why.json, moves ks5-20's sign off
   from thirty three to thirty four modules (check-lesson-counts), and writes
   migration 424 from the same objects: backup, refuse if the id exists, the
   sign off moved only if it still reads thirty three, the row proved by its
   string hash, the table grew by one and nothing else moved.
2. Wiring: shared/schools-curriculum.ts, passport-areas.ts,
   schools-progression.ts, schools-nc-tags.ts (two TAUGHT, two GAPs gone), and
   whatever the guards name.
3. Guards: module contract, lesson minutes, lesson core, council, design
   tells, check-nc-tags, wall fit at 1920 by 1080, then every guard in
   wiring.yml.
4. Not applied. Justin says Migrate.
