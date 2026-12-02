# Public device setup pages (phase 1), 2 December 2026

Justin approved move 3 of the competitor teardown
(plans/seo/2026-12-02-competitor-teardown.md, PR 1872): Internet Matters ranks
with 70+ device setup guides and we have none as public pages, while December
is peak demand for new phones, tablets and consoles.

## The rule that shapes everything

The steps already exist, read at the makers' own help pages on 30 November
2026, each with its source URL and checked date: lib/setup-with-me/verified.ts
(the logged in "Set it up with me" walk reads the same data). These pages
render that data and nothing else. No step, menu or setting is added that is
not already in verified.ts. When a maker moves a menu, verified.ts changes and
the public page and the walk move together.

## What ships (phase 1, 7 pages plus an index)

Route: `app/(marketing)/parental-controls/[device]`, static, generateStaticParams,
dynamicParams false. `/parental-controls` is free: no route, redirect or
catch all uses it, and a static folder always wins over the top level
`[slug]` route.

| URL | Verified platform |
| --- | --- |
| /parental-controls/iphone | iphone (iOS 27) |
| /parental-controls/ipad | iphone (iPadOS 27, same Screen Time settings) |
| /parental-controls/android | android (Family Link, phone or tablet) |
| /parental-controls/nintendo-switch | switch (Switch and Switch 2) |
| /parental-controls/xbox | xbox |
| /parental-controls/playstation | playstation |
| /parental-controls/home-broadband | home_broadband (BT, Sky, Virgin Media, TalkTalk) |
| /parental-controls | the index |

Each page: H1 "How to set up parental controls on ...", a direct answer inside
50 words, what you need and how long, the verified steps in order (title, exact
menu path, detail, the maker's source link and checked date, the band note
where `bands` or `byBand` exists), what the settings do not do (the platform's
own `limits`), then "The settings are half of it": the family agreement
(/agreement) and the stage check (/starter-pack). Every sign up style link goes
to /starter-pack. Framed as agreeing the settings together, never monitoring.

Structured data: HowTo (one HowToSection per provider on broadband), FAQPage
from the questions shown on the page word for word, BreadcrumbList.
Metadata through pageMetadata(): title 60 max, description 155 max as written.

Data: `lib/device-setup/pages.ts` holds only the page words (slug, H1, title,
description, answer, intro line, FAQ). Steps come from VERIFIED_PLATFORMS.

## Wiring

- app/sitemap.ts: the index and the seven pages.
- lib/content/guides.ts: the two Christmas guides link the device pages
  (phone: iPhone, Android; tablet or console: Switch, Xbox, PlayStation, iPad).
- components/app-safety/AppSafetyPage.tsx: under the setup steps, a console
  line for Fortnite, Minecraft (Switch, Xbox, PlayStation) and Roblox (Xbox,
  PlayStation; Roblox is not on Switch).
- /app-safety-guide hub: one link to the index if there is a natural spot.

## Tests

`lib/device-setup/pages.test.ts`, added to `npm run seo-titles`: every title
and description fits as written and carries no dashes; every word a parent
reads on the page carries no dashes; the answer is 50 words or fewer; every
step shown is a verified step (same object, from VERIFIED_PLATFORMS, never a
guide platform) with an https source on the maker's own host; every page is in
the sitemap; every link from the guides and app pages lands on a real page.

Then: tsc, seo-titles, digi-image-test (setup.test.ts), app-handoff-test,
ai-tells-site, wiring, sitemap-guard, context-guard, design-tells; Playwright
screenshots at 390 and 1280 wide.

## Phase 2: not built, and why

No verified steps exist for these yet, and a step that cannot be read on the
maker's own page is left out (the verified.ts rule):

- Amazon Fire tablet (Amazon Kids, Parent Dashboard): not in verified.ts.
- Samsung specifics (Samsung Kids, Galaxy settings): Family Link covers the
  Android basics; Samsung's own menus were never read.
- Steam (Steam Families): not in verified.ts.
- Smartwatches (Apple Watch for Kids, Google Fitbit Ace, Garmin, Xplora):
  not in verified.ts.
- Xbox game age filters and chat: Microsoft's pages did not confirm the Xbox
  Family Settings app paths, so the Xbox page says so (its `limits` line).
- Mac, Windows, Chromebook, smart TVs, Meta Quest: not in verified.ts.

Each needs a verification pass at the maker's help pages first, the same way
as 30 November, then it is one entry in verified.ts plus one in pages.ts.
