# GDC 102: The right age for a first phone, every number on one card

STATUS: ON HOLD, 23 December 2026. Approved by Justin on 10 December, but it called the age 16 change "the law" and Parliament has not approved it yet. The words below are corrected; the PDF, the image and the motion still carry the old slide 3 and must be rendered again before it is booked. It missed its 23 December slot. Offer it from 5 February, after the 30 day test, because 131, 137 and 113 already cover the first phone. Claimed 10 December 2026.
The reference card from the reach diagnosis (change 10, Donnelly's format in our
lane): one card that answers the question parents ask most, every row sourced.

**CHECK BEFORE POSTING:** the Ofcom 56 and 83 percent line. Ofcom's site blocks
automated reading, so it is confirmed only from search summaries of the PDF, not
the page itself. Open the PDF in a browser, find "56%" and "83%", note the page.
If it does not match, the Ofcom line comes out of the post and slide 3.

Suggested slot: the first free day after Tue 22 Dec, or January. It is evergreen.

## LinkedIn

Everyone wants to know the right age for a first phone. So I put every number I could find on one card.

The apps have their own. WhatsApp says 13. TikTok says 13 for an account, 16 for direct messages and 18 for going live.

The government has one. It plans to move social media to 16 from 26 May 2027, once Parliament approves. On smartphones, it says it will consult on advice that primary age children should not have one.

Other families have one too. Ofcom found 56 percent of ten year olds have their own mobile phone, and 83 percent of eleven year olds, according to their parents. The jump is the move to secondary school.

None of those numbers is about your child.

What tells you more is what they can already do. Would they tell you if a message made them uneasy? Do they know a feed is choosing what they see? Do they know who can contact them?

Our stages put it roughly like this: a basic phone if they need to reach you, a smartphone with limits around the move to secondary, and agreed family guidelines from thirteen.

Save this for the night the phone question comes up.

## First comment

The sources:

WhatsApp UK terms (13): https://www.whatsapp.com/legal/terms-of-service-uk
TikTok terms (13, 16 for direct messages, 18 for LIVE): https://www.tiktok.com/legal/page/eea/terms-of-service/en
UK government, 7 December 2026 (16 from 26 May 2027, for in scope services): https://www.gov.uk/government/news/childhood-first-government-raises-social-media-age-to-16-from-may-2027
Ofcom, Children and Parents: Media Use and Attitudes Report 2025-6 (parent reported, fieldwork November 2025 to February 2026): https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/media-literacy-research/children/2026-children-and-parents-report/children-and-parents-media-use-and-attitudes-report-2025-6.pdf

One page for each age from 8 to 14, with what children of that age are usually ready for: https://www.guidedchildhood.com/should-my-child-have-a-phone?utm_source=linkedin&utm_medium=social&utm_campaign=gdc-102

## Instagram

Everyone asks the right age for a first phone. Here is every number we could find on one card.

WhatsApp says 13. TikTok says 13, then 16 for messages and 18 for going live. The UK plans 16 for social media from May 2027. And most children have a phone by the end of Year 6.

None of those numbers knows your child. What tells you more is what they can already do, like coming to you when a message feels wrong.

Save it for the night the question comes up. One page for each age, 8 to 14, is in our bio.

## Facebook

Everyone asks the right age for a first phone. So we put every number we could find on one card.

The apps each set their own: WhatsApp says 13, TikTok says 13 for an account, 16 for direct messages and 18 for going live. The UK plans 16 for social media from 26 May 2027, once Parliament approves. And Ofcom found most children have their own phone by eleven, according to their parents, with the big jump at the move to secondary school.

None of those numbers is about your child. What tells you more is what they can already do. Would they come to you if a message made them uneasy? Do they know who can contact them?

Save this for when the question comes up. We have one page for each age from 8 to 14, with what children of that age are usually ready for:
https://www.guidedchildhood.com/should-my-child-have-a-phone?utm_source=facebook&utm_medium=social&utm_campaign=gdc-102

## Visual

LINKEDIN: five page paper carousel (`content/motion/GDC-102/`), PDF document post. This is the card people save.
INSTAGRAM: the same five slides, 1080 by 1350.
FACEBOOK: slide 1 as a single image.
MOTION: silent motion of the five slides.

## Sources

| Claim | Where | Checked |
|---|---|---|
| WhatsApp 13 in the UK | WhatsApp UK terms, via `lib/app-safety/apps.ts` | already verified in the app guide |
| TikTok 13, 16 for direct messages, 18 for LIVE | TikTok terms, via `lib/app-safety/apps.ts` | already verified; same as GDC 081 |
| 16 from 26 May 2027, in scope services | gov.uk release, 7 December 2026 | 10 Dec, citation verifier, CONFIRMED |
| 56 percent at 10, 83 percent at 11, own mobile phone, parent reported | Ofcom 2025-6 report | 10 Dec: page read blocked (403); search summaries of the PDF agree. CHECK BEFORE POSTING |
| Stage guidance | `lib/age-questions/phone.ts`, `lib/content/stages.ts` | our own product |

Not claimed: any single right age; that a phone causes harm; any outcome for a child.

Proof path: `/should-my-child-have-a-phone` and the eight age pages (`lib/age-questions/phone.ts`).

## VOICE REVIEW

```
VOICE REVIEW, 10 December 2026, Claude Code
Voice: Justin (LinkedIn), family (Instagram, Facebook)
Guard: PASS (npm run ai-tells, including the humaniser phrases added 10 Dec)
Meter: mean 10.9 words, spread 65 percent (his 12.8, 79)
Changed: "None of those numbers has met your child" became "None of those numbers is about your child" (081 used "has met your child"); no personal claim about how often Justin is asked, because it cannot be checked
Scenes: none
Ten checks: 1 to 10 PASS. One call to action: save. Openings and endings: no match with the last ten.
Read aloud: PASS
Verdict: CHANGES MADE
```
