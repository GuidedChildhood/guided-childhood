# Two outside anti slop skills, weighed against our design guard

17 December 2026. Justin approved a pass that strengthens our own design guard
(`.claude/skills/uiux-pro-max/design-tells.md`, `scripts/check-design-tells.mjs`)
with anything two public skills check that we do not. Both were read as
untrusted input through the feedback filter, never installed, none of their
scripts run, none of their files copied, and every adopted rule rewritten in
our own words and tokens.

| Source | Licence | What it is |
| --- | --- | --- |
| taste-skill, Leonxlnx, https://github.com/leonxlnx/taste-skill (version 2.5.1 read) | MIT | a full website builder kit: dealt palettes and heroes, WebGL effects, a headless browser gate, copy lint |
| frontend-design-deslop, Samuel Berthe, https://github.com/samber/cc-skills (version 1.2.2 read) | MIT | a design discipline: commit to words, tokens, craft layer, a slop self audit checklist |

What they could see: neither knows our brand. Both write for a generic
marketing site, so several of their bans land on things we chose on purpose.

Counts: 30 already covered, 23 adopted, 12 adapted, 15 declined and 1 parked.

## Already covered (30)

| Their point | Source | Our rule |
| --- | --- | --- |
| Purple, indigo, violet gradients | both | purple-gradient |
| Gradient text on headings and figures | deslop | gradient-text |
| Decorative glass and frosted panels | both | glass |
| Thick accent stripe down one side of a card | deslop | edge-stripe |
| Inter, Roboto, Arial as the face | deslop | banned-font |
| Space Grotesk and Geist by reflex | deslop | banned-font |
| Emoji standing in for icons | deslop | emoji-icon |
| Coloured glow shadows | deslop | glow-shadow |
| Bounce and elastic easing | deslop | bouncy-ease |
| An absolute floor on text size | both | tiny-text (11px) |
| Pill or eyebrow over the hero headline | deslop | judgement 12 |
| 01, 02, 03 markers on content that is not a sequence | deslop | the note under the hard table |
| Everything centred in one column | deslop | judgement 12 |
| Hero, three cards, testimonials, CTA as the only structure | deslop | judgement 11 |
| Icon tile stacked over every card heading | deslop | judgement 11 |
| Identical card grid, bento everywhere | deslop | judgement 11 |
| One primary action; buttons ranked by importance, not coloured by meaning | both | judgement 1 |
| Line length about 65 characters | both | judgement 4 |
| Contrast 4.5:1 | both | judgement 6 |
| Tap targets with room around them | both | judgement 5 and `npm run tap-guard` |
| Reduced motion respected | both | judgement 7 |
| No animation on things done often | deslop | judgement 7 |
| One radius scale, radii nest | both | judgement 8 and tokens |
| Spacing varies by relationship | deslop | judgement 9 |
| Real product visuals over stock, no Memphis people, no AI imagery | both | judgement 10 and the CLAUDE.md brand assets rule |
| Hierarchy by size and weight | deslop | judgement 2 |
| One dominant colour and one sharp accent | deslop | judgement 3 |
| Buttons answer the pointer and press on click | taste | the house chunky button (CLAUDE.md design system) |
| Copy slop words, stock phrases, dash overuse | both | `npm run ai-tells`, content-engine/ai-tells.md, non negotiable 4 |
| No invented reviews, customers or figures | taste | feedback-filter evidence test and the proof path rule in THE-STORY.md |

## Adopted (23)

Automated, a new ratchet rule in the guard:

| Their point | Source | Rule |
| --- | --- | --- |
| Animate everything | deslop | transition-all |
| Animating width, height, top, left | both | layout-transition |
| Growing from scale 0 | deslop | scale-from-zero |
| Justified body text | deslop | justified-text |
| Grid line and stripe backgrounds as texture | both | pattern-ground |
| Gradient blobs and floating orbs | deslop | blur-blob |
| Font weight changing on hover | deslop | hover-weight |
| Smooth scroll libraries and scroll hijack | taste | scroll-jack |
| Pulsing dots, marquees, tickers on nothing live | both | fake-live |
| Focus outline removed with nothing in its place | deslop | outline-none |
| The starter kit icon set defining the look | deslop | stock-icon-set |

Review only, added to the screenshot review:

