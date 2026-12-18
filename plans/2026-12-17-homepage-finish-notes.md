# Homepage finish: the reviewers' line notes (17 December 2026)

Line numbers are app/page.tsx at origin/main 08afa21f9 unless a file is named.
Plan: plans/2026-12-17-homepage-finish-plan.md. Justin approved all phases,
words included (17 December 2026).

## LOCKED for search (change only with a search reason)

- Metadata 33-54: title (39), description (44, fitted by lib/seo/meta.ts:77), `path: ''` (45). SITE_URL (26).
- H1 347-349 "From first tablet to first phone." Only H1. Keep size change only.
- H2s keeping their nouns: "Know what school teaches" (527), "Getting the balance right" (604, may become a stronger search phrase, see words), "The same four questions" (493, rewrite allowed: keep the four question cards word for word), "Safe settings that grow with them" (662), "Questions parents ask us" (916), "Guides for the questions parents ask most" (972). "Inside Guided Childhood" (425), "Start free..." (804) are free.
- FAQS array 157-181 drives the visible details (920-925) AND FAQPage JSON-LD (262-265). Edit the array only. Questions word for word. Answers may be tightened, no new claims.
- JSON-LD 227-268. Offers must match pricing cards (825, 850).
- Internal links and anchor text: ASKED cards 138-141 (/should-my-child-have-a-phone, /guides/meltdown-when-screen-time-ends, /app-age-limits, /parental-controls); HOME_APPS nav 684-698 and HUB_PATH (697); guides strip 969-984 and "All guides" (973); footer 1034-1063; schools.guidedchildhood.com (763, 1045). Every CTA to /starter-pack.
- Alt text 146-148, 410, 611, 639, 675, 372, 939. Headings stay real h1/h2/h3.
- Answer shaped text: stage cards 535-570 (names, ages, key stage, 3 lesson titles), pricing facts 808-905, founder block 711-767 (no clinician claim), FAQ ban date "26 May 2027".
- Performance: hero photo stays `priority` with `sizes`; hero video `preload="metadata"` never auto, keeps width/height and `.hero-film-stage` aspect box (globals.css:502); never animate or hide anything above the fold (HomeReveals 26-32); no new libraries; no per frame state.

## Visual (6/10)

1. Pastel overload: inside cards blue/yellow/pink 146-148; asked cards stage 1-4 bold 138-141; five stage cards bold band + tint + border 540-541; DiGi header lavender 465; passport notes blue/pink PassportSection.tsx:98/106. Keep stage pastels ONLY in the stage row and stamps. Others go `--cream`/`--app-bg` with `--stage-1-text` mono labels. Butter (`--terracotta`, `--terracotta-lt`) the single accent.
2. Same weight rhythm: ten sections alternate cream/#fff each with borderTop 1px and same padding (451, 490, 521, 597, 654, 711, 772, 913, 936, 969). Drop rules where the ground changes. Give two moments real scale (Inside row; passport on a full bleed `--deep-teal` or `--passport-cover` ground). Mono eyebrows on about four headings, not eleven.
3. Hero film: desktop crop slices the app header; "Checking our reviewed research first" toast covers the bubble; mobile first frame washed out.
4. Doubled border+shadow: phone frames 6px bezel + SOFT_SHADOW (211); DiGi card (464); FAQ border + fake 0 5px 0 (919); asked card hover (globals.css:544); passport card (PassportSection:81). One or the other. Bezel to 4px.
5. Radii: 28 (211), 30 (409, 434, 674), 9 (293, 995), 18 and 4/18 (474, 497), 999 (use --radius-pill). Science box (756) and passport notes use --radius-btn beside --radius-card. Phone 30 inside card 20 nests backwards. Use --radius-card / --radius-tile, add one --radius-device.
6. Borders 1px, 1.5px (474, 692, 977, PassportSection 98/106/121), 2px (847), 6px. All 1px --border except the one 2px --terracotta best value plan.
7. Design tells: `&rarr;` on asked card links (501); 2px butter left border on proof quote (383) is an edge stripe; repeated equal card rows; three balance points (619) better as a list with the star chart leading.
8. Dead space: star chart card (632) bottom aligned text beside tall image; d01 phone cropped mid passport; app chips orphaned and "Every app, by age" unstyled (desktop d10), chips missing on mobile m12 (verify).
9. Three CTA treatments. Secondary is one style: white, 1px --border, no drop. Repeat CTAs in mid sections become text links.
10. Hex: #fff x8 (219, 301, 474, 711, 772, 863, 919, 998, 1002) to --white; HeroFilm.tsx:288 #F0C050 to --terracotta; PassportSection.tsx:38 cover gradient to --passport-cover-hi/--passport-cover/--passport-cover-lo, --passport-foil-* at 42/57; footer rgba white .5/.55/.6/.72 to two values.
11. Contrast: footer tagline .5 white (1004) under 4.5:1; science box body centred, long measure (759).
Keep: butter chunky buttons, cream ground, Nunito 900 headlines, real screens with honest captions, espresso footer, burgundy passport, real founder and family photos, one butter underline per heading, left aligned heads, pricing hierarchy, FAQ plus accordion.

