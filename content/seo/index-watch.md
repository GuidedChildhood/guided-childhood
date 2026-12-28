# Index watch

What Google has and has not taken into its index, and the pages we are waiting
on. The Monday search session reads this file and updates it (see "Index
watch, every Monday too" in plans/seo/README.md). Justin, 7 December 2026:
keep check of this from the routine.

## Coverage, from Justin's Search Console exports

| Date | Indexed | Not indexed | Discovered, not crawled | Crawled, not indexed | Sitemap pages |
|---|---|---|---|---|---|
| 7 December 2026 | 247 | 82 | 45 | 28 | 616 |

- Sitemaps (Justin's screenshot, 7 December): both submitted 23 November,
  last read 4 December, status Success. Main site 616 pages discovered,
  schools site 21. So Google has the whole list; the coverage report counts
  329 because it only counts pages it has processed so far.
- The 28 "crawled, not indexed" are 27 code and font files and one real page,
  schools.guidedchildhood.com/curriculum. Nothing to fix on the main site.
- The 45 "discovered, not crawled" are real pages Google has not visited yet.
  That is what a new site with few links looks like.
- guidedchildhood.com answers with a 307 (temporary) redirect to
  www.guidedchildhood.com. Every canonical and sitemap entry uses www. The
  redirect should be 308 (permanent), a Vercel domain setting.
- URL Inspection, 7 December: /is-roblox-safe-for-7-year-old is indexed and
  is its own canonical, last crawled 24 November.

## Waiting to be crawled (the 45, 7 December)

A page leaves this list when it shows one impression in the PostHog Search
Console table by page, or when a later export no longer lists it.

**Main site (36):**

- /agreement
- /ban-workarounds
- /digi-squad
- /evidence
- /free/calm-down-kit
- /free/car-bingo
- /free/christmas-countdown
- /free/devices-sleep-here-sign
- /free/earn-your-screen-time
- /free/family-phone-agreement
- /free/feelings-cards
- /free/guided-times
- /free/guided-times-3
- /free/ice-cream-shop
- /free/jobs-board
- /free/planet-day-flip-chart
- /free/planet-post
- /free/routine-picture-cards
- /free/say-this
- /free/screen-time-tokens
- /free/star-breathing-poster
- /free/star-chart
- /free/star-swap-shop
- /guides/roblox-robux-spending

- /guides/when-should-my-child-get-a-phone
- /is-character-ai-safe-for-11-year-old
- /is-chatgpt-safe-for-11-year-old
- /is-fortnite-safe-for-8-year-old
- /is-spotify-safe-for-12-year-old
- /is-spotify-safe-for-8-year-old
- /is-whatsapp-safe-for-10-year-old
- /is-whatsapp-safe-for-8-year-old
- /is-youtube-kids-safe-for-13-year-old
- /join
- /kids-app
- /scripts

**Schools site (5):**

- /dpa
- /philosophy
- /pricing
- /terms
- /trusts

## Off the list

- 28 December: no page left the waiting list this week (Search Console to 25
  December). First impressions for two pages that were not on it:
  /parental-controls (18 December) and /guides/phones-at-the-dinner-table (21
  December). Guides ever shown: 3 of 24. The ban guide and /app-age-limits are
  still at 0. The waiting pages have now had three weeks; a page still at 0 on
  4 January gets the hub link the four week rule asks for.
- Age pages, 28 December: back. Shown 2,226 times on 25 December (414 on 18
  December, 52 on 11 December); hubs 715 (324). Pages shown a day: 173 (68).
  About a quarter of the age page views in the week (2,797 of 10,958) are still
  on old addresses that now redirect, so Google is still moving them over.
- 21 December: /guides/screen-time-arguments (first impression 16 December).
- Age pages, 21 December: coming back. Google showed the age pages 52 times
  on 11 December, 109 on 13 December and 414 on 18 December; the Roblox and
  Fortnite age pages 12, 45 and 179 on the same days
  (/is-fortnite-safe-for-10-year-old 79 in the week, against 22). The hubs
  bottomed at 94 on 15 December and showed 324 on 18 December. One good day
  is not a trend; read again 28 December.
- 14 December: /is-spotify-safe (first impression 7 December),
  /schools/parent-pack (8 December), schools site / (3 December).
- Age pages, 14 December: Google showed them 52 times on 11 December against
  5,234 on 1 December; the 129 kept pages went live with the 308s on 10
  December, so too soon to say if they are coming back. Roblox and Fortnite
  age pages: almost no impressions since 7 December. Read again 21 December.

## Asked for indexing by Justin (Request indexing, a few a day)

| Date | Page | Result |
|---|---|---|
