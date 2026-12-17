# 06. Creative review: does each visual add value, and has consistency become repetition?

Written 16 December 2026 for the LinkedIn recovery investigation. Scope: the
visuals attached to Justin's personal LinkedIn posts. Numbers, platform rules,
audience, writing, competitors and conversion belong to the other analysts.

## The verdict, in five lines

1. **Yes, consistency has become repetition.** Of the 16 visuals posted between
   16 November and 15 December, 15 were dark words on a pale ground. One showed
   a real screen. None showed a person, a photograph, a classroom or an object.
2. **A stranger could not tell them apart.** Twelve carousel covers laid side by
   side differ only in six to twelve words. See section 3.
3. **The two templated formats faded post by post while text held.** Card films
   went 266, 121, 121, 91, 69, 73. Paper documents went 468, 259, 108, 79, 205.
   Text posts in the same weeks went 317, 356, 519, 827, 413, 181. That is a
   pattern, not proof: small groups, different topics.
4. **The visuals add almost nothing the words did not already say.** The card
   headline repeats the post's first line. The "video" is the same card with
   lines fading in for four seconds and holding still for ten.
5. **The best post described a picture and did not show it.** The fake health
   scare post (827) went out as text only. The image it describes exists in the
   repo and has never been posted. That is the first thing to test.

## 1. How this was done, and its limits

- Opened the actual files: every research card in `content/motion/`, twelve
  carousel covers, frames pulled with ffmpeg from eight videos, the lesson
  fakes, the app screenshots, the founder journey images.
- The post list by type comes from a read only pull of Metricool on 16 December
  (brand Justin Phillips, 17 October to 16 December, 49 posts). Nothing was
  scheduled, changed or generated. It matches the known numbers exactly: text
  9 posts averaging 343, image 5 averaging 229, document 5 averaging 224, video
  6 averaging 124.
- Posts were matched to repo assets by their figures and topic. One was
  confirmed byte for byte (14 December). Three December documents and two
  December images have no file in the repo, so their look is inferred from the
  engine rule and is marked as such.
- I have not seen the posts as LinkedIn rendered them in the feed.
- `content/analytics/linkedin-post-tags.json` stops at 11 November. The visual
  has not been recorded per post since, although the 12 November report said it
  would be. Every later mapping below had to be rebuilt by hand.

## 2. What actually went out, 16 November to 15 December

| Date | Type | Impr. | The visual | File |
|---|---|---|---|---|
| 16 Nov | Video | 266 | Card film (r = 0.308) | not in repo |
| 18 Nov | Text | 317 | none | |
| 18 Nov | Image | 214 | Research card, hero "522" | `content/motion/GDC-056/gdc-056.png` |
| 20 Nov | Image | 504 | Research card, hero "1 in 7" | `content/motion/GDC-055/gdc-055.png` |
| 21 Nov | Video | 121 | Card film, 14 seconds | `content/motion/GDC-057/gdc-057.mp4` |
| 22 Nov | Text | 273 | none (newsletter pointer) | |
| 23 Nov | Document | 468 | Paper carousel, GTA VI (GDC 064) | not in repo |
| 25 Nov | Video | 121 | Card film, hero "43.3%" | `content/motion/GDC-061/gdc-061.mp4` |
| 27 Nov | Text | 356 | none | |
| 30 Nov | Video | 91 | Paper carousel as motion, 38 seconds | `content/motion/GDC-063/carousel/gdc-063-motion.mp4` |
| 1 Dec | Text | 519 | none | |
| 2 Dec | Video | 69 | Card film, hero "47.2%" | `content/motion/GDC-059/gdc-059.mp4` |
| 3 Dec | Document | 259 | Paper carousel (inferred) | not in repo |
| 4 Dec | Document | 108 | Paper carousel (inferred) | not in repo |
| 7 Dec | Document | 79 | Paper carousel (inferred) | not in repo |
| 7 Dec | Text | 96 | none (newsletter pointer) | |
| 8 Dec | Text | **827** | none. The fake was described, not attached | the image is `schools/public/clips/fakes/breakfast.jpg` |
| 9 Dec | Image | 66 | not identified | not in repo |
| 10 Dec | Image | 75 | not identified (the ban date post) | probably `content/motion/GDC-099/carousel/gdc-099-slide-1.jpg`, unconfirmed |
| 10 Dec | Document | 205 | Paper carousel, Australia | `content/motion/GDC-100/carousel/gdc-100-linkedin-carousel.pdf` |
| 11 Dec | Text | 413 | none | |
| 12 Dec | Video | 73 | Paper carousel as motion, 38 seconds | `content/motion/GDC-062/carousel/gdc-062-motion.mp4` |
| 13 Dec | Text | 104 | none (newsletter pointer) | |
| 14 Dec | Image | 286 | Real screenshot of the TikTok app safety page | `content/packs/2026-11-24-app-safety-week/images/L1-tiktok-fact-box.png` (identical file) |
| 15 Dec | Text | 181 | none (read at about 36 hours old) | |

