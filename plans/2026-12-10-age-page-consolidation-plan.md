# Age page consolidation, 10 December 2026

Justin, 10 December 2026, four yeses on the search plan (plans/seo/2026-12-07-plan.md,
"Read on Thursday 10 December"): cut the age pages with permanent redirects, freeze new
search pages for four weeks, name Justin as author on the app pages, draft one data led
story a month for earned links.

## Why

Google impressions fell from about 7,500 a day (24 to 27 November) to 807 (7 December).
The fall is all in the age pages (down 64%); the 46 app hubs held. Neighbouring age
pages are 94% the same words. 460 near copies read as scaled content and split the
credit Google gives one answer across ten addresses.

## What gets built (this PR)

1. `lib/app-safety/age-keepers.ts`: for every app, the age bands the page already shows
   (lib/app-safety/age-bands.ts) and the ONE age page kept per band. Self contained so
   next.config.ts can import it. Frozen once: a keeper never changes, or redirects chain.
   - Keeper = the band's age with the most Search Console impressions, 1 November to
     7 December (snapshot committed at content/seo/age-page-impressions-2026-12-10.json).
     Ties and bands with no data: the age nearest 10, then the younger.
   - An app whose ages are one band (Netflix, Call of Duty, GTA, Toca Boca, Telegram,
     Yubo) keeps no age page: the band page would be the hub again. All its ages go to
     the hub.
2. next.config.ts: a permanent 308 from every other age page to its band's keeper (or
   the hub).
3. generateStaticParams and the sitemap list only the keepers. Every internal link to an
   age page (the age card, the hub grid, the phone and screen time age pages, "other
   apps at this age") goes straight to the kept page, never through a redirect.
4. The kept page answers every age in its band: a section per other age (what changes
   at that age, this month, school years) and an FAQ "Is X safe for a N year old?" per
   band age, so "is tiktok safe for 11 year old" still finds an answer on the page that
   absorbed it. Title and h1 stay as they are (they carry the click history and the
   15 December snippet read).
5. Guard: a test that every band has exactly one keeper inside it, every age 6 to 15 is
   covered, keepers match ageBands(), and the redirects never point at a redirect.

## Not in this PR

- Justin as named author on the 46 hubs (step 3): next PR.
- Monthly data story (step 6): first draft for January.
- Freeze: no new guides, games or age pages until 7 January 2027. Logged in decisions.

## Read

- 24 December: Search Console coverage, the redirected pages leaving the index.
- 20 January 2027: impressions and clicks by family against 1 to 7 December. Forecast
  3,000 to 6,000 impressions a day and 15 to 40 clicks a day. If flat, the problem is
  site trust, and earned links become the priority.
