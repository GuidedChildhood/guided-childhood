# Guided Childhood's own evidence on which traffic channels have worked (internal data, to 14 Dec 2026)

Source key used below (all internal):
- PH = PostHog project 358356, `execute-sql` run on 14 Dec 2026 by this researcher. GB = `$geoip_country_code = 'GB'`. Sessions attributed by the session's entry `utm_source` or entry referring domain.
- Repo files are cited by path relative to `/home/user/guided-childhood/`.

Two facts frame every number below:
1. **PostHog only has data from 19 Nov 2026.** The first GB pageview in PostHog is 19 Nov 2026 14:22 UTC and the first stage check step 20 Nov ([PH, monthly totals query]). PostHog was wired to public pages on 21 Oct but stayed off until the key was set ([plans/decisions-archive/2026-10.md, "2026-10-21, PostHog on the public pages only"](plans/decisions-archive/2026-10.md)); on 16 Nov the log still says "PostHog is not on for the live site" ([plans/decisions-archive/2026-11.md line 869](plans/decisions-archive/2026-11.md)). So 1 Sep to 18 Nov can only be read from the repo's decision log and the Supabase link counter (`video_links`, founder page `/dashboard/admin/videos`).
2. **The Supabase link counter could not be read in this run** (the read query was refused by the session's permission classifier). Per link and per channel counts of stage checks begun (warm ring, film links, ad codes, group codes) for Sep to Nov are therefore only available where the decision log or ads log quoted them.

## Q1. Top referring domains and utm sources for GB visitors by month; stage check starts and results per source

### Takeaway
Since tracking began (19 Nov), one Mumsnet thread on 24 Nov is the single biggest real UK source by far: about 66 GB sessions in one day, 24 starting the check and about 21 reaching the result, more than every other non direct source combined. Google is the steady second, LinkedIn a small but high intent trickle, and Instagram appeared only on 12 Dec. Facebook, TikTok, Reddit, AI assistants and email brought essentially no GB visitors.

### Cited Findings
**GB pageview visitors by source and month (PostHog, host guidedchildhood.com, sources with 2+ visitors)** — [PH, pageviews by month and source]
- Nov 2026 (19 to 30 Nov only): mumsnet utm 93 visitors / 93 views; direct 64; www.google.com 32; internal guidedchildhood.com 29; www.linkedin.com 2; email utm 2; "zbvyduvzc" 3 (an unexplained tracking tag, campaign `td_cbefagf_i5`, looks like a scanner).
- Dec 2026 (1 to 14 Dec): direct 89; www.google.com 23; www.linkedin.com 8; ig (utm) 5; www.bing.com 3; mailchimp utm 2; youtube utm 2; duckduckgo 2; vercel.com 2 (likely the team's own preview clicks).
- Totals: GB pageviews 244 (230 people) in Nov, 174 (141 people) in Dec to date. Non GB pageviews 613 in Nov and 2,763 in Dec, most of December's being the bot flood (see below). — [PH, monthly totals query]

**GB stage check steps by entry source, 19 Nov to 14 Dec (distinct sessions per step)** — [PH, steps by source query]

| Entry source | intro | q1 | q2 | q4 | reassure | result | account screen |
|---|--:|--:|--:|--:|--:|--:|--:|
| mumsnet (utm_medium forum, utm_campaign ten-parents) | 42 | 19 | 19 | 18 | 17 | 17 | 2 |
| www.mumsnet.com (referrer, no utm) | 23 | 5 | 5 | 4 | 4 | 4 | 0 |
| direct (no referrer) | 25 | 37 | 8 | 6 | 6 | 6 | 2 |
| www.linkedin.com (+1 com.linkedin.android intro) | 1 | 10 | 5 | 4 | 4 | 4 | 2 |
| internal guidedchildhood.com | 13 | 7 | 7 | 7 | 6 | 6 | 3 |
| www.google.com | 0 | 7 | 7 | 4 | 2 | 2 | 0 |
| ig (utm_medium social) | 0 | 4 | 4 | 4 | 4 | 4 | 2 |
| l.instagram.com | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| www.bing.com | 0 | 1 | 1 | 1 | 1 | 1 | 0 |
| duckduckgo, mailchimp, youtube, vercel | 0 | 1 each | | | | | 0 |

- All Mumsnet sessions fall on a single day, 24 Nov 2026 (first and last day both 2026-11-24). — [PH, sources with date range query]
- The ig sessions all fall on 12 Dec 2026; LinkedIn sessions run 25 Nov to 13 Dec; Google 23 Nov to 13 Dec. — [PH, sources with date range query]
- GB Google: 55 sessions since 19 Nov, 7 started, 2 results. GB Bing 4 sessions, 1 result. — [PH, sources with date range query]
- Context from the weekly AI and search check: in the 7 days to 7 Dec, 86 search and AI sessions (all countries), 15 started the check (17 percent; prior week 17 of 167, 10 percent); funnel q1 67, q2 16, q4 6, result 3. Google by day fell 43 (1 Dec), 17, 8, 5, 8, 7, 3. — [content/seo/ai-visibility/2026-12-07.md](content/seo/ai-visibility/2026-12-07.md)

**Caveats on these counts**
- Before 24 Nov every visit logged two intro events and the service worker reloaded the page on first visit, so PostHog double counted some starts until fixed that day. — [plans/decisions-archive/2026-11.md, 24 Nov entries lines 1287 to 1351](plans/decisions-archive/2026-11.md)
- Intro is only shown to some arrivals (ad and post visits see the promise above q1 from 24 Nov), so q1 is the better "started" measure. — [plans/decisions-archive/2026-11.md line 1287 to 1291](plans/decisions-archive/2026-11.md)
- A second grouping that excluded sessions whose entry referrer was recorded as `$direct` gave slightly lower Mumsnet numbers (43 sessions, 16 q1, 15 result, 1 account screen), so the Mumsnet utm figures are 15 to 17 results depending on attribution. — [PH, sources with date range query]

**The bot flood (exclude)** — [PH, non GB weekly query]; [plans/decisions.md line 201](plans/decisions.md)
- Week of 6 Dec: Singapore direct 1,220 sessions (61 q1 events, 0 results); Brazil 56, China 23, Turkey 19, Bangladesh 18, Iraq 14, Kenya 14, Pakistan 12, Argentina 12, etc., nearly all `$direct`.
- Week of 13 Dec: Singapore direct 522; Brazil 80 (41 q1 events); Argentina 22; Tunisia 12; South Africa 8; none reached the result.
- The log records one Singapore desktop Chrome crawler making 520 of 600 pageviews on 6 and 7 Dec; PostHog's internal and test filter now drops it. — [plans/decisions.md line 201](plans/decisions.md)
- Pre flood non GB traffic of note: US m.facebook.com 21 sessions (14 q1, 0 results) plus www.facebook.com 9 (8 q1, 0 results), 22 Nov to 12 Dec; non GB Google 187 sessions (21 q1, 3 results, 2 account screen), mostly US. — [PH, sources with date range query]

### Inferences
- The only proven UK traffic spike in the tracked period is community posting in a parents' forum (Mumsnet), and it converted unusually well into the check: roughly 1 in 3 GB Mumsnet arrivals answered q1 and nearly all who answered q1 reached the result. Its weakness is persistence: one day, then nothing.
- LinkedIn's visitors are few but the ones who come start the check (10 of 10 sessions hit q1), which fits the 365 day finding that links in posts barely get clicked (see Q3).
- The 12 Dec Instagram cluster (4 sessions, all reaching result, 2 reaching the account screen, all on one day) is either a real post response or internal testing; it cannot be told apart from this data alone.
- US Facebook sessions that start but never finish look like link previewers or in app browser bounces, consistent with the ads log's warning about Facebook link checkers.

### Gaps
- No GB source data at all for 1 Sep to 18 Nov in PostHog. The Supabase `video_links` per channel counts (founder page Friday number) were not readable here; the report writer should treat Sep to mid Nov channel numbers as known only through the figures quoted in the decision and ads logs.
- No `$geoip` split is available for the Supabase link counter, so ad link checks (Meta round 1) cannot be split UK versus elsewhere.

## Q2. Which channel produced each of the account sign ups since September

### Takeaway
There have been essentially no real sign ups since September. PostHog has recorded 4 `account_created` events ever, only 1 from the UK (25 Nov, desktop, no referrer, landing on the home page); the other 3 were US and Bangladesh, two of them from Google landing on the "is TikTok safe for a 12/14 year old" pages. No sign up is tied to a utm or tracked link.

### Cited Findings
- All `account_created` events in PostHog (no personal data read): — [PH, account_created attribution query]
  - 25 Nov, GB, desktop, entry referrer `$direct`, entry page `/`, no utm.
  - 27 Nov, US, tablet, internal referrer, entry `/starter-pack`, no utm.
  - 28 Nov, Bangladesh, mobile, www.google.com, entry `/is-tiktok-safe-for-12-year-old`.
  - 30 Nov, US, mobile, www.google.com, entry `/is-tiktok-safe-for-14-year-old`.
  - None since 30 Nov.
- About 13 GB sessions reached the stage check "account" screen (Mumsnet 2, direct 2, LinkedIn 2, internal 3, ig 2, l.instagram 1) but only 1 GB `account_created` fired. — [PH, steps by source query]
- 2 Nov: "no parent spoke to DiGi in seven days (31 accounts, one paid and it is his, no signup since 28 September)". — [plans/decisions-archive/2026-11.md line 249](plans/decisions-archive/2026-11.md)
- 6 Nov: "4 stage checks started in 30 days, and of 32 accounts and 54 leads all but a handful are Justin's own test addresses, so there are no real sign ups yet"; `starter_leads.converted` false for all 54. — [plans/decisions-archive/2026-11.md line 341](plans/decisions-archive/2026-11.md)
- Around 20 Nov: "Rachel is the one live family"; no finished day since 28 September. — [plans/decisions-archive/2026-11.md line 810](plans/decisions-archive/2026-11.md)
- 24 Nov: "Justin: no sign ups"; tracking since 19 Nov works end to end; next step ten parent conversations before more building. — [plans/decisions-archive/2026-11.md lines 1287 to 1292](plans/decisions-archive/2026-11.md)
- Meta ads round 1: 20 stage checks begun from the winning card, 6 saw the pathway, none signed up. — [content/ads/results-log.md](content/ads/results-log.md)
- Mumsnet: visitors who reached the result "read and left (1 in 10 went on)"; none saw the save button because it only appeared after 520px of scroll (fixed 26 Nov). — [plans/decisions-archive/2026-11.md lines 1352 and 1392](plans/decisions-archive/2026-11.md)

### Inferences
- The leak is after the result screen, not before it: Mumsnet, Meta ads and LinkedIn all delivered completed checks but zero attributable accounts. Channel choice is therefore not the only bottleneck; the result to account step is.
- The account screen to `account_created` gap (13 to 1 in GB) suggests either real drop off at the form or an event that does not fire on every sign up path; worth verifying against Supabase before drawing channel conclusions.
- Google search to an app age page is the only path that produced sign ups (2 of the 4, both non UK).

### Gaps
- Supabase `profiles` (with `video_link` and `utm_*` stored at trial grant since migration 388) would give the authoritative per channel sign up count; it could not be read in this run.
- Whether the one GB sign up of 25 Nov is a real parent or a test account is unknown.

## Q3. What LinkedIn analytics and ads logs say about clicks to the site

### Takeaway
LinkedIn drives impressions, not clicks: a year of posting produced 13 visits to links in posts against 165 profile button clicks, and PostHog shows about 10 GB LinkedIn sessions in four weeks. Paid Meta ads produced the only measured click volume (700 clicks, 20 checks from one card for under £35) but no sign ups, and every round since has stalled unlaunched.

### Cited Findings
**LinkedIn**
- 365 days to 20 Oct 2026: Premium profile button clicks 165; "Visits to links in all posts, the whole year" 13. "A year of posting produced thirteen link clicks." — [content/analytics/linkedin-365-days-2026-10-20.md](content/analytics/linkedin-365-days-2026-10-20.md)
- Best LinkedIn format reached 73,911 impressions (the proven format named in the plan). — [THE-STORY.md section 9](THE-STORY.md)
- Metricool (12 Nov to 2 Dec) returned only three posts: two videos (94 and 83 impressions) and one text post (925). Metricool is not yet a full record. — [content/analytics/metricool-linkedin-2026-12-02.md](content/analytics/metricool-linkedin-2026-12-02.md)
- The learning log lists website visits and school enquiries from LinkedIn as still MISSING. — [content/analytics/linkedin-learning-log.md](content/analytics/linkedin-learning-log.md)
- PostHog since 19 Nov: GB www.linkedin.com 10 sessions (25 Nov to 13 Dec), 10 q1, 4 results, 2 account screen; 8 GB LinkedIn visitors in Dec, 2 in Nov. — [PH]
- Weekly check to 7 Dec: LinkedIn 4 visits, Facebook 3. — [content/seo/ai-visibility/2026-12-07.md](content/seo/ai-visibility/2026-12-07.md)

**Paid (Meta, Facebook and Instagram)**
- Round 1, live 12 to 19 Nov, £34.39 in all: 16,542 reached and 455 clicks by 16 Nov. Initially 0 checks because q1 asked for the child's name and birth date; fixed to one tap on 14 Nov. — [content/ads/results-log.md](content/ads/results-log.md)
- Winner "left out" (Everyone is on Snapchat. They are not.): 9,794 reached, 700 clicks, £27.89, 20 stage checks begun, 2.0 per thousand reached, £1.39 a check; 6 saw the pathway, 0 signed up. The other five cards were retired with 0 or 1 checks (7 to 44 clicks each). — [content/ads/results-log.md](content/ads/results-log.md)
- Round 2 never loaded; round 3 loaded paused 23 Nov, never switched on, ended 30 Nov: 0 reached, £0. Still not run at 7 Dec; Justin's choice pending between running it and dropping paid for now. — [content/ads/results-log.md](content/ads/results-log.md); [plans/decisions-archive/2026-12.md line 538 onward](plans/decisions-archive/2026-12.md)
- Our own "opened" counts are inflated by Facebook link checkers (about 1,370 opens versus 136 landing page loads in the first read; 6 to 7 opens per code per week with no advert live). — [content/ads/results-log.md](content/ads/results-log.md)
- A 30s "ban film" advert is planned, organic first (TikTok 12 Dec) then Justin's yes; Social Billboard rounds all "not yet". — [content/ads/results-log.md](content/ads/results-log.md)

### Inferences
- Paid Meta is the only channel with a measured cost per check (£1.39), roughly two orders of magnitude cheaper per check than nothing, but it has never produced a sign up and has not run since 19 Nov.
- LinkedIn is a reach and credibility channel; as a traffic channel it is close to nil unless the profile button is the route.

### Gaps
- No per post LinkedIn click data (each post's own analytics export was never imported). Per post `li-` link codes, if used, live in Supabase.
- Meta round 1 stage checks are from the Supabase link counter; PostHog was not live for most of the test (12 to 19 Nov), so no country split.

## Q4. Which channels have been tried and what each produced, and which playbook channels have not been switched on

### Takeaway
The playbook's order is own posting, parent groups, the share loop, paid creators, search, schools. In practice: LinkedIn posting is on but sends almost nobody; parent groups were tried once (one Mumsnet thread, the best result yet, since deleted, no repeat); the share loop is built but shows no traffic; paid creators were never started (a small Meta ads test ran instead); search pages are built and bring a steady but falling trickle; schools have not started beyond links and drafts. Facebook groups, Reddit and paid creators are the clearest untried steps.

### Cited Findings
**Channel by channel**
- **LinkedIn (playbook Part 2):** running for a year; 13 link visits a year; about 10 GB sessions since 19 Nov (see Q3). — [content/analytics/linkedin-365-days-2026-10-20.md](content/analytics/linkedin-365-days-2026-10-20.md); [PH]
- **Mumsnet (Part 3):** one "ten parents" post on 24 Nov (utm_campaign ten-parents, medium forum) produced the largest GB spike: 93 GB visitors in Nov from the utm alone, about 21 to 24 q1 starts, 15 to 21 results, 2 account screens, 0 confirmed sign ups. — [PH]. Replies called the post machine written and the link unknown; the thread was deleted; from 26 Nov Justin writes in other people's spaces himself and Claude only checks. — [plans/decisions-archive/2026-11.md lines 1334, 1373 to 1376](plans/decisions-archive/2026-11.md); [plans/DISTRIBUTION-PLAYBOOK-step-by-step.md Part 3](plans/DISTRIBUTION-PLAYBOOK-step-by-step.md)
- **Facebook groups and Reddit (Part 3):** no record of any seeded post in the decision log; Reddit, Netmums and public Facebook pages were only read for research and were unreadable without a login. GB Facebook referrals in PostHog: 0. — [plans/decisions-archive/2026-11.md line 725](plans/decisions-archive/2026-11.md); [PH]
- **Share loop (Part 1.2 and 3):** the `stage-share` link code exists (migration 379) and a referral scheme with £5 off was built, but migration 360 was never applied until 13 Oct so "no referral was ever recorded". No share or referral source appears in PostHog. — [supabase/migrations/379_stage_checks_by_source.sql](supabase/migrations/379_stage_checks_by_source.sql); [plans/decisions-archive/2026-10.md lines 560 to 568](plans/decisions-archive/2026-10.md); [PH]
- **Paid parent creators (Part 4):** no record of clips cut for creators, DMs sent or creators booked. Paid spend went to Meta ads instead (£34.39, see Q3). — [content/ads/results-log.md](content/ads/results-log.md); decision log searched for creator outreach with no hits
- **Instagram (family account):** 4 GB `ig` utm sessions plus 1 l.instagram.com, all on 12 Dec, all reaching the result. Our own Instagram gives carousels a median of 35 views against 257 for Reels. — [PH]; [plans/decisions-archive/2026-12.md line 421](plans/decisions-archive/2026-12.md)
- **TikTok:** ten DiGi shorts approved for scheduling through Metricool to TikTok and Instagram on 1 Dec; zero tiktok referrals of any country in PostHog to 14 Dec. — [plans/decisions-archive/2026-12.md line 171](plans/decisions-archive/2026-12.md); [PH]
- **YouTube:** 2 GB `youtube` utm visitors in Dec (campaign "guilt", 1 q1). — [PH]
- **Email:** the "warm ring" of 30 personal emails sent 16 Nov to /v/warm-ring (results only in Supabase); PostHog shows email and mailchimp utms at 1 to 2 sessions each. The playbook treats email as conversion, not distribution. — [plans/decisions-archive/2026-11.md line 922](plans/decisions-archive/2026-11.md); [PH]
- **Search (Part 6.1):** app age pages and guides built. Search Console 28 Nov to 4 Dec: 24,838 impressions, 92 clicks, position about 8; daily impressions fell from about 7,500 (25 to 27 Nov) to about 1,950 (3 to 4 Dec), click rate about 0.4 percent. Google produced 2 of the 4 PostHog sign ups (non UK). — [content/seo/ai-visibility/2026-12-07.md](content/seo/ai-visibility/2026-12-07.md); [plans/decisions-archive/2026-12.md lines 139, 442](plans/decisions-archive/2026-12.md); [PH]
- **AI assistants:** 0 of 35 tracked questions cite or name Guided Childhood; ChatGPT and Gemini name NSPCC, Internet Matters, Ofcom, Qustodio. ChatGPT 3 views and Gemini 1 in the week to 7 Dec; Bing reported Copilot cited the site 30 times on 25 to 28 Nov. PostHog: gemini.google.com 3 non GB sessions, 0 checks. — [content/seo/ai-visibility/2026-12-07.md](content/seo/ai-visibility/2026-12-07.md); [plans/decisions-archive/2026-12.md lines 263 to 265, 542](plans/decisions-archive/2026-12.md); [PH]
- **Schools (Part 6.2):** school links exist (migration 353); PTA talk drafts to four primaries sat in Gmail (6 Nov); Safer Internet Day supporter form and six outreach drafts (2 Dec). One GB visit from livewell.bathnes.gov.uk (3 Dec). No pilot recorded. — [plans/decisions-archive/2026-11.md line 341](plans/decisions-archive/2026-11.md); [plans/decisions-archive/2026-12.md lines 274 to 279](plans/decisions-archive/2026-12.md); [PH]
- **Local press and friends of friends:** the 6 Nov "first 20 sign ups" plan set four doors (friends of friends, local press, local parent groups with the admin's yes, a class or PTA) with 19 tracked `/v/` codes. Only the warm ring is recorded as sent. — [plans/decisions-archive/2026-11.md lines 339 to 341, 922](plans/decisions-archive/2026-11.md)

**What the playbook says comes next**
- Order: own posting, parent groups, share loop, paid creators (£750 to £1,000 cap, only after free traffic converts to sign ups), search, schools. "Do not pay a penny until your free posts and group seeds are sending parents to the stage check and some are signing up." — [plans/DISTRIBUTION-PLAYBOOK-step-by-step.md](plans/DISTRIBUTION-PLAYBOOK-step-by-step.md)
- Part 3 asks for five Facebook groups plus Mumsnet plus one or two subreddits, a few days of helpful replies with no link, then at least five seeded threads, one in ten posts mentioning the tool, each with its own `grp-` link. — [plans/DISTRIBUTION-PLAYBOOK-step-by-step.md Part 3](plans/DISTRIBUTION-PLAYBOOK-step-by-step.md)
- THE-STORY puts the same order and the target of about 8,000 stage checks for 325 payers at 4 percent. — [THE-STORY.md section 9](THE-STORY.md)

### Inferences
- The next playbook step not yet done is Part 3 done properly: sustained, Justin written participation across several Facebook groups, Mumsnet and Reddit with one seeded thread at a time. One Mumsnet post is the only group seed on record and it is the best performing source the site has had, so the evidence supports this step.
- Part 4 (paid creators) should stay off by the playbook's own money rule, because no free channel has yet produced a confirmed real sign up.
- Against the 8,000 checks target, the tracked period shows on the order of 60 to 70 genuine GB q1 starts in four weeks across all sources.

### Gaps
- Whether Justin has joined or posted in any Facebook group or subreddit outside the repo record is unknown.
- Warm ring, film link and group link results (Supabase) could not be read, so friends of friends and any `grp-` seeds cannot be scored here.
- The Part 1.1 Google Sheet of daily signups and quiz starts: no evidence it exists; the founder page Friday number and PostHog appear to have replaced it.
