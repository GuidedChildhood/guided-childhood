# Design tells, and the Apple standard

Justin, 19 November 2026: nothing we build should look AI made; it should look
as if a top Apple UX designer made it. This is the checklist. Read it before
building or changing any page, alongside SKILL.md in this folder. Our tokens
(shared/tokens.css) always win.

`npm run design-tells` (scripts/check-design-tells.mjs) enforces the half a
machine can judge, with no model in the loop. It is a ratchet: old pages keep
what they have, a new or edited file cannot add a tell. The other half is a
screenshot review, below.

None of these proves a page was machine made (Krebs, below). Each is a default
left untouched, and an untouched default is what reads as nobody chose it.

## Hard, the guard fails on a new one

| Rule | What it is | Do instead |
| --- | --- | --- |
| gradient-text | background clipped to the letters | solid ink, one butter word at most |
| purple-gradient | gradients through purple, indigo, violet | cream ground, flat stage pastels |
| glass | backdrop blur panels | a solid surface and a 1px border |
| edge-stripe | thick coloured stripe down one card edge | a mono label or a tinted ground |
| banned-font | Inter, Roboto, Arial, Space Grotesk, Geist, Syne | Nunito and IBM Plex Mono only |
| emoji-icon | sparkles, rockets, bulbs, stars as icons | a drawn icon from public/icons or none |
| glow-shadow | blur of 40px or more, shadow-xl | `0 4px 24px rgba(26,26,46,.07)` or the 5px button drop |
| bouncy-ease | elastic, bounce, back easing | `power2.out`, 0.6s or less |
| light-weight | font weights under 400 | 400 to 900 only |
| tiny-text | text under 11px | 11px floor, 12px for mono labels |
| arrow-glyph | "→" on buttons and links | the words do the work |
| dot-meta-line | "A · B · C" meta lines | one plain sentence, or a short list |

The last two are our own habits. The same Anthropic frontend design skill we
use names them, with a cream page, a mono caps eyebrow over every heading and
01/02/03 markers, as the next wave of generated defaults. Keep the cream and
butter: they are the brand. Ration the rest, starting with new pages.

A genuine exception carries `design-ok: <reason>` on the line.

## The judgement half, at screenshot review

Check each on phone (390 wide) and desktop (1280) before calling a page done.

1. **One primary action per screen.** One gold button leads. A second action is
   a text link. Apple HIG, buttons.
2. **Hierarchy by size and weight, not colour.** Five type sizes at most on a
   page. HIG, typography.
3. **One accent.** Butter marks the primary action and status, never decoration
   and never two meanings. HIG, color and branding.
4. **Line length 50 to 75 characters.** Body copy sits in a `max-width` of
   about 64ch. Baymard.
5. **Tap targets 44 by 44 or larger,** with room around them.
   `npm run tap-guard` covers the app. HIG, accessibility.
6. **Contrast 4.5:1 for body text, 3:1 for large.** HIG, accessibility.
7. **Motion has a job and is brief,** and every GSAP file respects
   `prefers-reduced-motion`. No animation on things people do often. HIG, motion.
8. **Radii nest.** An inner corner is the outer corner minus the padding; pills
   are half their height. One radius scale (tokens). WWDC 2025, session 356.
9. **Spacing from one scale,** not a new number per section, and not the same
   padding on every section either: rhythm comes from deliberate change.
10. **Content first.** The real thing (a real screen, a real script, a real
    photo) before decoration. No invented screens, no stock illustration.
11. **No three equal icon cards.** If three things are truly equal, a list
    reads better. If they are not, the layout should say which matters most.
12. **No badge pill above the H1, no centred everything.** Left aligned text
    reads as edited; a page of centred blocks reads as a template.

## Added 17 December 2026, from two outside skills