By visual type, for the 30 days:

| Visual type | Posts | What it is |
|---|---|---|
| None | 9 | Six full posts and three newsletter pointers. Without the pointers the six average 436 |
| Research stat card, still | 2 | Cream, Nunito, one huge figure |
| Research card as film | 4 | The same card, lines fade in |
| Paper carousel, PDF | 5 | Crinkled paper, black type, one yellow highlight |
| Paper carousel as film | 2 | The same pages, cross faded |
| Real app screen | 1 | A page of text from the site |
| Unidentified image | 2 | |
| App film, real photo, founder to camera, classroom artefact, sketch | 0 | Never posted on LinkedIn in the window |

The app films exist and are good (`content/packs/2026-11-24-digi-30s-films/films/`,
`content/packs/2026-12-16-hero-film-ad/films/hero-film-ad.mp4`). None went out
on Justin's LinkedIn in these 30 days.

The 30 days before (17 October to 15 November) were more varied: handwritten
note pictures (`content/linkedin/images/2026-10-15-timer-note.jpg`), a corkboard
picture, the serif terracotta cards (`content/packs/2026-11-09-cards/`), two
documents, four videos. Image posts then ranged from 112 to 1,445. The two note
pictures that I can tie to numbers did 1,106 and 206, so the picture did not
decide it. The opening line did, as `content/analytics/linkedin-7-days-2026-11-07.md`
already found.

## 3. A dozen side by side

Contact sheets were built in the scratchpad from the real files. In words:

**Six research cards** (`content/motion/GDC-055`, `056`, `057`, `059`, `061`,
`107`, each `gdc-NNN.png`):

| | 055 | 056 | 057 | 059 | 061 | 107 |
|---|---|---|---|---|---|---|
| Ground | cream | cream | cream | cream | cream | cream |
| Eyebrow | gold mono caps, top left | same | same | same | same | same |
| Headline | Nunito black, three lines | same | same | two lines | two lines | two lines |
| Hero | "1 in 7" | "522" | none | "47.2%" | "43.3%" | "41.8%" |
| Gold rule under hero | yes | yes | no | yes | yes | yes |
| Source and caveat | bottom, mono | same | same | same | same | same |
| Footer | logo left, "GDC 055" right | same pattern | same | same | same | same |
| Character, photo, screen | none | none | none | none | none | none |

Where the eye lands: the hero figure, then nothing. Three of the five figures
are a percentage in the forties, so 059, 061 and 107 are the same picture to
anyone not reading. "522" is a sample size, so the biggest thing on that card
means nothing on its own. 057 has no figure at all and is a headline on cream.

**Twelve carousel covers** (`content/motion/GDC-060`, `062`, `063`, `066`,
`084`, `085`, `086`, `099`, `100`, `101`, `102`, `103`, each
`carousel/gdc-NNN-slide-1.jpg`):

Every one has the same grey white paper texture, "GUIDED CHILDHOOD" in small
mono capitals top left, a small mono kicker, two to four lines of black Nunito
starting a third of the way down, one line under a yellow highlighter stroke,
"EVIDENCE FIRST. CHILDREN FIRST." bottom left and "1 / 5" bottom right. No
character, no figure as a graphic, no picture. The lower 55 to 60 percent of
every cover is empty paper.

The inside pages are the same layout again. The first phone deck promises
"Every number on one card" on its cover and then delivers five more text slides
(`content/motion/GDC-102/carousel/`). There is no card.

**Would a stranger tell them apart? No.** At feed size on a phone a 1080 wide
image is shown at roughly a third of its size. The headline survives at about
17 points. The kicker, the footer, the source line and the caveat fall to about
7 to 9 points and are not read. What is left is "pale rectangle, a few bold
words, a yellow stripe", twelve times. Across all three templates used since
October (serif terracotta card, Nunito cream card, paper carousel) the read is
the same: another one of those.

