# Page finish: make a page look hand made, not AI made, at an Apple level of polish

A repeatable brief for Codex (or any coding agent). It is the exact method
used on the Guided Childhood homepage on 17 December 2026 (PRs 2055, 2057,
2059, 2060, 2064, 2065, 2066), written so it can be run again on any page.

How to use it: give the agent this file and one line, for example
"Follow prompts/codex-page-finish.md for app/page.tsx". For a client site,
swap the BRAND INPUTS section for that client's own brand and voice files and
leave the method alone.

---

## 0. Brand inputs (swap these per client)

Read these before anything else. They win over any general taste rule below.

- Story and audience: `THE-STORY.md` sections 1 to 3 (the one line story,
  the perfect customer, what the product actually does).
- House rules: `CLAUDE.md` (NON NEGOTIABLES and DESIGN SYSTEM). In short: no
  dashes in any copy; Nunito plus IBM Plex Mono only; colours only from
  `shared/tokens.css`; chunky buttons with a 16px radius and a `0 5px 0`
  drop; every call to action goes to `/starter-pack`; GSAP is the only
  motion library; never a regenerated character, never an invented screen.
- Voice: `.claude/skills/founder-voice-review/SKILL.md` and `npm run ai-tells`.
- Design tells (the machine made look): `.claude/skills/uiux-pro-max/design-tells.md`
  and its guard `node scripts/check-design-tells.mjs`.
- Approved assets: `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`.

---

## 1. Claim the page first

1. `git fetch origin main`, branch from it, and check no open pull request or
   recent branch already touches the page. If one does, stop and say so.
2. Open a DRAFT pull request at once with the plan file only. That draft is
   the lock other sessions see.

## 2. Measure before you touch anything

1. Run the site locally and take viewport by viewport screenshots at 390 by
   844 (phone) and 1440 by 900 (desktop), scrolling the whole page. Keep them
   as the BEFORE set.
2. Record: page height on the phone (in screens), word count, number of
   sections, number of call to action buttons, number of distinct font sizes,
   console errors, and a list of every link href on the page.

## 3. Review through five lenses, one at a time

Write every finding with its file and line into
`plans/<date>-<page>-finish-notes.md`. Score each lens out of ten.

1. **Search guard (do this first).** List what must NOT change without a
   search reason: title, meta description, canonical, the H1, H2s that carry
   search phrases, FAQ questions and their schema (edit the data array only so
   page and schema stay identical), structured data and its prices, every
   internal link and its anchor text, image alt text, real h1/h2/h3 elements.
   Note performance risks: the LCP image must stay `priority` with `sizes`,
   any video stays `preload="metadata"`, nothing above the fold may be hidden
   or animated by JavaScript.
2. **Visual and colour.** Look for: too many pastel fills competing (keep
   stage or category colours only where they carry meaning, one accent colour
   everywhere else); every section the same weight (same ground, same top
   rule, same padding, same eyebrow plus italic line plus heading template);
   borders and shadows doubled on the same box; radii that do not follow one
   scale or nest backwards (an inner radius bigger than its card); more than
   one secondary button style; hand typed hex instead of tokens; weak
   contrast; arrow glyphs and coloured edge stripes.
3. **Words.** Count repeats (the same point made two or three times), count
   buttons, find lines that read as generic or machine written, check every
   claim has proof in the product. Lead with the problem the reader already
   feels, then the outcome, then the small cost last.
4. **Type, spacing and phone feel.** Measure rendered font sizes: the H1 must
   be clearly bigger than the H2 on a phone (ratio 1.25 or more); no more than
   about five body sizes; body text never under 16px on a phone (mono labels
   and captions may be 12 to 15px); body line height about 1.6; desktop lines
   no longer than about 64 characters. One spacing scale: feature sections
   `clamp(56px, 2.5rem + 3vw, 80px)` top and bottom, thin strips 32px.
   Tap targets 44px. No sideways scroll at 320, 375, 390 and 393.
5. **Motion and depth.** Research how Apple product pages build depth, then
   pick effects that use assets the brand already owns. Put any outside idea
   (a video, another AI's review, a client's reference) through a filter:
   ADOPT, ADAPT, PARK or DECLINE, with the reason against the house rules.
   Generated images and text tucked behind a cut out subject are DECLINE for
   this brand.

Also pull two or three real reference screens (Mobbin if available) for the
page type and note the pattern, never the brand.

## 4. Write the plan and stop for approval

`plans/<date>-<page>-finish-plan.md`: the scores, the locked list, the filter
table, and four phases. Show the plan to the owner and WAIT. Words are never
changed without an explicit yes.