Two public anti slop skills were read as input, never installed, and weighed
through the feedback filter (adopt, adapt, park, decline, each with a reason):
taste-skill by Leonxlnx (https://github.com/leonxlnx/taste-skill, MIT licence)
and frontend-design-deslop in cc-skills by Samuel Berthe
(https://github.com/samber/cc-skills, MIT licence). Every rule below is
written in our own words and our own tokens; none of their text or code is
copied. The point by point verdicts are in
`plans/2026-12-17-design-tells-sources-weighed.md`.

### Hard, the guard fails on a new one

Each started as a ratchet: the hits already on main went into the baseline
with `--seed`, so only a new hit fails.

| Rule | What it is | Why it reads as machine made | Do instead |
| --- | --- | --- | --- |
| pure-black | `#000` or `black` as a text or ground colour | the untouched default; nothing in our world is pure black | `--ink` for text, `--deep-teal` for a dark ground |
| transition-all | `transition: all`, `transition-all` | animate everything is the generator's habit, and it drags colour and layout along | name the properties, usually transform and opacity |
| layout-transition | a transition on width, height, top, left, margin or padding | it reflows the page every frame and stutters on an older iPhone | `transform: scaleX()` or translate, with opacity |
| scale-from-zero | an element growing from `scale: 0` | things appear out of nothing, a stock pop | start from about 0.95 with `power2.out` |
| crushed-tracking | letter spacing tighter than -0.03em, or `tracking-tighter` | the squeezed startup headline; Nunito loses its round letters | -0.02em on display, -0.03em at most |
| justified-text | `text-align: justify` | rivers of white down a 390 wide column | left aligned, ragged right |
| pattern-ground | stripes or graph paper lines as a background | texture standing in for a decision | a flat cream or stage pastel ground |
| soft-gradient | a colour fading into another behind a card or page | the washed look every generated site has; Justin called it on 22 December 2026 | one flat brand colour; colour that means something (green do, red do not, ink why) |
| blur-blob | a filter blur of 24px or more, `blur-2xl`, `blur-3xl` | the glowing orb behind a hero | no orb; the real screen or the real art |
| default-indigo | a flat Tailwind indigo, violet or purple class | the stock accent of generated sites | butter for the action; `--stage-5` where lavender means Stage 5 |
| stock-font | Open Sans, Lato, Montserrat, Poppins, Instrument Serif, system-ui or Helvetica as the first family | the median face; fallbacks after Nunito are fine | `var(--font-body)` or `var(--font-display)` |
| hover-weight | `hover:font-bold` and the like | the text jumps width under the pointer | colour or underline on hover |
| autofocus | `autoFocus` on a field | on an iPhone the keyboard covers the screen before the parent has read it | let them tap the field |
| scroll-jack | Lenis, Locomotive, ScrollSmoother | hijacked scroll fights the thumb | native scroll |
| fake-live | `animate-ping`, marquee or ticker keyframes | it says live when nothing is changing | still, unless the thing really is live |
| outline-none | the focus outline removed with no ring on the same line | keyboard users lose their place | keep the outline, or add a visible ring on that line |
| stock-icon-set | Lucide, Heroicons, react-icons, Tabler, Phosphor | the starter kit look | a drawn icon from public/icons |
| hover-zoom | hover scale of 1.05 or more | the stock card grow | a 2px lift, or a 1.02 zoom inside the frame |

### The judgement half, added to the screenshot review

13. **Every state is designed.** Rest, hover, pressed, focus, disabled,
    loading, empty and error, not just rest. An empty screen says what to do
    next; an error says what happened and keeps what was typed.
14. **Labels are labels.** A placeholder is never the only label; fields use
    the right input type so the iPhone shows the right keyboard.
15. **Hover is for a mouse.** Hover effects sit inside
    `@media (hover: hover)`, so a tap on an iPhone does not leave a card stuck
    in its hover state.
16. **Two boxes deep at most.** No card inside a card inside a card.
17. **One edge per element.** A defined edge (our `--edge`, with the hard
    drop on buttons) or the soft token shadow, never a thin hairline and a
    wide soft blur stacked on the same element.
18. **No stat triptych by reflex.** A big number, a small label and two more
    beside it is the template answer; one real figure with its source beats
    three.
19. **Short headlines at display size.** A full sentence blown up to fill the
    screen reads as generated; set it smaller or cut the words.
20. **No grey text on a coloured ground.** On a stage pastel use that stage's
    text token (`--stage-1-text` and the rest), not `--ink-muted`.
21. **Headings sit with their own content.** More space above a heading than
    below it.
22. **Equal edges on a phone.** At 390 and at 320 the left and right gutters
    match, nothing runs past the screen, no tag or button is cut, and nothing
    hides under a sticky bar.
23. **Body text 16px on a phone,** line height about 1.5, buttons and links
    14px or more. Text never shrinks to fit; the words get shorter instead.
24. **Every word is live text,** never baked into a picture, and a number
    never breaks from its unit (a non breaking space).
25. **Content is there at rest.** A GSAP entrance enhances what is already
    visible; nothing waits at `opacity: 0` for a script that might not run,
    and under reduced motion everything shows.
26. **One entrance, not one per section.** Our subtle fade ups are rationed:
    the same fade up on every section, or cards fading in on scroll, reads as
    a template. Popovers grow from their trigger and leave the way they came.
27. **Colour is never the only signal.** A status carries a word or a shape
    too; the screen still reads in greyscale.
28. **Figures line up.** Numbers in a table sit right aligned in
    `tabular-nums`; text sits left.
29. **Our characters, never a drawn stand in.** DiGi and the Planet Friends
    come from the approved assets in digi-squad, never an inline SVG redraw.
30. **Nothing interrupts.** No newsletter popup or cookie style modal over the
    first read; DiGi is the one helper, and it comes first by design.

## Sources

- Wikipedia, Signs of AI writing (the copy half lives in content-engine/ai-tells.md):
  https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Adrian Krebs, design slop: https://adriankrebs.ch/blog/design-slop/
- Impeccable anti patterns: https://github.com/pbakaus/impeccable
- Utsubo, trust signals: https://www.utsubo.com/blog/built-with-ai-trust-signals-2026
- Anthropic frontend design skill: https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines
  (accessibility, typography, color, branding, buttons, layout, motion)
- Apple, WWDC 2025 session 356: https://developer.apple.com/videos/play/wwdc2025/356
- Baymard, line length: https://baymard.com/blog/line-length-readability
- Leonxlnx, taste-skill (MIT): https://github.com/leonxlnx/taste-skill
- Samuel Berthe, cc-skills frontend-design-deslop (MIT): https://github.com/samber/cc-skills/tree/main/skills/frontend-design-deslop