Two smaller faults on the cards themselves:

- "GDC 055" is printed on every public card. `config/content-engine.json` lists
  GDC numbers under `neverOnPublicGraphics`. It tells a reader this is item 55
  off a line.
- The 21 November film shows "GDC 057" on screen, which
  `content/gdc-post-register.md` already flags.

## 4. Judgement by visual type

| Type | What it adds beyond the words | Reads on a phone | Looks templated or AI made | Shows anything real |
|---|---|---|---|---|
| Research stat card | A source and a caveat in one frame, which is honest. Otherwise it repeats line one of the post | Headline and figure yes. Source and caveat no | Templated. Clean, but identical every time | No |
| Card film (14 seconds) | Nothing. Fully built by second four, then still. Views ran 31 to 98 a post | Same as the card | Templated | No |
| Paper carousel PDF | A swipe structure: finding, limit, what it does not show, what to do. Each page holds less than one sentence of the post | Headline yes. Kicker and footer no. Half of each page is blank | Templated. The paper is a texture, not paper | No |
| Paper carousel as film | Nothing over the PDF. 38 seconds of text cross fades | Yes | Templated | No |
| Real screen as an image | Proof the thing exists. But the 14 December crop is a page of paragraphs, so it is a second post to read, not a picture | Title yes, body small | No. It looks like a real page | Yes |
| App films (not posted here) | Shows the loop: ask, words, check in, sorted. The one thing words cannot do | Yes, built for vertical | Polished and branded, reads as an advert. Hands in the hero film are generated plates, and it says "example family" | Yes, real screens |
| Handwritten note pictures (October, November) | A change of texture | Yes | They read as generated: the handwriting is too even. `plans/2026-11-13-chatgpt-visual-feedback-weighed.md` already said a note is only honest in Justin's own hand | Unclear. If generated, no |
| Founder journey pictures (family account) | Mood | Yes | Labelled "recreated from memory with AI" (`content/brand-story/founder-journey/images/`) | No |

Against the house rule: `brand/GDC_SOCIAL_VISUAL_SYSTEM.md` section 14 says
"wherever a post can show the real thing, it does". On LinkedIn in this window
one visual in sixteen did.

The repo holds one real photograph of Justin
(`videos/guided-childhood-intro/capture/assets/justin-phillips-founder-of-guided-childh.png`,
the site headshot). There is no photograph of a classroom, a printed lesson, a
real fridge chart, his desk or his handwriting.

## 5. Consistency against repetition, tested directly

**The case that it is repetition.**

- Same day order, 16 November to 15 December:

  | Format | Impressions in posting order |
  |---|---|
  | Card film and carousel film | 266, 121, 121, 91, 69, 73 |
  | Paper carousel PDF | 468, 259, 108, 79, 205 |
  | Text, full posts only | 317, 356, 519, 827, 413, 181 |

  The two templated formats each opened at their best and fell. Text did not.
- The first paper carousel (GTA VI, 468) became the rule on 26 November and the
  default on 14 December (`config/content-engine.json`, `evidenceCarousel`).
  The next four averaged 163. The rule was written from one post, and
  `content/analytics/visual-performance-2026-12-14.md` says so itself: "one
  crinkled paper piece, on one topic".
- The cover gives a returning reader no reason to think this one is new.

**The case against reading too much into it.**

- Five and six posts a group. The repo's own floor is five before ranking.
- Topics differ. GTA VI is a household name; a Scottish evidence review is not.
- The whole account was falling in the same weeks, and the last rows were read
  young.
- Formats and topics were never crossed: no strong story went out twice, once
  with and once without the template.

**My reading.** The research card and the paper page have very likely become a
signal to skip for anyone who has seen two of them, because nothing on the
cover changes except the words, and the words are also in the post. I cannot
show that it lowers distribution. I can show that it adds nothing, that it
wears out, and that the best post of the period carried no template at all.
That is enough to stop making it the default.

One more thing the queue shows: at least eight more paper covers are already
built and waiting (`content/motion/GDC-084`, `085`, `086`, `101`, `102`, `103`,
and four newsletter decks in
`content/packs/2026-12-14-phone-is-not-the-worry/carousels/`). Left alone, the
next 30 days will look exactly like the last.

