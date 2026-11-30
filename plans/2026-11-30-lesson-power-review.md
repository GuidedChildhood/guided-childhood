# The sample lesson: power, quality and motion (30 November 2026)

Justin: "review the power of our lesson and quality, taking our main example
one, for both schools and parents, and make sure we have the best animations,
as good as Natalia's French lesson... do we need more motion graphics or
animations to make it better than Oak?"

The lesson reviewed: `ks3-12-misinfo-deepfakes`, the free taster every school
sees first (`schools/lib/taster.ts`). The French lessons are referred to as
"the French lessons" only.

## What the lesson already has (production, read only)

- 35 slides on the Rosenshine arc: starter, teach, practise, prove, close.
- 6 short video clips, 2 diagrams that build step by step (GSAP), 4 class
  votes, 3 discussions, 2 exit questions, a half time breath with Orbit,
  a race showing how a fake travels, and a passport stamp at the end.
- Every slide glides in and builds piece by piece (`shared/components/LessonPlayer.tsx`
  around line 1698). The friend plate lands, then speaks. Reduced motion is respected.
- A signed note home for parents, and the parent lesson player on the main site.

## Oak's nearest lessons (research/oak, OGL)

"The impact of fake information" (KS3) and "Deciding what is real and what
is fake" (KS2): four or five key learning points, one misconception, keywords,
and a six question quiz at the start and the end. They come as slides and a
worksheet, with no animation, no interactives and nothing sent home.

**Verdict against Oak: we are already ahead** on interaction, motion and the
link to home. On the content itself, Oak is level with us.

## Against the French lessons

The French lessons win on three things, and none of them is slide motion:

1. **Sound.** Native voices, songs, and characters who whisper and shout.
   Our lesson is silent unless a clip plays.
2. **Characters who act.** Nova and Bloop perform in their own film. Our
   friends appear on a plate and speak in bubbles.
3. **Games pupils want to replay**, such as splat, bingo and Guess Who.

## The one real gap: pupils never inspect a fake

A deepfakes lesson where the evidence is an emoji. Here is what the slides
show today:

- the "caught on camera" post: 🎬, no clip;
- the breakfast health scare post: 🥣, no picture;
- the "voice message · 0:42": 🎧, no audio.

The class votes "real or made?" on a description, not on the thing itself.
That is the moment that should feel like detective work, and it is the
single change that would make this lesson clearly better than Oak and as
alive as the French lessons.

## Recommended upgrades, in order

| # | Upgrade | Why | Size |
|---|---|---|---|
| 1 | **Real evidence items.** A short made up clip for the captain post, a doctored image for the breakfast post, and a 10 second cloned voice note, all of fictional people. A "zoom and inspect" moment shows the tell (hands, lip sync, shadows, an odd breath) | It turns the lesson's central skill from talk into practice | Medium: 3 to 4 Higgsfield generations, about 10 to 20 credits. Needs your yes |
| 2 | **"Spot the fake" game** after the three checks: four cards, tap the one that was made, and the tell is circled in a reveal | It gives the French lessons' replay feel, and pupils can do it at home with the parent note | Medium: a new interactive kind in the player |
| 3 | **Orbit's voice on the four key lines** (the three checks and the recap) | Sound is what the French lessons have and we do not | Small: about 2 credits |
| 4 | **The fake travels race gets a sound cue and a counter** that ticks up the shares | The race is already there, so this is a cheap win | Small |
| 5 | **Parent side: the same "spot the fake" card** inside the note home, with one question for the family | It closes the school to home loop on the lesson's best moment | Small once 2 exists |

Not recommended: more slide transitions or decorative motion. The player
already moves every slide. More would read as generic and slow the teacher.

## Rules that apply

- Every fake shows a fictional person. Never a real footballer, a real public
  figure or a child.
- Each fake is labelled "made for this lesson".
- Never use the Bloop moon post as the "real" one. It stays the easy one.
- Every new slide goes through the council checks: the wall word ceiling,
  no dashes, and script lines in the database.
