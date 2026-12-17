# Homepage finish plan, 17 December 2026

Justin: review the homepage so it does not look AI made in colour or text, take
anything useful from the ScrollCraft video, add effects around the edges, and
reach an Apple homepage level of finish. Never weaken the search work.

Five reviewers (visual, copy, type and phone, motion, search guardrails), plus
Mobbin references (Luffu, Norma, ElevenReader, Craft: one idea per section,
one real screen, lots of space, two or three colours).

## Scores today

| Lens | Score | The main reason |
| --- | --- | --- |
| Visual and colour | 6/10 | About 14 pastel fills fighting; every section the same weight |
| Copy | 6/10 | About 3,000 words, 16 sections, 12 identical buttons; "ten minutes a day, together" is not on the page |
| Phone | 6.5/10 | H1 and H2 only 10% apart, 16 font sizes, 22 screens long, only button top right |
| Desktop | 7/10 | Body lines up to 140 characters, eight section paddings, cropped looking hero film |
| Speed | healthy | LCP about 0.3s, CLS 0 (dev numbers). The 5.6 MB hero film is the one risk |

## Locked for search (do not change without a search reason)

Title, description, canonical, the H1 "From first tablet to first phone.", the
FAQ questions and answers (they feed the FAQPage schema), the JSON-LD and its
prices, every internal link and its anchor text (asked cards, app links, guides
strip, footer), alt text, real h1/h2/h3 elements, the "social media passport"
heading, the stage cards' names, ages and lesson titles. Full list with line
numbers in the search reviewer's notes (PR body).

## The video, through our rules (feedback filter)

| Idea | Verdict | Why |
| --- | --- | --- |
| Layered depth, parallax | ADAPT | Move the Planet Friend cutouts we already have on their own planes. No sliced generated image |
| Text behind the subject | DECLINE | Needs a generated cut out photo, hurts reading, is the template look |
| Clean scroll reveals | ADOPT | Already our rule |
| One layer changes colour on scroll | ADAPT | Section ground eases between our own tokens |
| Hover micro animations | ADOPT | Small lift, no bounce, hover devices only |
| Consistent characters | ADOPT | Our five cutouts are the cast, never regenerated |
| Image model layers or "enhanced" shots | DECLINE | Visual system: approved assets and real screens only |

## Phase 1: the finish (no wording changes, nothing locked touched)

1. One type scale: H1 to H2 ratio 1.27 on a phone, five body steps not sixteen, body never under 16px, 1.6 line height, desktop lines capped at about 64 characters.
2. One spacing scale: feature sections 56 to 80px, strips 32px, fixed gaps inside sections. Removes about 30 `!important` overrides and the dead hero CSS.
3. Colour: stage pastels only where they mean a stage (stage row, stamps). Butter is the one accent. Inside cards, question cards, DiGi header and passport notes go cream.
4. Edges: one border or one shadow, never both; 1px hairlines; nested radii with one device radius; layered soft shadow and a 1px inner highlight on white cards; hand typed hex to tokens; footer contrast fixed.
5. One primary and one secondary button style, one size.
6. Two moments get real scale: the Inside phones and the passport on a full bleed ground. Mono eyebrows on about four headings, not eleven.
7. Hero film: the check chips move off the top edge, the film starts on small phones, sharper poster.
8. Phone app feel: tap targets 44px, safe areas on, pinch zoom back, swipe rows with dots, card press feedback, two column footer.
9. Fix the bouncy easing the design guard bans (six curves in globals.css, power3 in the reveals).
10. Search gains: wrap the page in `<main>`.

## Phase 2: motion and depth (GSAP only, one moving thing per screen, reduced motion respected, hero never animated)

1. Passport stamps land one by one as the book crosses the screen; gold foil line draws.
2. The gold pathway draws through the five stage cards.
3. The three hero friends drift on separate planes as the hero scrolls away.
4. Headings below the fold reveal by line.
5. The ground eases from cream into the stage tint before the passport.
6. The DiGi conversation plays when you reach it.
7. The result phone arrives with a small scale on scroll.
8. Hover lifts on cards and the stage friends.
9. Phone only: a sticky gold "Find my child's stage" bar at the bottom once the hero button has gone, hidden when another gold button is on screen.

## Phase 3: words and length (needs Justin, voice review on every line)

Takes the page from 22 phone screens to about 14. Proposed, not built:
- Hero line: "Ten minutes a day, together. Fewer fights over screens, and ready for a phone by 16."
- Hero small print to "Three questions, two minutes. Free for 4 days, no card."
- Cut repeats: the third RSHE line, the second founder paragraph, the repeated free line, the repeated family photo, the balance tiles; merge the three question blocks into one while keeping every guide link.
- Cut body buttons from 12 to about 6.
- Mobile header "Get Started" to "Find my child's stage" wording, so one hook everywhere.
- Smaller heading rewrites the copy reviewer listed (testimonials, science box, asked cards).

## Phase 4: the film (needs the film editor)

Trim the near empty cream opening (first 2.5 seconds) and the dissolves through
cream. Keep `preload="metadata"`.

## How it ships

Phase 1 and 2 as one draft PR, checked at 390 and 1440 with screenshots and the
guards (design-tells, hex ratchet, larger text, tsc). Phase 3 only after Justin
approves the words. Nothing on the locked list changes.