| Their point | Source | Check |
| --- | --- | --- |
| Full state matrix; designed empty, loading and error states | deslop | 13 |
| Placeholder as label; correct input types | deslop | 14 |
| Hover gated to devices that hover | deslop | 15 |
| Nested cards, two boxes deep at most | both | 16 |
| Equal left and right edges, nothing past the screen, nothing under a fixed bar | both | 22 |
| Hero metric triptych by reflex | deslop | 18 |
| Full sentence headline at display size | deslop | 19 |
| More space above a heading than below | deslop | 21 |
| Every word live text; a number never breaks from its unit | taste | 24 |
| Content visible at rest, never waiting at opacity 0 | both | 25 |
| Colour never the only signal | deslop | 27 |
| Numbers right aligned in tabular figures | deslop | 28 |

## Adapted (12)

| Their point | Source | What we do instead, and why |
| --- | --- | --- |
| Never pure black | both | pure-black, on text and grounds only; an SVG shade of `#000` at low opacity is a shadow, not a colour |
| Tracking no tighter than -0.02em | deslop | crushed-tracking at -0.03em, because our Nunito headings use -0.03em on purpose in over a hundred places |
| A longer font ban list | deslop | stock-font, first family only, so `system-ui` as a fallback after Nunito is fine |
| No image scale on hover / zoom 1.02 to 1.03 | both | hover-zoom flags 1.05 and up, which keeps the gentle zoom taste-skill asks for |
| Indigo hue band, never violet anywhere | both | default-indigo on flat Tailwind classes only; `--stage-5` lavender is a brand token |
| No autofocus on touch | deslop | autofocus flags every one, because the product is phone first |
| Hairline plus diffuse shadow on one element | deslop | check 17, written round our `--edge` and button drop |
| Fade in on every section, cards fading on scroll | both | check 26: our GSAP fade ups stay, rationed |
| Hand coded SVG mascots | deslop | check 29: our characters come only from the approved digi-squad assets |
| No grey text on coloured grounds | deslop | check 20, named as our stage text tokens |
| Body 14px minimum, 16px ideal; never 14px paragraphs | both | check 23: 16px on a phone, buttons 14px, text never shrinks to fit |
| No popups, newsletter modals or chat bubbles | taste | check 30: no interrupting popup, but DiGi is ours and comes first by design |


## Declined (15) and parked (1)

| Their point | Source | Verdict and reason |
| --- | --- | --- |
| Cream backgrounds are a tell | deslop | Decline: cream and butter are the brand |
| Card radius 16px at most, no uniform 16px | deslop | Decline: the chunky 16px button and 20px card are our tokens |
| No tracked capitals, sentence case labels | taste | Decline: the IBM Plex Mono eyebrow is ours, already rationed |
| A distinct display and body face, serif against sans | deslop | Decline: Nunito and IBM Plex Mono are fixed in CLAUDE.md |
| Author colour in OKLCH, Radix scales | deslop | Decline: hex tokens in shared/tokens.css; a rewrite changes nothing a parent sees |
| A DESIGN.md file and discovery questions | deslop | Decline: THE-STORY.md, the tokens and design-tells.md already hold it |
| Never violet or lavender anywhere | taste | Decline: Stage 5 is lavender by design |
| Real third party icons, never drawn ones | taste | Decline: we draw our own icons on purpose |
| Deal palettes and heroes at random | taste | Decline: one fixed system is the point |
| One section per screen, fixed section heights | taste | Decline: a marketing page template rule, wrong for app screens |
| No caption under any picture | taste | Decline: a real app screen often needs one line saying what the parent sees |
| Shader effects, WebGL, card loops, dealt moments | taste | Decline: GSAP subtle only, no Three.js (CLAUDE.md) |
| Licensed stand in photographs | taste | Decline: approved brand assets only, never stock passed off as ours |
| Focus via box shadow rather than outline | deslop | Decline: either is fine when visible; outline-none catches the failure |
| Dark mode rules | deslop | Park: no dark mode in the product today; read it again if one is built |
| Component catalogues (21st.dev, Aceternity, Magic UI) | deslop | Decline: Mobbin first is our reference rule |

Their headless gate, stop hook and copy lint scripts were not installed or
run, as instructed; our guards already run in CI.
