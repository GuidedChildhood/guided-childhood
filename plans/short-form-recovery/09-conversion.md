# Short form recovery, part 9: conversion

Written 17 December 2026. Lens: which short form content produces profile
visits, follows, website visits, stage checks, accounts and payments.
Read only throughout: nothing was posted, scheduled, edited or moved in
Metricool, PostHog, Supabase or any platform. Counts only, no names or
addresses. Method follows `plans/linkedin-recovery/07-conversion.md`.

## Five line summary

1. In the last 90 days short form (Instagram, TikTok, Facebook Reels, YouTube Shorts) produced roughly 60,000 views and **no confirmed real UK stage check, no real account and no payment**; every UK session tagged to a social platform matches our own testing or a link checker.
2. TikTok is the biggest reach channel (62 videos, about 26,300 views) and the least connected: **zero sessions** in PostHog from TikTok, its one tagged link (`ban-tt`) has never been opened, and the account has 41 followers.
3. Instagram's two best Reels (Snapchat 1,276 views, GTA VI 1,237) brought 2 and 0 new followers on their days; across 12 Nov to 16 Dec the account gained 19 followers and lost 51.
4. The loss after the click is the same wall LinkedIn found: UK, all sources, 47 stage check results, 13 account screens, at most 1 account, 0 paid; short form cannot be judged on customers until that step converts.
5. The 30 day test is unmeasurable as things stand: no tagged TikTok bio link, no per Reel link, no Instagram profile visit or link tap data in any system we can read, no internal traffic flag, and bots in every social referrer bucket.

## What was read

| Source | Window | What it gives |
|---|---|---|
| Metricool brand 8056608 (Instagram `guidedchildhood`, TikTok `guidedchildhood`, Facebook page, YouTube channel) | 18 Sep to 17 Dec 2026 | Followers, follows gained and lost, views, per Reel and per video stats, TikTok profile views and view sources |
| PostHog project (public pages of www.guidedchildhood.com) | 19 Nov to 17 Dec 2026 (data starts 19 Nov) | Sessions by referrer and UTM, every `stage_check_step`, `account_created` |
| Supabase (SELECT only, aggregates) | 18 Sep to 17 Dec 2026 | `video_links` and `video_link_events` per code and UTM, `profiles`, `starter_leads`, `orders`, `free_download_events` |
| Repo | current | `app/api/video-link/started/route.ts`, posting packs with UTMs, `plans/short-form-recovery/01-analytics.md` |

Observation labels: everything below is **page metadata** (analytics rows and
captions as text). No video footage or transcript was retrieved for this lens.

## 1. The funnel, last 90 days, by platform

"Real" means not matching our own testing, a link checker or a bot. Where a
count cannot be split, it is reported raw and the doubt is named.

| Step | Instagram | TikTok | Facebook (organic Reels and posts) | YouTube (Shorts and long) |
|---|---|---|---|---|
| Content published | 36 Reels (all since 2 Nov) + 25 feed posts | 62 videos (since 5 Nov) | about 40 Reels + feed posts | 27 videos |
| Views | Reels: 1,237 and 1,276 at the top, median about 142 (see 01) | about 26,300 (sum of TKEV02 by publish day) | about 4,900 Reel views | about 500 |
| Profile visits | **Not readable** (Metricool field deprecated; only in the Instagram app) | 19 profile views, 3 to 15 Dec only (TKEV09 empty before) | Page views 0 to 10 a day | Not offered |
| Follows | 45 gained, 103 lost over 90 days; 5,636 on 12 Nov to 5,605 on 16 Dec | 39 to 41 (follower data only from 30 Nov) | 2 gained, 6 lost; 1,361 to 1,357 | 126 subscribers; 2 gained, 1 lost |
| Site sessions, UK | 5, all tagged `utm_source=ig&utm_content=link_in_bio`, all 12 Dec | **0** | 0 | 5 |
| Site sessions, outside UK | 8 (Council Bluffs data centre and untagged Free Saturday links) | 0 | 45 untagged referrer + 28 tagged paid, almost all US | 1 |
| Stage check begun, UK | 5 | 0 | 0 | 1 |
| Result reached, UK | 5 | 0 | 0 | 1 |
| Account screen, UK | 3 | 0 | 0 | 1 |
| Account created | 0 | 0 | 0 | 0 |
| Paid | 0 | 0 | 0 | 0 |
| **Of which plausibly real** | **0 confirmed** | 0 | 0 | **0 confirmed** |