## Type, spacing, phone (phone 6.5, desktop 7)

Body has `zoom:1.07` (shared/tokens.css:341). Phone sizes rendered: H1 29.6 vs H2 26.8 (ratio 1.10; causes globals.css:535 .hero-h1 !important and globals.css:1342 h2 !important); price "Free"/"99" 34.2 bigger than H1; 16 sizes on phone, 17 on desktop. --text-base vs --text-md nearly equal (remap globals.css:1335-1341).
Under 16px on phone: bubbles .85rem (globals.css:414, 427); hero fine print (globals.css:538); asked links (501); pricing buttons (891); close fine print Nunito on --text-xs (958); HeroFilm.tsx:274 caption xs; HeroFilm.tsx:270 1.08rem; HeroFilm.tsx:203-207 10.5/14.5/13px.
Line heights: seven values 1.5 to 1.85. Use 1.6 body, 1.55 leads.
Long lines desktop: founder 743, 746 (102/96 chars) -> 62ch; science 759 (140) -> 64ch left; FAQ 923 -> 64ch; hero fine print 368 -> 46ch.
Eyebrow tracking six values; tokens.css:383 .12em -> .08em; delete page.tsx:221 phone .06em rule and globals.css:530 (nowrap clips at 320); inline restated eyebrows 403, 685.
Section padding: eight desktop values; phone forced 44 by globals.css:1346; proof gets 56+56 for two lines. Scale: feature sections clamp(56px,2.5rem + 3vw,80px) 24px; strips (proof 378, guides 969) 32px; eyebrow to H2 12, H2 to lead 12, lead to content 32, content to button 32, card gaps 12 phone / 20 desktop.
Fix list:
1. H2 page.tsx:221 -> clamp(1.375rem,.75rem + 2.6vw,2.7rem), delete globals.css:1342; H1 347 -> clamp(1.75rem,.8rem + 3.9vw,4.2rem), delete globals.css:535.
2. Hero sub 355 clamp(.9375rem,.8rem + .55vw,1.1875rem) lh 1.5, delete globals.css:536; fine print 368 --text-sm lh 1.45 maxWidth 46ch, delete globals.css:538; hero button 364 use .btn-lg, globals.css:537 keep width:100% only.
3. Add `.btn-lg{font-size:var(--text-md);padding:16px 32px;min-height:52px}` to tokens.css after :426; remove inline font/padding on gold and outline buttons (364, ~388, ~509, ~575-578, 668, 749, 954, PassportSection 118, 121); delete globals.css:1344; pricing button 889-895 use btn btn-lg (today radius 14, 3px drop, 13.9px).
4. Delete inline section padding (396, 423, 451, 490, 521, 597, 654, 711, 772, 913, 936, PassportSection:16); add `.home-v2>section:not(#hero){padding:clamp(56px,2.5rem + 3vw,80px) 24px}` and `.home-strip{padding:32px 24px}`; delete page.tsx:221 phone 56px rule and globals.css:1346.
5. Phone remap --text-md:.9375rem; desktop leads (~404, 460, 529, 606, 664, PassportSection:26) to --text-lg lh 1.55; body lh 1.6 (621, 635, 743, 746, 786, 923, 950).
6. Line lengths as above.
7. Small text to floor as above; drop `&rarr;` at 501.
8. Tap targets: delete footer `padding:6px 0!important` (page.tsx:221); announcement bar globals.css:742 padding 12px; 763 and 973 inline-flex minHeight 44; footer email 1027 padding 8px 0; logo link ~299 44x44.
9. Hero film: HeroFilm.tsx:162 threshold .6 -> .35; globals.css:508 .hero-checks off the top edge (bottom:110px); the empty cream opening 0 to 2.5s is a film re-cut (phase 4, not now).
10. Star chart 632 alignItems flex-start; 639 flex 0 1 340px maxWidth 340.
11. Pricing min-heights 864, 867, 877 into @media(min-width:841px); then drop globals.css:1390-1391 !important.
12. Dead CSS in page.tsx:221: .hero-circle, .chip, .chip-row, .hero-passport (nothing renders them since 15 Dec).
13. Stage row: inline grid at 540 into a .stage-row class; one 84% peek for all swipe rows (globals.css:551, 1412, page.tsx:221).
14. Radii nest: frames 24 inside 20 cards, or cards 28.
App feel: app/layout.tsx:120 viewport add viewportFit 'cover', remove maximumScale 1, themeColor #FFFFFF; swipe rows with dot pagination; asked cards as a swipe row at 560 and under; `:active{transform:scale(.98)}` on asked and guide cards; two column footer links on phone; header 56px on phone.

## Words (6/10): approved by Justin, voice review on every line

