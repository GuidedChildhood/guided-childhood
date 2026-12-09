# Homepage polish: suggestions only (9 December 2026)

Justin asked for appearance tweaks only, so it looks less AI made and more
professional. No section added, removed or reordered, no copy rewrites, no
SEO. Nothing in this file has been built. Every item waits for his yes.

Method: the live homepage was screenshotted at 1440 and 390 wide and five
read-only reviewers each took one lane (top of page, typography and colour,
the six product sections, trust and footer, phone). They worked from
design-tells.md and our tokens. The pasted website video went through the
feedback filter.

History: the homepage went from thirteen sections to six on 25 November
(PR 1719), became problem then fix on 26 November (PR 1723), and gained the
star chart on 2 December (PR 1885). The design tells guard dates from
22 November (PR 1644). Those sessions ran in the cloud, so the record is the
decisions archive, not a local transcript.

## Ranked tweaks

| # | Where | What reads as AI or unfinished | Tweak | Size |
|---|---|---|---|---|
| 1 | Butter text on light grounds: about 10 heading tail words, founder rate bar, price notes, final CTA line, hero £7.99 | #EDC35F on white is 1.67:1 (large text needs 3:1). White on butter in the founder bar is also 1.67:1 | Heading words in ink with a butter underline (two or three headings at most). Ink on butter. Small notes in --ink-soft or --stage-1-text | S |
| 2 | Every section header | One formula repeated nine times: numbered mono eyebrow, italic grey line, centred H2 with a yellow tail, centred grey paragraph | Left align the header blocks at 900px and up. Drop the "1." to "6." numbers. Eyebrow in --ink-muted at 12px. Italic line at weight 500 | M |
| 3 | Hero chips (page.tsx:380 to 399) | Five floating chips with emoji icons, a glow shadow on the photo; on phone, five full width rows | 10px stage colour dot in place of each emoji, flat 1.5px border with the 3px hard drop, no float. Wrap as pills on phone. Photo shadow `0 4px 24px rgba(26,26,46,.07)` | M |
| 4 | Nav (MarketingNav.tsx, page.tsx:257) | Pill container plus backdrop blur (the glass tell). "What They Learn" stays lit in the hero, so three yellow things show at once | Plain text links, active link gets a 2px butter underline and only once you scroll to it. Remove the blur | S |
| 5 | Phone mockups | Four different glow shadows and two bezels. School week phones 570px apart, one with a blank bottom. kid-page.png is 1x and looks soft | One Phone spec: aspect 9 / 19.5, 6px ink bezel, the soft token shadow, 2x captures | S |
| 6 | Small labels | About 21 labels at 9.9px, two at 8px. Stage card headers wrap unevenly. "A · B" meta lines | 12px floor, nowrap on ages, drop the "01 ·" prefix, "KS2, Year 3 to 5" | S |
| 7 | Safe settings | Heading and paragraph over about 160px of empty band, the only section with no real screen | Trim the spare padding now. Later, a real capture of the device hub with an example family | S, then M |
| 8 | Container widths | Six sections use three widths, so card edges land at three positions | One container: 1040px, 24px side padding | S |
| 9 | Founder, testimonials, footer | Founder photo is a 160px tile that reads as an avatar. Quotes all italic, the same caps label three times, mixed name formats. Footer tags at 30 percent look like fake badges, links have no hover | Founder photo 200 by 250 (4:5). Quotes upright in ink, one name format, label in sentence case. Footer tags at 55 percent or plain links, hover underline, tighter link padding on desktop | S |
| 10 | Phone | Page is 27 screens. Five stage cards stack to about 1,650px. Side padding jumps 34, 26, 17px. Back to top button covers text. 160px gaps between sections | Stage cards as a swipe row with the next card peeking in (saves about 1,200px). One 20px side padding. Back to top 40px, only on scroll up. 52px section padding | M |

Declined from the reviewers: a 4px coloured left border on cards (the
edge stripe tell), --terracotta-dark for small text (2.58:1, fails), and a
countdown to the ban date (reads as sales urgency, breaks ban neutral).
Parked, Justin's call: the logo mark (four bars read as an analytics icon,
while the app icon is a star).

## The ban date banner

The bar still says "Spring 2027". The date is now 26 May 2027 (gov.uk,
7 December). The guide is live at /guides/uk-social-media-ban-2027.

Recommendation: keep a strip but change what it is. The dark strip can be
dismissed, has no link, and wraps to three lines on phone. Make it a light
strip (#FEF7E0 ground, ink text, 1px border under), one line, no dismiss,
and make the whole strip a link to the guide.

- Desktop: "From 26 May 2027, under 16s come off social media. The law says when, nobody says how. Read the parent guide"
- Phone: "26 May 2027: what the new law means for your child"

The alternative was a dated line in the hero eyebrow in place of "For
parents of children aged 4 to 16". It is cleaner, but it risks the
26 November finding that the site "looks like they need to be 16 so won't
work for younger". So the strip comes first.

## The video, through the feedback filter

- One headline, one line, one button, with no small labels or badges at the top: **adapt**. The hero has three mono labels, five chips and a coupon card. That is tweaks 3 and 4, plus the founding rate card lightened (no border, ink price).
- One or two changes at a time: **already built** (small PRs).
- Real photos, check any AI image for mistakes: **already built** (GDC visual system, real screens). The soft 1x screen in tweak 5 is the one gap.
- Dribbble references, used for layout only: **adapt**. Mobbin first already covers the app. For this pass, two or three calm marketing sites as references for spacing and type only.
- Floating pill menu, big modern font, rounded everything (the video's "after"): **decline**. That look is now itself a template, and it is the nav in tweak 4.
- Compress images: **park** for the SEO and speed session.
- Hostinger publishing: **decline**. We are on Vercel.

## Round two plan (Justin: "Yes, next round", 9 December 2026)

Round one shipped tweaks 1, 4, 5, 6 and the banner (PR 1948). Round two, still
appearance only, no section added, removed or reordered:

1. Section headers: left aligned at 900px and up, the italic line at weight 500.
2. Hero chips: a stage colour dot in place of each emoji, a flat border with the
   3px hard drop, no float; on phone they wrap as pills instead of five rows.
3. Middle sections: one 1040px container; Balance cards lose the coloured bars and
   the press shadow; the passport cover keeps a passport shape; no double seams;
   Safe settings loses its spare padding (a real device hub capture is later).
4. Lower half: founder photo 4:5 at 200 by 250; quotes upright in ink with the
   label in sentence case; the final CTA pill becomes a plain line; the FAQ plus
   sits in a circle; footer links tighter on desktop with a hover state.
5. Phone: stage cards as a swipe row with the next card peeking; one 20px side
   padding; back to top smaller and only on scroll up; a larger phone H1.

Not in round two: the logo mark (Justin's call), testimonial name formats (they
are real names as given), and the 2x kid-page capture.

## After merge (PR 1948, 9 December 2026)

Justin's answers: measure stage check starts for two weeks first (until 23
December), then build three things: the logo as five rising bars, the real
device setup screen in Safe settings, and a 2x recapture of kid-page.png.