### Why the social site sessions are not counted as parents

- **Instagram, 5 UK sessions (12 Dec).** All five: iOS Mobile Safari, geolocated Bristol, between 17:18 and 19:48 on one evening, each running the whole check to the result, three to the account screen, none making an account. Bath geolocates to Bristol often. This is the pattern of the link in bio being tested after it was tagged, which 07 already suspected. Not proved. **moderate**.
- **YouTube, 5 UK sessions.** Two on 10 Dec came from `vercel.com` (our own deploy preview) one second apart; two on 14 Dec were paired Windows desktops one second apart, 0 seconds long (link checkers). The fifth, 16 Dec, iOS, Bristol, from youtube.com, reached the account screen. Same caveat as Instagram. **moderate**.
- **Facebook, all of it.** Every session with a Facebook referrer or tag is outside the UK (US, Sweden, Ireland, Hong Kong), almost all last 28 to 31 seconds and stop at question one, and the paid round 1 links are still being "opened" daily on 17 Dec, four weeks after the adverts stopped. That is link scanning, not people. **strong** as a pattern.
- **TikTok.** Nothing to explain: no session, no link event. **strong**.

The single profile carrying `utm_source=ig` (14 November, `warm-ring` link) is a
plus alias address, the test account pattern. **strong** that it is not a
customer.

### Everything else in the same window (context)

UK, all sources, 19 Nov to 17 Dec (PostHog, B2 method): 430 or so sessions,
174 saw the check, 60 began, 47 reached a result, 13 opened the account screen,
1 account (judged a walk through in the 14 December plan), 0 paid. Mumsnet, one
thread, is 27 of the 47 results. `profiles`: 9 made in the 90 days (5 on plain
addresses), none in December. `starter_leads`: 11 in the 90 days, 6 of them plus
aliases, none in December. No paid order exists. **strong**.

## 2. Which content produced follows and profile visits

Metricool gives follows per account per day, not per Reel, so this is a day
level read. Days with one Reel and a large spike are the cleanest.

| Day | What went out | Views that day (account) | Accounts engaged | Follows gained | Lost |
|---|---|---|---|---|---|
| 2 Nov | Justin to camera, account change Reel (703 views, 13 shares, 6 comments) | 715 | n/a | 3 | 4 |
| 23 Nov | GTA VI evidence Reel (1,237 views, 10 likes, 1 save) | 1,138 | 10 | **0** | 3 |
| 11 Dec | Snapchat "everyone's on it" Reel at 19:30 (1,276 views, 3 saves) and turn it over lesson (566, 9 shares) | 1,510 | 15 | **2** | 2 |
| 12 Dec | Two Reels including DiGi 5am demo | 713 | 4 | 2 | 2 |

Findings:

- **F1. Reach on Instagram is not turning into follows.** The two biggest Reels of the quarter added 2 followers between them. Over five weeks of the heaviest posting the account has done, it lost a net 31. **strong** as counts (90 days of daily data), **weak** on cause. The likeliest cause, already raised in 01, is a ten year cake topper audience unfollowing as the subject changed, which masks any new parent follows; Metricool cannot split them.
- **F2. TikTok views do not reach the profile.** About 26,300 views, 41 followers in all, and 19 profile views in the 13 days that report them. Metricool's per video view source (TKPO16, TKPO20; returned with values on 17 Dec although 01 found them null) puts 95 to 99 percent of views in For You and 0 to 14 percent from the profile page, highest on the 54 second smart glasses video. Average time watched is 1 to 10 seconds. The full watched rate field returned values between 0 and 0.0024, which looks mis scaled, so it is not used. **moderate** (platform figures through a third party, one export).
- **F3. Nothing is per post below the profile.** Per Reel profile visits, follows and link taps exist only inside the Instagram app's insights; Metricool exposes none of them. TikTok's per video profile visits are not in Metricool either. **strong** that the gap exists.
- **F4. The "send this to" share line does get shares when the content is a lesson clip** (turn it over, 9 shares; account change Reel, 13) but not on the evidence Reels it was written for (Snapchat 0, GTA VI 0, Robux 0). **weak** (single digits).