~3,000 words, 16 sections, 12 body CTAs. "Ten minutes a day, together" is not in the static copy (THE-STORY section 1).
1. Hero sub 356 -> "Ten minutes a day, together. Fewer fights over screens, and ready for a phone by 16." (check THE-STORY: phone AND social media by 16; keep it true)
2. Hero fine print 369 -> "Three questions, two minutes. Free for 4 days, no card."
3. Close body 951 -> "Start tonight. One account covers all your children." (check the one account claim in pricing/THE-STORY); cut eyebrow 944.
4. Proof bar RSHE line 381: cut (third copy); keep the quote, without the edge stripe.
5. Balance H2 604 -> "Screen time that ends without a fight" (adds a search phrase); body 607 -> "Jobs earn stars, stars become minutes, and a timer you both see ends it. The timer is the bad guy, not you."
6. Passport body PassportSection.tsx:27 + lib/content/passport.ts:73 -> "Earned one stage at a time, like a driving licence. Each stamp is a skill they have learned, and it still completes by 16 if you join late." Keep the "social media passport" H2.
7. Science box 757/760 -> "How we keep it current" / "We read the leading researchers and live data from national bodies, the NHS and NSPCC among them. DiGi is tested every Monday against a set of hard cases, and a person decides what joins the research library twice a month." (verify each fact in the repo before using; drop any you cannot prove)
8. Asked H2 493 -> "Four questions every parent asks" (cards word for word).
9. Curriculum body 531 -> "Short lessons on the RSHE topics school covers, in order for their age, so you get there first at home."
10. DiGi body 461 -> "It knows your child's age and what you told it last week. A free chatbot starts from zero every night."
11. Settings body 665 -> "Step by step, for the phone, tablet and console they actually have. Every two weeks DiGi asks what is new, and the settings loosen as they are ready." (verify the two weeks cadence in code)
12. Testimonials H2 777 -> "What parents tell us".
13. Mobile nav HeaderActions.tsx:88 "Get Started" -> "Find my stage" style wording matching the one hook (keep short enough for 390).
14. FAQ: "What is Guided Childhood" answer to two sentences; remove stock lines "built on this nuanced research, not panic", "Arriving with habits beats arriving with rules", "not just supervised". Questions word for word.
15. Pricing "First 50: lock in £7.99/month for life" hard coded near 831 can go stale: drive it from the same founder count FounderBadge uses, or check how.
Length cuts (22 phone screens to about 14):
- Guides strip: KEEP its links (locked), make it compact; it may merge with the asked cards into one questions block as long as every link and anchor stays.
- Proof bar: quote only or drop (Joanne repeats in testimonials).
- Balance: heading, one line and the fridge chart; drop the three tiles (615) and the kid phone.
- Passport: cut the "Settings that grow with them" note (repeats the next H2 word for word); "Start at any age" to one line.
- Founder: cut the second paragraph (747); science box to one line under it.
- Close: cut the photo (repeats the hero image).
- Result section eyebrow 399 drops once the hero says three questions.
- Body CTAs 12 -> about 6: keep hero, result, curriculum, pricing, close (+ sticky phone bar).
Leave alone: H1, "social media passport", FAQ questions, app links, asked question cards.

## Motion (phase 2)

Existing: gsap ^3.15 + ScrollTrigger in HomeReveals (.fu batch, Inside phones rise scrub .6, stat counters). HomeReveals uses power3.out 0.7s -> power2.out <=0.6s. globals.css overshoot curves at 509, 517, 783, 876, 984, 1302 (cubic-bezier ...1.56, 1.275, 1.2) -> remove.
Assets: public/digi-squad/friends/{pebble,bloop,orbit,nova,cosmo}.png (512px transparent); DiGi via shared/components/DigiCharacter.tsx; components/pathway/PassportBook.tsx and StageRoad.tsx (code drawn); real screens public/marketing/*.png. NOT: Digi.png (retired robot), DiGi-star.png (no alpha), passport-*.png (old cover, real child's name).
Effects, in order: 1 passport stamps land by scroll (desktop pin via gsap.matchMedia min-width 768, phone once stagger), foil line draws; 2 gold path (#EDC35F / StageRoad) draws through the stage cards; 3 hero friends drift -8/-16/-24px ease none scrub (never the film or H1); 4 h2 line mask reveal (SplitText lines only, below the fold, no split when reduced); 5 ground cream -> stage tint before passport via CSS animation-timeline:view() in @supports; 6 DiGi conversation plays once at 80%; 7 result phone scale .94 -> 1 scrub, transform only; 8 hover lifts in @media(hover:hover) only; 9 phone sticky gold bar once the hero button scrolls away, hidden when any in page gold button or the footer is on screen, safe area padding, DigiGreeter lifted above it, BackToTop off on phones.
Rules: one gsap.context, gsap.matchMedia with prefers-reduced-motion: no-preference, transform and opacity only, content visible without JS, one moving thing per screen, no blur nav/glass, no bounce, nothing over .6s, no grain, no scroll jacking.
Edges: layered soft shadow `0 1px 2px rgba(26,26,46,.04), 0 8px 24px rgba(26,26,46,.06)`; inner highlight `inset 0 1px 0 rgba(255,255,255,.7)`; nav hairline + faint shadow after 8px scroll (no blur); tabular-nums on counters; mask-image edge fades on the app logo row and any ticker; butter ::selection and :focus-visible ring 2px offset; scroll-margin-top on anchors.

## Search gains while in there

1. Wrap everything between header and footer in `<main>` (on the search plan, not done).