## 6. Options, using only what exists or what a phone can make

### A. The classroom artefact as the image

The fake health scare is `schools/public/clips/fakes/breakfast.jpg`: a worried
scientist, a cereal bowl, a red CONFIRMED banner, "SHARE BEFORE IT'S DELETED".
The three giveaways are visible: the nonsense bottle label, the squiggle name
badge, the bowl handle that goes nowhere. It is the only image in the repo that
would stop a thumb, because it looks like the thing parents fear.

- **Production.** Open the free taster lesson, slide 25, round one of spot the
  fake, tap "Show the rest" so the three rings are drawn, and take a screenshot.
  The "Made for this lesson" badge is on screen. No generation, no cost.
- **Guard.** It is a generated person, so it must never travel unlabelled. The
  rings and the badge must be inside the image, large enough to survive a crop.
  If the badge is small at feed size, photograph the screen instead so the
  laptop or whiteboard edge shows it is a lesson.
- **Do not use** `schools/public/clips/fakes/captain-still.jpg` on LinkedIn. It
  is a realistic invented young man with one subtle giveaway. It belongs in the
  lesson, where it is explained.
- **Beats text when** the post is about something a child looks at: a fake, a
  feed, a group chat, a settings screen. The reader can play along.
- **Text is better when** the point is a study and its limits. There is no
  artefact to show.
- **First test.** The 8 December words did 827 with no picture. In early
  January, post the picture with two or three true lines of Justin's own, along
  the lines of "Three things give this fake away. Can you find them?" That is
  the same story with the format changed, which is the cleanest comparison
  available. No claim about how a class did unless it happened.

### B. Original app demonstrations

- **Production.** iPhone screen recording with the microphone on. Justin does
  the stage check for an example child and talks over it. 20 to 40 seconds, no
  frame, no music, no branding. Trim in Photos. Example data only, never a real
  child's name.
- Already made, if a polished version is wanted:
  `content/packs/2026-11-24-digi-30s-films/films/04-snapchat-at-ten.mp4`,
  `content/packs/2026-11-19-iphone-films/films/scripts-the-words.mp4`. They are
  vertical and read as adverts, so expect them to be treated as one.