## 3. Which content produced website visits and stage checks

**None that can be shown.** Every Reel caption since 2 Nov ends on the stage
check and "link in bio" or "link in our profile". The bio link was tagged
(`utm_source=ig&utm_medium=social&utm_content=link_in_bio`) and first appears in
PostHog on 12 Dec. Since then: 5 UK sessions, all one device pattern on one
evening. Before 12 Dec the `instagram-bio` source link logged 33 "opens"
between 6 and 23 Nov and 0 starts, and opens are known to count previews.
**strong** that short form has no measured stage check; **moderate** that the
true number is close to zero rather than hidden (TikTok and Instagram in app
browsers can drop the referrer, so some visits could sit in "direct"; but UK
direct produced only 6 begun checks in four weeks in total, so the hidden pool
is small either way).

Tagged links exist for content that was never pushed with a link that works:

| Code | Made | Opens | Starts | Note |
|---|---|---|---|---|
| `ban-tt` (TikTok) | 10 Dec | 0 | 0 | The only TikTok link ever made |
| `yt-ks1-03`, `yt-ks1-32`, `yt-ks1-33` | 8 Dec | 0 | 0 | |
| `group-chat`, `bedroom-phone`, `roblox-strangers` (Instagram and Facebook) | 8 Dec | 0 | 0 | Instagram captions cannot carry a clickable link |
| `guilt` (film, used on Facebook and YouTube) | 8 Dec | 24 | 0 | Opens are previews; YouTube sessions match our preview and checkers |
| `instagram-bio` | 16 Oct | 33 | 0 | Superseded by the UTM tagged bio link on 12 Dec |

## 4. Paid against organic, for reference

The Facebook advert test (12 to 19 Nov, £34.39, from 07 and
`content/ads/results-log.md`) is the only social spend. Supabase: `r1-left-out`
20 starts and 6 pathways, everything else 0 or 1 start, 0 save screens, 0
accounts. PostHog shows the round 3 sessions as US, Swedish and Irish, never
past question one. So the best measured social result in the business is 6
pathways from one paid advert, and it ended at the same account wall.
**strong** as counts.

## 5. Official guidance, independent evidence, folklore

