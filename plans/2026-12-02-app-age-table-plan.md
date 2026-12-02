# 2 December 2026: one minimum age table for every app

Justin approved move 4 of the competitor teardown on 2 December 2026
(plans/seo/2026-12-02-competitor-teardown.md): one public page with every app
we guide, its own minimum age and its ratings, each with its source. It sits
under "how old do you have to be to have instagram", one of our top Google
queries, and AI answer engines lift a clean sourced table whole.

## What ships

- `/app-age-limits` (static folder, so the `[slug]` catch all never sees it;
  that route only answers `is-<app>-safe...` and the age question segments).
- Title "How old do you have to be for each app? UK ages" (fits 60 with the
  brand rule in lib/seo/meta.ts), description under 155.
- A direct answer in the first 50 words, from apps.ts only.
- One table, a row per app in lib/app-safety/apps.ts (46): name linking to
  its hub page, its own minimum age (label, and the rule where there is no
  single age or the line is a rating), App Store, Google Play, PEGI, and the
  source link with the checked date. Readable at 390px: a scroll wrapper
  inside the page, sticky first column, no page side scroll.
- Not confirmed shown as not confirmed: `checked: false` fields show no
  value, and the `uncertain` lines that say a shown value itself was not
  confirmed (listed in lib/app-safety/age-table.ts, each matched to its line
  in apps.ts by a test) show the value with "not confirmed for the UK".
- A short section on an app's own age versus a store rating.
- The UK under 16 plan: the repo has a sourced statement (GOV.UK release of
  15 June 2026, checked in content/packs/2026-11-30-schools-ofsted-series/
  facts-checked.md, section F), so a short section, worded "expected" and
  "not law yet", shown only while `social_media_law` is `partial_ban`
  (non negotiable 7). Nothing sourced exists for the in force wording, so
  `full_ban_u16` and `none` show nothing.
- "The age is the start, not the answer", ending at /starter-pack.
- JSON-LD: FAQPage (nine apps: Instagram, TikTok, Snapchat, WhatsApp,
  YouTube, Roblox, Fortnite, Minecraft, Discord, answered from apps.ts) and
  a Dataset describing the table.
- Wiring: app/sitemap.ts, a link from the app safety hub, a line in each app
  page's "More on this", llms.txt Key pages.

## Tests and checks

- lib/app-safety/age-table.test.ts, added to `npm run seo-titles`: title and
  description fit and carry no dash, one row per app in apps.ts and nothing
  else, every source link https, every unconfirmed flag matches a real
  uncertain line.
- tsc, seo-titles, ai-tells-site, wiring, sitemap-guard, design-tells,
  context-guard. Playwright at 390 and 1280.

## Out of scope

No age, rating or rule is added or changed. No new research.
