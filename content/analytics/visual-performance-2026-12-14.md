# Visual performance review, 14 December 2026

Asked for by Justin on 14 December 2026: "review the metrics, the clear winner
on some platforms is the crinkled paper with highlights, build it into the
engine". Read only from Metricool (brand Justin Phillips, 1 November to
14 December 2026). Nothing was scheduled, posted or changed there.

## The short answer

Justin is right, and the numbers say where. The crinkled paper evidence
carousel (GDC 064, GTA VI, 23 November) is the best performing piece we have
on **Instagram Reels**, and the best **document** we have posted on LinkedIn.
It is not the best format on LinkedIn overall: plain text still leads there.

## Instagram Reels (33 reels)

| Reel | Views | Reach | Note |
|---|---|---|---|
| 11 Dec, Snapchat at 10, Ofcom 32% | 1,260 | 1,103 | evidence led, look to be confirmed by Justin |
| **23 Nov, GTA VI, crinkled paper** | **1,237** | **1,059** | the evidence carousel as motion |
| 2 Nov, account change, Justin to camera | 703 | 451 | 30 interactions, the most of any reel |
| 11 Dec, lesson clip "turn it over" | 563 | 464 | 9 shares |
| Median of all 33 | about 137 | | |

The GTA VI reel did about nine times the median reel. Instagram **feed**
carousels in the same weeks sat at 43 to 163 views (the founder story post on
19 November, a still image, reached 331). So on Instagram the winner is the
crinkled paper look **posted as a Reel**, not as a swipe carousel.

## LinkedIn (37 posts)

| Format | Best | Notes |
|---|---|---|
| Text | 5,607 (Manchester study, 8 Nov) | text still leads the account |
| Image | 1,241 (Meta whisper strategy against Haidt, 7 Nov) | |
| **Document** | **467 (GTA VI, crinkled paper, 23 Nov)** | best of seven documents; the others 77 to 316 |
| Video | 266 | every video under 300 |

## TikTok and Facebook

TikTok views run 103 to 828 with no clear format winner; the GTA VI piece was
not posted there in this window, so it is untested. Facebook is too small to
read (3 to 61 impressions a post).

## How sure is this

One crinkled paper piece, on one topic (a big game launch), so topic and look
cannot be separated yet. It is a strong lead, not a law. The rule below makes
it the default and keeps measuring it.

## What changes in the engine

Recorded in `config/content-engine.json` under `visual.evidenceCarousel.performance`:

1. Every evidence led story gets the crinkled paper carousel by default.
2. On Instagram it goes out as the **portrait motion Reel** (`--motion --portrait`),
   with the swipe carousel second, not the other way round.
3. On LinkedIn the text post stays the lead; the carousel goes out as a
   document on a different day, never as the only version of a strong story.
4. TikTok gets the portrait motion as a test, logged against the Reel.
5. Each one is logged here at two weeks so the rule can be changed by numbers.

## Needed from Justin

Answered 28 December 2026. The 11 December Snapchat Reel did use the crinkled
paper. So did five Reels on other subjects, with a median of 219 views. The
three on a named app or game had a median of 1,306. So the paper is no longer
the default: rule 1 above is replaced by `visual.variety` in the config.