| Claim | Status | Use |
|---|---|---|
| Instagram captions do not carry clickable links; the profile link and Story link stickers do | Official platform behaviour, widely documented | Per Reel attribution has to go through a Story sticker, a rotating bio code, or a DM reply |
| A TikTok personal account needs 1,000 followers for a clickable bio link; a business account can add one below that, with regional and registration conditions | Third party guides agree on the 1,000 figure and disagree on the business rules ([Buffer](https://buffer.com/resources/how-to-put-a-link-in-tiktok-bio), [Shopify](https://www.shopify.com/blog/how-to-add-link-to-tiktok-bio), [Stan](https://stan.store/blog/tiktok-link-bio-requirements-2026-guide/)); TikTok's own help page was not reached | **Justin to check in the app whether the account shows a website field.** Metricool reporting saves on videos after 19 Nov suggests a business account, but that is inference |
| Instagram in app insights show profile activity (profile visits, external link taps) | Third party guides ([HubSpot](https://blog.hubspot.com/marketing/how-to-use-instagram-insights), [Shopify](https://www.shopify.com/in/blog/instagram-insights)); Meta's API documents a `profile_links_taps` metric covering contact buttons only ([Meta developers](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights)), and one data vendor says website taps are no longer exposed through the API ([Supermetrics](https://docs.supermetrics.com/docs/en/instagram-insights-fields)) | Treat link taps as a weekly screenshot item, not an API feed |
| YouTube made links in Shorts descriptions and comments unclickable in 2023 and pointed creators to related video links and channel links | Official announcement from that year, recalled, not re fetched in this session | Do not expect Shorts descriptions to send traffic; the 16 Dec YouTube session came from a long form video description |
| "Comment a word and we DM you the link" lifts link taps | Folklore among creators; no independent study found | Testable cheaply by hand, Justin replies, Claude never does |

## 6. What tracking is missing to measure the 30 day experiment

Ordered by how much of the experiment each one blocks.

| # | Gap | Effect today | Smallest fix | Who |
|---|---|---|---|---|
| 1 | **No tagged TikTok link anywhere live** | TikTok cannot be credited with a single visit. TikTok's in app browser often drops the referrer, so untagged visits land in "direct" | Confirm whether a bio website field is available. If yes: `guidedchildhood.com/v/tt-bio?utm_source=tiktok&utm_medium=bio`. If no: a short typed path on the end card that sets the UTM server side (a code change to add a vanity redirect such as `/tt`) | Justin (profile), Claude (code, on request) |
| 2 | **One bio link for every Reel** | Visits cannot be tied to a Reel, only to a day | Rotate the bio code weekly (`utm_content=ig-wk51` and so on), and for the one test Reel a day put a Story link sticker with `utm_content=<mmdd-slug>` | Justin posts; the codes can be prepared in advance |
| 3 | **Instagram profile visits, follows per Reel and link taps are not in any system we read** | The top of the conversion funnel is invisible | One screenshot a week of the Instagram professional dashboard (account profile activity) and of each test Reel's insights, saved to `content/analytics/`, read on the Friday review | Justin, about five minutes a week |
| 4 | **No internal traffic flag** | Our own checks of the link look exactly like a parent (the 12 Dec Instagram sessions) | A one time `?internal=1` visit on each team device sets a cookie that PostHog and `video_link_events` both skip; or at minimum log the times links are tested | Claude (code change, on request) |
| 5 | **Bots inside the social buckets** | Facebook referrer sessions and source link opens are mostly scanners; the Singapore run inflates "direct" | Report only: UK, session longer than 5 seconds, reached question two. Never report opens. Same filter as 07 | Claude, in the Friday query |
| 6 | **Leads carry no channel** | A parent who leaves an email from a Reel is credited to nobody | Write the UTM cookie onto `starter_leads` the way the trial grant writes it onto `profiles` (07 gap, still open) | Claude (code change) |
| 7 | **UTMs are not on our own PostHog events** | Each step needs a session join (07 appendix B2) | Add the four UTM values to the event properties in `lib/analytics/posthog-policy.ts` (07 gap, still open) | Claude (code change) |
| 8 | **Account step converts for nobody** | Any short form win stops at 47 results, 13 account screens, 1 account | Read the email first account screen change from 14 Dec before blaming any channel | Already in hand |
| 9 | **Metricool gaps** | No per Reel follows or profile visits, TikTok completion looks mis scaled, Facebook Reel reach returns 0 | TikTok Studio and Instagram insights screenshots for the test posts only | Justin |

## 7. What Guided Childhood should test (30 days)

The goal for short form in this window is **people reaching the stage check
from a tagged short form link**, not views. Expect small numbers and report
counts, never rates, under about 20 events.

1. **Fix the plumbing first, days 1 to 3.** Items 1, 2, 4 and 5 above. Without them every result is unreadable, and the test should not start.
2. **One measured primary number:** UK stage check results from sessions tagged `utm_source` instagram, ig, tiktok, facebook or youtube, excluding internal traffic. Baseline: **0**. Floor for "it is working": 10 results in 30 days from any short form source. Stretch: 25, which would be about Mumsnet's one thread.
3. **Two supporting numbers, weekly:** follows gained minus lost per platform (baseline Instagram minus 6 a week, TikTok plus 0.5 a week), and profile visits per 1,000 views from the screenshots (no baseline exists; week one sets it).
4. **The CTA arms, one variable at a time, on the Reel type that already gets reach** (topical evidence Reel with a named UK figure, from 01):
   - A: current line, kept as it is: "What stage is your child? Three questions, no sign up. Link in our profile."
   - B: Story link sticker posted the same evening, card one as the image, with its own `utm_content`.
   - C: "Comment STAGE and we will send you the link." Justin replies by hand. Count the comments and the sessions on that Reel's code.
5. **TikTok only if a link can exist.** If the bio field is not available, test an end card with a short typed address for two weeks; if it produces no session, stop asking TikTok for traffic and treat it as reach only.
6. **Do not test on YouTube Shorts for traffic.** Use a related video link to the long form film that carries the tagged description link, and count only that.
7. **Read at day 14 for process only** (were the links live, were screenshots taken) and at day 30 for the result, in the Friday review, beside the LinkedIn columns.

Recommended copy lines for the arms are written above without dashes; any new
line goes through founder voice review before use.

## What is needed from Justin

1. Check whether the TikTok profile can show a website link, and if so put the tagged one on it.
2. Say when the Instagram bio link was tested on 12 December, so those five sessions can be closed as ours or kept.
3. One Instagram and one TikTok insights screenshot a week during the test.
4. Agree that the 30 day test does not start until the links are tagged.

## What I could not access

- **Instagram profile visits, external link taps and follows per Reel.** Metricool deprecated profile views and offers no link tap field; these live only in the Instagram app.
- **TikTok per video profile visits, follows from a video, and a reliable completion rate.** Metricool's full watched rate looks mis scaled; TikTok Studio was not reachable.
- **Whether the TikTok account has a bio link at all, and what it points to.** No tool here reads profile settings.
- **Any PostHog data before 19 November 2026.** The first six weeks of the 90 day window have site data only from Supabase source links.
- **Facebook Reel reach** (returned as 0 against non zero views) and Facebook follower demographics.
- **TikTok's own help page on bio link rules**; only third party guides came back from search.
- **Footage or transcripts** of any video. This lens read analytics and captions only.
- **Who the five Bristol iOS sessions were.** Anonymous by design, so "our own testing" is an inference from device, place and timing.

## Appendix: queries (read only)

PostHog, session funnel by social source (adapted from 07 B2, adds TikTok and YouTube short domains):

```sql
WITH s AS (SELECT $session_id AS sid, min(timestamp) AS t0, any(properties.$geoip_country_code) AS cc,
  max(coalesce(nullIf(properties.utm_source,''),'')) AS us, max(coalesce(nullIf(properties.utm_medium,''),'')) AS um,
  argMin(coalesce(nullIf(properties.$referring_domain,''),''), timestamp) AS ref,
  maxIf(1, event='stage_check_step' AND properties.step IN ('intro','q1')) AS s_seen,
  maxIf(1, event='stage_check_step' AND properties.step='q2') AS s_begun,
  maxIf(1, event='stage_check_step' AND properties.step='result') AS s_result,
  maxIf(1, event='stage_check_step' AND properties.step='account') AS s_account,
  maxIf(1, event='account_created') AS s_created
 FROM events WHERE timestamp >= '2026-09-18' GROUP BY sid)
SELECT if(cc='GB','GB','non_GB') region, multiIf(us ILIKE '%tiktok%' OR ref ILIKE '%tiktok%','tiktok', ... ) source,
 count() sessions, sum(s_seen), sum(s_begun), sum(s_result), sum(s_account), sum(s_created)
FROM s GROUP BY region, source
```

PostHog, each social session with device, city and steps (for the test traffic read): as 07 B3 with `HAVING` on
instagram, ig, tiktok, youtube, facebook in `utm_source` or referrer.

Supabase:

```sql
select l.channel, l.code, l.created_at::date made,
 count(e.id) filter (where e.kind='opened') opened, count(e.id) filter (where e.kind='started') started,
 count(e.id) filter (where e.kind='pathway') pathway, count(e.id) filter (where e.kind='save') save
from video_links l left join video_link_events e on e.code=l.code
where l.channel in ('instagram','tiktok','youtube','film','facebook','share') group by 1,2,3;

select coalesce(utm_source,'(none)'), coalesce(utm_medium,'(none)'), coalesce(utm_campaign,'(none)'), code, kind, count(*)
from video_link_events where created_at >= '2026-09-18'
 and utm_source ilike any (array['%ig%','%insta%','%tiktok%','%youtube%','%face%','%fb%']) group by 1,2,3,4,5;
```

Metricool (brand 8056608, analytics only): IGEV01, IGEV43, IGEV44, IGEV05, IGEV06, IGEV22, IGEV23, IGEV42;
IGRE02, IGRE03, IGRE23, IGRE11, IGRE10, IGRE07, IGRE12, IGRE21, IGRE24; TKEV01, TKEV02, TKEV07, TKEV08,
TKEV09, TKEV16, TKEV17; TKPO02, TKPO06, TKPO07, TKPO08, TKPO10, TKPO13, TKPO15, TKPO16, TKPO20, TKPO21,
TKPO23; YTEV01, YTEV02, YTEV04, YTEV05, YTEV06; FBEV03, FBEV16, FBEV17, FBEV21, FBEV22, FBEV47, FBEV48.
18 September to 17 December 2026.