- A still also works if it is one element, not a page:
  `content/packs/2026-12-07-social-week/images/parent-ask-390.png` ("Alfie is
  asking for 30 minutes", Yes or Not yet) and
  `content/packs/2026-12-14-social-week/images/script-say-this-390.png` (the
  words to say) are each one idea, readable at feed size.
- **Beats text when** the claim is "it does this". Fifteen seconds of the stage
  check is the proof path THE-STORY.md asks for.
- **Text is better when** the post is evidence led. A product demo on a research
  post reads as a sales turn.

### C. Genuine photographs

None exist in the repo beyond the headshot. Justin would need to take:

1. The fake on a real screen in a real room, no children in frame.
2. The study or government release he actually read, printed, with his own
   highlighter and margin notes. This is the honest version of the crinkled
   paper look, and it proves "I read the whole release".
3. A printed lesson worksheet or the star chart on a real fridge, names covered
   (`public/marketing/star-chart-fridge.png` is the render, not a photo).
4. The printed Passport on a table (`public/shop/passport_printed.webp` is a
   product shot).
5. His desk mid build: laptop, the app on screen, tea.
6. A school visit: the hall, the projector, the staff room door. Permission
   first, no pupils.
7. His own handwriting on a real note.

Never a generated person. Never his children's faces or names. Hands, backs of
heads and objects only where family is involved, and only GREEN scenes from
`content/brand-story/founder-context.md`.

- **Beats text when** the post opens on Justin: something he read, built, got
  wrong or saw.
- **Text is better when** no true photo fits. A photo bolted on is worse than
  none.

### D. Founder to camera, 30 to 60 seconds, captions

- **Production.** Phone on a shelf at eye level, window light, landscape.
  One take, one idea, first sentence is the finding. Captions burnt in with the
  existing `talking-head-video` skill, which is local and free. No intro card,
  no logo sting.
- Evidence it may suit him: the 2 November reel of Justin to camera drew the
  most interactions of any of 33 reels on Instagram
  (`content/analytics/visual-performance-2026-12-14.md`). On LinkedIn it has
  never been tried in this period. Every "video" posted there was a text card.
- **Beats text when** the post is a judgement or a change of mind. A face
  carries "I am not going to use this study that way" better than a card.
- **Text is better when** the post is figure heavy. Numbers are hard to follow
  by ear.

### E. Handwritten or whiteboard sketch

- **Production.** A real pen and paper, or a whiteboard, photographed. Ideas
  that are already diagrams: the staircase and the wall (EU 13, 15 against UK
  16), 13, 16, 18 on one line for TikTok, the clock against what the feed kept
  sending. The last one already works as a drawing in
  `content/packs/2026-11-11-gdc-058-motion/frames/beat-2-what-kept-arriving.png`,
  the only visual in the set that explains a mechanism.
- **Beats text when** the idea is a comparison or a sequence.
- **Text is better when** the sketch would just be the words written out. That
  is the paper carousel again.

### F. Before and after of something he built

- **Production.** Two screenshots side by side. The 7 December Mumsnet post
  (96 impressions, text) said a bedtime line "could be argued down by any child
  in seconds" and was fixed. Show the old line and the new line. The old copy is
  in git history.
- **Beats text when** the story is "a parent told us this was wrong, here is
  what changed". It is specific, humble and impossible to fake.
- **Text is better when** the change needs a paragraph of context to matter.

## 7. A visual policy for a 30 day test

### Stop

1. The 14 second card film and the carousel film as LinkedIn video. Lowest
   format, nothing added.
2. The paper carousel as the default for every evidence story. Pause the
   `default` line in `config/content-engine.json` for LinkedIn for 30 days. It
   can carry on for Instagram Reels, where it did well.
3. GDC numbers on any public graphic.
4. Any generated picture standing in for a real one on LinkedIn: the note
   pictures unless they are truly Justin's hand, and the recreated photos.
5. A screenshot of a page of paragraphs as "the image".
6. Attaching a visual because the pack has a slot for one.

### Keep

1. **Text only as the lead format for evidence posts.** It is the best average
   and it produced the best post.
2. **The single figure card, rationed.** At most one in the 30 days, and only
   when one number is the whole story ("1 in 7" qualifies, "522" does not).
3. **One paper carousel at most**, six to eight pages, and only if the cover
   carries something other than a sentence: the figure as a graphic, or a photo
   of the real printed source.
4. **Real app stills cropped to one element.**

### Start (three formats)

1. **The classroom artefact as the image** (option A), first with the fake
   health scare.
2. **Founder to camera, 30 to 60 seconds, captioned** (option D).
3. **A real photograph of real paper**: the marked up source or a hand drawn
   sketch (options C2 and E).

Second line, if time allows: one raw screen recording of the stage check
(option B) and one before and after (option F).

### Vary on purpose

- Never the same visual type on two posts running.
- No single template more than once in 14 days.
- At least half the posts text only. They are the control.
- Before attaching anything, one question: what does this show that the first
  two lines do not say? If the answer is nothing, post text only.
- A suggested fortnight, repeated once: text, artefact image, text, founder
  video, text, real photo or sketch.

### Measure

Same checkpoint for every post, 72 hours, read from Metricool.

| Measure | Why |
|---|---|
| Impressions against the median text post of the same 30 days | Removes the account wide drift |
| Reactions, comments and reposts per 1,000 impressions | Reach alone is noisy at this size |
| Comments of substance | The 8 December post drew 6 |
| For video: views as a share of impressions, and time watched | The card films ran 31 to 98 views |
| Clicks, and stage checks by source link | The point of all of it |
| Order effect: does the second use of a format do worse than the first | The repetition test |

Record the visual on every post in `content/analytics/linkedin-post-tags.json`
before it goes out, with the file path. That has not happened since 11 November.

Decide in advance: a format with three or more posts whose median beats the
text median earns a place. Fewer than three is a note, not a ranking. Thirty
days cannot give five posts per format, so the result will be a direction, and
the write up should say so.

## 8. Not verified

- How each post looked in the LinkedIn feed.
- The files behind the documents of 3, 4 and 7 December and the images of 9 and
  10 December.
- Whether the handwritten note pictures are generated. They look it.
- Whether the falls in section 5 are caused by the look. They sit alongside it.
- Nothing in this report was generated, rendered into the repo, scheduled or
  paid for. Scratch frames are in the session scratchpad only.
