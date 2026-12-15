# Homepage: four expert reviews, 15 December 2026

Justin asked for four reviews of the homepage (problem solved, sign ups, UX,
finish) and then "get all agents to 10/10". First scores: 5.5, 5, 6.5, 6.5.
Each point went through the feedback filter. The goal it is tested against is
parents reaching the stage check.

## Adopted
- Meet DiGi card: slim row on a phone, leaves on scroll, Escape closes it.
- Hero sub line names the nightly fight. The headline stays as Justin set it.
- Founding rate badge moves from the hero to pricing, still the live count.
- Ask DiGi moves up to second section, straight after the app screens.
- The school week and homework section leaves the homepage (a different
  problem; the feature stays in the app).
- A stage check button under "What parents ask most".
- Phone: every section head left aligned; passport cover and notes, the three
  allowance cards, the app chips and the closing photo hidden; plan cards show
  four features. 27 screens down to 22.
- One content width (1100px), founder heading matches the rest, pricing gets a
  heading and the nav anchor, plan names in plain words, one button label.
- Low contrast butter labels to the brown text token, Independent mascot no
  longer clipped, swipe hint on the stage row.

## Adapted
- "Point the four question cards at the stage check": kept as links to the
  pages that answer them (each ends at the stage check, and they are what
  search sends parents to), with the button added below.

## Parked
- A real stage check result screen under the hero: needs a clean capture with
  the example child, next pass.
- One phone frame component and one card surface everywhere: a refactor.
- Header "Get Started" label: shared across every marketing page.
- Merging the FAQ into the four questions: the FAQ carries search markup.

## For Justin
- The three testimonials: a reviewer could not tell they are real parents.

## Second round (scores 7, 7, 7.5, 7.5)
Adopted: header button says "Find my child's stage" at desktop width; the Free
plan carries the filled button and the paid plans the outline; every section
button full width under its heading on a phone; testimonials swipe on a phone;
the proof strip quotes Joanne ("I do not feel like a bad parent anymore"); the
hero small print says what the two minutes give; passport and hero on the
1100px column; split sections top aligned; featured plan border in butter with
no scale; closing heading matches the rest; a stage button under settings.
Parked, each needs a new asset or Justin's words: the stage check result under
the hero, a settings screen for "Safe settings", a sharper founder portrait,
the Passport card capture without the grey scrim, section headings rewritten
as the parent's problem, the top banner pointing at the stage check.

## Round three: the two real screens (Justin, 15 December: "Say yes if you recommend")

Recommended and built, both parked items from the lists above.

- The stage check result under the proof line: the real result screen from `/ref-reveal?name=Ava&tidy=1`, the example child, saved as `public/marketing/stage-result.png`. Every button asks for the stage check and the page never showed what comes back.
- The settings walk in "Safe settings that grow with them": step 4 of 13 from `/dev/setup-walk?name=Ava`, saved as `public/marketing/settings-walk.png`. The steps are the verified ones, so "each menu checked on the maker's own help page" has its proof in the picture.
- Both fixtures take `?name=` so a frame that leaves the repo never carries a real child's name. Defaults unchanged.