- Phase 1, the finish (no wording changes).
- Phase 2, motion and depth.
- Phase 3, words and length (needs the owner's yes, voice checked line by line).
- Phase 4, anything that needs a separate maker (a film re cut, a photo).

## 5. Phase 1: the finish

- One type scale and one spacing scale, set on the base styles. Remove the
  `!important` overrides instead of adding more.
- One accent colour. Category colours only where they mean the category.
- One edge per surface: a 1px border OR a soft shadow, never both. One
  device radius for phone frames, nested correctly inside card radii.
- One primary button and one secondary button, one size class.
- Give two moments real scale (for example a full width dark band for the
  signature object). Mono eyebrows on about four headings, not all of them.
- Wrap the page body in `<main>` if it is missing.
- Phone header: at Safari's larger text sizes a three item header overflows.
  Keep logo, menu and Log in on phones; drop the header call to action there
  and add a sticky bottom call to action that appears once the hero button
  has scrolled away and hides when another call to action or the footer is
  on screen, with `env(safe-area-inset-bottom)` padding.
- Footer: Contact goes to the contact page, not a mailto. Social profiles are
  visible and NAMED under a "Follow us" label (icons alone get missed), fed by
  the same single list the structured data `sameAs` uses so they cannot drift.
- Hero video: open on a designed cover image (the LCP image, `priority`),
  start playback past any blank frames, never crop text at the frame edge.

## 6. Phase 2: motion and depth

Rules: GSAP only, one `gsap.context`, `gsap.matchMedia` with a
`(prefers-reduced-motion: no-preference)` branch, transform and opacity only,
`power2.out` at 0.6s or less, no bounce, elastic or back easing, no glass or
backdrop blur, no grain, no scroll jacking, one moving thing per screen,
everything visible without JavaScript, nothing above the fold animated.

Effects that worked:

1. The signature object assembles as it scrolls into view (stamps landing
   one by one, a foil line drawing).
2. A brand path draws through a row of cards on scroll (desktop only).
3. Cut out characters the brand already owns drift on separate planes as the
   hero scrolls away (8, 16, 24px): depth without generated layers.
4. Headings below the fold reveal by line (text stays real in the page).
5. A chat example plays once when it reaches the screen.
6. A real product screen arrives with a small scale (0.94 to 1).
7. Hover lifts on cards inside `@media (hover: hover)`, press in on touch.
8. Section changes: no gradient fades between grounds (they read as a
   smudge). Set a contrasting section as one tile with rounded corners on
   the neighbouring ground; fill the corner cut outs with flat
   `box-shadow: 0 -48px 0 <neighbour colour>, 0 48px 0 <neighbour colour>`.

Check layout shift stays near zero (reserve room for any caption that changes
length) and that jumping far down the page never leaves sections blank.

## 7. Phase 3: words and length (after the owner says yes)

- Cut repeats until each point is made once; aim for about a third fewer
  phone screens and about half the buttons.
- The hero line: the reader's problem first, the outcome second, the effort
  last. Never promise an outcome the product cannot guarantee ("keeps your
  child safe"); promise what it gives ("the words", "a plan", "ready").
- Say effort as "ten minutes at a time", not "a day" (a daily duty reads as
  failure when missed). Never imply a milestone later than reality (most
  first phones come around 9 to 11; 16 is the social media age).
- Prove every claim in the code or data before using it. If you cannot,
  drop it or keep the old line.
- When the story line changes, change it everywhere it is said: the story
  file, other pages, emails, `llms.txt`, connector descriptions, and the FAQ
  data. Leave unrelated uses alone (screen time limits that count minutes).
- Run the voice check and `npm run ai-tells`; no dashes anywhere.

## 8. Verify before every push

- `npx tsc --noEmit -p .` (delete `.next/dev/types` if stale types appear),
  `node scripts/check-design-tells.mjs`, `node scripts/check-hex-ratchet.mjs`,
  `npm run -s wiring`, `npm run -s ai-tells`.
- Link diff: every href from the BEFORE list is still on the page. Zero lost.
- One H1. Structured data still matches the visible prices and FAQ.
- Screenshots at 390 and 1440, plus iPhone 15 and iPhone SE device profiles,
  plus once with `reducedMotion: 'reduce'` (everything visible).
- Measure body text sizes on the phone profiles; 16px floor.
- Test at a larger text size (Safari's text setting): nothing runs off the
  edge, especially the header.
- Gotcha: the dev server can keep serving OLD CSS after edits. If a style
  change does not show, read the live stylesheet rules in the browser; if they
  are stale, stop the server, delete `.next` and restart before concluding the
  code is wrong.

## 9. Deliver

- Small logical commits (finish, words, links, motion). Push to the draft PR.
- Send the owner BEFORE and AFTER screenshots (phone and desktop) and wait for
  their yes before merging. Merge only at the exact commit whose checks passed;
  if main moved, merge main in, re run checks, then merge.
- After merge, wait for the live site to show the change and screenshot the
  LIVE page on phone and desktop. Ask the owner to look on their own iPhone,
  because a real Safari can differ from the emulator.
- Report in three parts: what changed, whether it worked (one reason), what
  the owner needs to do.

---

## The scorecard to aim for

| Lens | Before (17 Dec) | Target |
| --- | --- | --- |
| Visual and colour | 6 | 9 |
| Words | 6 | 9 |
| Phone | 6.5 | 9 |
| Desktop | 7 | 9 |
| Speed | healthy | still healthy (LCP under 2.5s, layout shift near 0) |
