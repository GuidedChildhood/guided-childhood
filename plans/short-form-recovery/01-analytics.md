# SHORT FORM RECOVERY: 01 Analytics lens

17 December 2026. Read only. Sources: Metricool analytics (brand 8056608, Europe/London; getBrandSettings, getAnalyticsAvailableMetrics, getAnalyticsDataByMetrics), PostHog read queries (sessions table), and the repo (`content/analytics/visual-performance-2026-12-14.md`, `content/ads/results-log.md`, `content/gdc-post-register.md`, `plans/linkedin-recovery/10-root-cause.md`). Nothing in Metricool was scheduled, edited or moved. No money spent. No video footage or transcript was retrieved: every content description below is **caption only** or **page metadata** (Metricool type, duration, time). Working tables are in this file; the scratch scripts were throwaway.

## Five line summary

1. There is no 90, 180 or 365 day story to tell: Metricool was connected on 12 November 2026 and per post data starts 2 to 5 November on every network, so every window collapses to about 45 days. Before 2 November the Instagram account was close to dormant (account views mostly under 100 a day).
2. The ChatGPT baseline missed the strongest format: 36 Instagram Reels (median 142 views) did roughly twice the 25 feed posts (median 79), and Reels did record saves (6), shares (22) and comments (9). "Zero saves" is true only of feed posts.
3. The top quartile on Instagram is two things only: a topical, evidence led Reel posted at 19:30 with a "send this to" line (1,276; 1,237; 326; 318), and Justin to camera in the relaunch week (703; 364; 285; 255). Those Reels also hold attention: median 3 second view rate 41 percent and 7.1 seconds watched, against 29 percent and 3.9 seconds for the rest.
4. TikTok ran in two regimes: 5 to 15 November every post landed between 646 and 828 views whatever its format; from 16 November the median fell to 272 (exactly the 42 posts in the baseline). Single card photos are the weakest TikTok format (median 126); lesson clips (median 318) and evidence photo posts (median 420) lead.
5. Most of what we want to know is not recorded: TikTok returns no reach, completion, watch time, traffic source or saves (consistent with a personal, not Business, account), and PostHog can attribute zero sessions to TikTok in 90 days. Fixing measurement is test number one.

## How to read the evidence tags

- **strong**: ten or more posts, or the platform's own field definitions.
- **moderate**: measured, but confounded (time, topic and format move together) or five to nine posts.
- **weak**: under five posts, or an inference about cause.
- **folklore**: widely repeated creator belief, not shown in our data or in official guidance.

Posts from 14 to 16 December are one to three days old and are listed but not used to rank.

---

## 1. What exists, and what is empty

### Data horizon (strong)

| Network | First per post row in Metricool | Rows in 365 days | Note |
|---|---|---|---|
| Instagram Reels | 2 Nov 2026 | 36 | IGRE connector |
| Instagram feed | 9 Nov 2026 | 25 | 23 carousels, 2 single images |
| Instagram stories | 14 Nov 2026 | 3 | all three on one afternoon |
| TikTok | 5 Nov 2026 | 62 | 22 videos with a duration, 40 photo posts (duration 0) |
| Facebook Reels | 2 Nov 2026 | 42 | 4 of them recorded 0 views and no caption |
| Facebook feed | 2 Nov 2026 | 20 | |
| YouTube | 4 Nov 2026 (plus two 2017 cake videos) | 26 | |

Brand settings: joined 12 November 2026, first connection the same day. Account level Instagram views do go back to December 2025, which is how we know the account was quiet before the relaunch: daily views were mostly single or double figures, with isolated days of 280 to 450 (18 Dec 2025, 6 and 12 Jan, 24 Sep). Per post data for the Inspired by Alma years is not in Metricool. So the requested 30 / 90 / 180 / 365 day comparison reduces to: **30 days (16 Nov to 16 Dec) against the 10 to 14 days before it (2 to 15 Nov)**.

### Metric availability by network (strong, from the field definitions and the returned rows)

| Metric | Instagram | TikTok | Facebook | YouTube |
|---|---|---|---|---|
| Views per post | yes | yes | yes (Reels), impressions (feed) | yes |
| Reach per post | yes | **null on all 62** | **0 on all Reels** (feed reach present) | not offered |
| Saves | Reels yes; feed returns 0 on all 25 | **null on all 62** | not offered | not offered |
| Shares | Reels yes; feed **null** | 0 on all 62 | feed yes (all 0); Reels not offered | yes (all 0) |
| Comments | yes | 0 on all 62 | yes | yes |
| Follows from a post | feed only (0 on all 25); not offered for Reels | not offered | not offered | account level only |
| Average watch time | Reels yes (2.2 to 13.7 s) | **null** | Reels yes (1 to 6 s) | yes |
| Total watch time | **null** | **null** | Reels yes | yes (minutes) |
| Retention / completion | IG retention **null**; 3 second view rate and skip rate **present** | full video watched rate **null** | not offered | average view duration only |
| Traffic source | not offered | For You / Follow / Search / Profile fields exist, **all null** | not offered | channel level yes |
| Profile visits | deprecated field ("do not use") | profile views: 0 or null | page views (0 to 10 a day) | not offered |
| Non follower reach | **not offered by Metricool** | not offered | organic vs paid only | not offered |
| Account followers | yes | yes (39 to 41) | yes | yes (126) |

Why things are empty:

- **TikTok**: Metricool's own tool description says saves are reported only for TikTok Business accounts, and only for videos from 19 November 2026. All 62 rows return null for saves, reach, completion, watch time and every traffic source field, including the 26 posts made after 19 November. The likeliest explanation is that @guidedchildhood is connected as a personal (or creator) account rather than a Business account. **moderate** (inference from the pattern plus Metricool's stated rule; we cannot see the account type directly).
- **Instagram retention and total watch time**: present as fields, null on every Reel. Metricool returns the 3 second view rate and skip rate instead. **strong** that they are empty; cause unknown.
- **Instagram non follower reach and profile visits**: Metricool deprecated profile views and does not expose the follower / non follower split. These live only in the Instagram app's own insights. **strong**.
- **Facebook Reel reach**: returned as 0 for every Reel while views are non zero, so it is a reporting gap, not a real zero. **strong**.
- **Shares on TikTok**: 0 on all 62, and comments 0 on all 62, while likes total 62. With no saves or reach either, we cannot tell a true zero from an unreported field for shares; comments at 0 across 62 posts is plausible for a 41 follower account. **weak** either way.

---

## 2. Baseline check (the ChatGPT read, 16 Nov to 15 Dec)

| Baseline claim | What Metricool returns | Verdict |
|---|---|---|
| Instagram 17 posts, 15 carousels, 2 images | 17 feed posts in that window (25 since 9 Nov). Plus **26 Reels in the same window** (36 since 2 Nov) and 0 stories | Incomplete: it read feed only |
| Zero recorded saves and new follows | Feed: 0 saves, 0 follows, shares null. Reels: 6 saves, 22 shares, 9 comments, 55 likes since 2 Nov | True for feed, false for the account |
| Father story 331, ending screen time 141, Paris 116, ban 79, tablet 45 | Matches exactly (feed views field) | Correct |
| TikTok 42 posts | Exactly 42 rows between 16 Nov and 15 Dec | Correct |
| Snapchat exclusion 803 views | Correct number, but Metricool types it **PHOTO**, duration 0: a photo post, not a video | Correct number, wrong format |
| Screen and mirror 749 (12 s), turn it over 657 (16 s), kind words 614 (15 s), internet remembers 599 (15 s), founder bedtime 597 (36 s), AI chatbot 285 (34 s), smart glasses 34 (54 s) | All match | Correct |
| Watch time, completion, traffic source unavailable; shares zero | Confirmed null / 0 | Correct, and the cause is likely the account type (section 1) |

---

## 3. Instagram

### 3.1 Account (strong)

- Followers 5,636 on 12 Nov, 5,605 on 16 Dec: **net minus 31** in five weeks of the heaviest posting the account has done this year.
- Account views: 3,455 in 2 to 15 Nov (15 days), 8,209 in 16 Nov to 16 Dec (31 days). Daily median about 179 in the last 30 days. Two days carry a large share: 23 Nov (1,138, the GTA VI Reel) and 11 Dec (1,510, the Snapchat Reel).
- Accounts engaged: 0 to 3 a day on most days.
- The follower base was built over ten years as a cake topper and party account (the 2 Nov Reel caption says so). Reels from the relaunch week drew the most comments and shares of anything, which fits a loyal but off topic audience reacting to the change, not to the topic. **weak** as a cause.

### 3.2 Formats, ranked by median views

| Format (Metricool type plus caption) | n | Median views | Q1 to Q3 | Best |
|---|---|---|---|---|
| Reel, evidence led topical, 19:30, "send this to" line | 5 | **326** | 318 to 1,237 | 1,276 (Snapchat at 10, 11 Dec) |
| Reel, Justin to camera, relaunch series (2 to 8 Nov) | 5 | **285** | 255 to 364 | 703 (2 Nov) |
| Reel, DiGi problem demo, 12:30 ("He's 8 ...") | 7 | 137 | 127 to 138 | 172 |
| Reel, carousel as motion (ENDS, PAUSE, HOME, box) | 4 | 112 | 92 to 136 | 155 |
| Reel, in app lesson clip, 17:10 | 11 | 107 | 76 to 157 | 566 (turn it over, 11 Dec) |
| Feed carousel | 23 | 74 | 59 to 95 | 163 (Porsche, part one) |
| Feed single image | 2 | 205 | | 331 (father story) |
| Story | 3 | 52 reach | 47 to 73 | 73 |

All Reels: n 36, median 142, Q1 96, Q3 247. Last 30 days: n 26, median 139. Relaunch fortnight: n 10, median 193. **strong** that Reels beat feed carousels (36 against 25 posts, no overlap in medians). **moderate** for the ranking between Reel types (five to eleven posts each, and see the confounds below).

### 3.3 What the top quartile shares (nine Reels at 247 views or more)

| Reel | Views | 3 s view rate | Avg watch | Saves / shares |
|---|---|---|---|---|
| 11 Dec 19:30, Snapchat at 10, Ofcom 32% | 1,276 | 68.7% | 8.8 s | 3 / 0 |
| 23 Nov 12:35, GTA VI is 18 rated (crinkled paper per the 14 Dec review) | 1,237 | 53.3% | 8.5 s | 1 / 0, 2 reposts |
| 2 Nov 14:02, Justin: "used to seeing Natalia here" | 703 | 33.1% | 11.2 s | 1 / 13 |
| 11 Dec 17:12, lesson clip, turn it over and tell | 566 | 53.2% | 6.6 s | 0 / 9 |
| 4 Nov 19:11, Justin: YouTube was our babysitter | 364 | 41.2% | 8.0 s | 0 / 0 |
| 29 Nov 19:31, Robux in a stocking, Ofcom 55% | 326 | 33.3% | 4.9 s | 0 / 0 |
| 1 Dec 19:31, everyone in my class has a phone, 56% and 83% | 318 | 61.6% | 6.5 s | 0 / 0 |
| 6 Nov 19:01, Justin: Haidt scared me | 285 | 32.2% | 7.1 s | 0 / 0 |
| 7 Nov 16:58, not a ban but a plan, real app | 255 | 26.8% | 7.0 s | 0 / 0 |

Shared traits (caption and metadata only):

- **Topic**: a named, current thing parents are deciding about this month (Snapchat age, GTA VI launch, Robux at Christmas, first phone at Christmas) or Justin's own story. No top quartile Reel is a general how to. **moderate**.
- **A number from a named UK source in the caption** (Ofcom 32%, 55%, 56% and 83%) on three of the four evidence Reels. **moderate**.
- **A take, not a digest**: GTA VI argues against the violence headline; Snapchat names the real problem as the plans, not the app. This mirrors LinkedIn report 10, cause 1. **moderate**.
- **Founder presence**: four of nine are Justin to camera. None of the founder Reels after 8 November reached the top quartile, but none was to camera (9 Dec founder bedtime with DiGi: 97). **moderate**.
- **Time**: six of nine went out between 19:00 and 19:31. But every evidence Reel was booked at 19:30, so time and format cannot be separated. **weak**.
- **Attention**: top quartile median 3 second view rate 41.2% against 28.6%; average watch 7.1 s against 3.9 s. Across all 36 Reels the correlation between 3 second view rate and log views is 0.61. This is the clearest measured lever we have: the Reels that kept people past the first three seconds got pushed further. **strong** as an association (36 posts), **moderate** as a cause (Instagram does say early holds matter, but topic also drives both).
- **Length**: not available for Reels in Metricool (video duration is a paid only field). Unknown.

What sits at the bottom: the DiGi problem demos (seven Reels, all 25 to 172, skip rates 69 to 87 percent) and most lesson clips (skip rates up to 86 percent). The "This is a lesson from inside our app" opening is on ten of the eleven lesson Reels. **moderate**.

### 3.4 Feed and stories

- Feed carousels: median 74 views, 0 saves on all 23, 0 follows. The two best feed posts are Justin's own story (father, 331; Porsche, 163) and the "hold the line" carousel with Dr Becky Kennedy (141). **strong** that the carousel feed is not working on this account; **weak** on why.
- Stories: three in the year, all on 14 November, reach 47 to 73, 41 to 46 taps forward each. Stories are essentially unused, so there is no read on them. **strong** (as a fact about usage).

---

## 4. TikTok

### 4.1 Two regimes (strong as measurement, weak as explanation)

| Window | Posts | Median views | Q1 to Q3 | Range |
|---|---|---|---|---|
| 5 to 15 Nov | 19 | **684** | 676 to 704 | 646 to 828 |
| 16 to 30 Nov | 27 | **262** | 136 to 274 | 34 to 354 |
| 1 to 16 Dec | 16 | **365** | 279 to 603 | 222 to 803 |
| Baseline window 16 Nov to 15 Dec | 42 | 272 | 221 to 332 | 34 to 803 |

In the first ten days single card photos, carousels and motion videos all landed within 646 to 828. A floor that flat, regardless of format, looks like distribution to a fixed test pool rather than viewers choosing. The usual creator explanation ("new accounts get a boost, then it ends") is **folklore**; TikTok has not documented it. The step down is dated 16 November, the same day LinkedIn's big posts stopped (report 10), which is very likely coincidence: different platform, different mechanism.

Posting volume: three a day on 18 to 19 and 23 to 26 November (the lowest median period), one a day from 1 December (median back up to 365). Volume, format mix (single cards stopped) and topic all changed together, so this is **weak**.

### 4.2 Formats since 16 November

| Format (Metricool type plus caption) | n | Median views | Q1 to Q3 |
|---|---|---|---|
| Evidence photo post, 19:30 (Snapchat, AI toys, phone, Robux) | 4 | **420** | 331 to 571 |
| In app lesson clip, 11 to 17 s, 17:10 | 12 | **319** | 263 to 603 |
| Founder bedtime with DiGi, 36 s | 1 | 597 | |
| Carousel motion video, 23 to 40 s, 19:30 | 7 | 274 | 267 to 282 |
| Photo carousel, 12:00 | 7 | 268 | 265 to 272 |
| Single card photo, 17:00 | 11 | **126** | 118 to 171 |
| Smart glasses pupil vote, 54 s | 1 | 34 | |

- Single card photos are the clear loser after 16 November. **moderate** (11 posts, but all in the low volume fortnight).
- Short lesson clips are the most repeatable winner: four of twelve between 599 and 749. **moderate**.
- The Snapchat 803 is a photo post. On TikTok the photo format with a topical claim did as well as any video. **weak** (four posts).
- Captions from 23 to 28 November open with "Search Guided Childhood stage check Swipe through", that is, the caption's first words are an instruction, not the hook. These posts sit in the 262 to 294 band. **weak**.
- Followers 39 to 41 in the last month; profile views 0. TikTok is not building an audience yet. **strong** (as fact).

---

## 5. Facebook

### 5.1 Reels (42 rows, 38 with content)

| Format (caption plus time) | n | Median views | Range |
|---|---|---|---|
| Justin to camera, relaunch series | 5 | **223** | 133 to 406 |
| Carousel as motion, 20:00, link to /starter-pack | 14 | **181** | 55 to 240 |
| Founder bedtime with DiGi; ban film; DiGi demo | 3 | 198 to 220 | |
| DiGi problem demo, 12:30 | 5 | 41 | 37 to 146 |
| Research text Reel, 11:00 (Scottish review, Ofcom, UCL) | 3 | 10 | 5 to 17 |
| Evidence Reel, 19:30, caption says "link in bio" | 5 | **6** | 4 to 14 |
| Empty rows (0 views, no caption; 9, 11 and 13 Nov) | 4 | 0 | |

Last 30 days: n 28, median 123. Average time watched 1 to 6 seconds.

- The same evidence pieces that lead Instagram (Snapchat 1,276; phone 318; Robux 326) did 4 to 14 on Facebook. Their captions keep Instagram's "link in bio", which suggests they arrived by cross posting rather than native upload, though Metricool cannot show the route. The carousel motion Reels, written for Facebook with their own caption and link, are the most consistent Facebook format. **moderate** for the pattern, **weak** for the cross posting cause.
- Founder to camera leads Facebook too. **moderate** (five posts, all in the relaunch week).

### 5.2 Feed and account

- Feed posts: 20, impressions 5 to 61, reactions 0 on all 20, 2 comments and 1 link click in all, in five weeks. **strong** that the feed is not reaching anyone.
- Page Media View jumped to 5,257 / 15,898 / 12,250 / 3,835 on 12 to 16 November. That is the paid test round 1 (12 to 19 November, £34.39, `content/ads/results-log.md`), not organic reach. Any Facebook total that includes those days is inflated. **strong**.
- Followers 1,360 (20 Oct) to 1,357 (16 Dec).

---

## 6. YouTube Shorts

- 24 videos since 4 November: median **3.5 views**, 411 views in all. Best: "how to end the screen at FIVE O'CLOCK" (12 Nov) 191; the next best 46. The DiGi lesson Shorts of 10 to 14 December did 1 to 3 views each. **strong** (as fact).
- Traffic sources (channel, whole year): Shorts feed 119, YouTube search 37, channel page 12, other 6. So the Shorts feed is where the little reach there is comes from. **strong**.
- Subscribers 126; one gained in the period. Shares 0 on every video.
- The channel also holds two 2017 cake banner videos, a remnant of the old identity.

---

## 7. Does any of it reach the site? (PostHog, read only)

Sessions in the last 90 days by entry referrer or UTM: Facebook 47 + 1 tagged, Instagram 5 + 7 tagged, YouTube 2, **TikTok 0**. Of 1,910 /starter-pack landings in 60 days, 1,673 are "direct" (which includes the bot traffic flagged in report 10), 4 came from Instagram's link (`utm_source=ig`), 3 from YouTube tagged links, 28 from Facebook referrers (most during the paid test). **strong** as counts.

TikTok links in captions are not clickable, TikTok's in app browser usually strips the referrer, and the bio link is the only route. So TikTok's contribution to the stage check is currently **unmeasurable**, not proven zero. The `ban-tt` code had no opens by 14 December (`content/ads/results-log.md`).

---

## 8. Cross platform reading

| Piece | Instagram | TikTok | Facebook |
|---|---|---|---|
| Snapchat at 10 (evidence, 19:30) | 1,276 | 803 (photo) | 13 |
| Everyone in my class has a phone | 318 | 345 (photo) | 4 |
| Robux in a stocking | 326 | 288 (photo) | 4 |
| Turn it over and tell (lesson) | 566 | 292 / 657 (two cuts) | not posted |
| Screen and mirror (lesson) | 145 | 749 | not posted |
| Founder bedtime with DiGi | 97 | 597 | 220 |
| Relaunch founder to camera (2 Nov) | 703 | not in data | 406 |

Topical evidence travels on Instagram and TikTok and dies on Facebook as posted. Lesson clips are erratic on every platform (the same clip can do 145 or 749), which suggests the clip's opening, not the format, decides it. **moderate**.

---

## 9. What Guided Childhood should test (30 days, free, no spend)

Ordered by what unblocks the most learning.

1. **Fix the measurement before reading another week.** Justin switches @guidedchildhood to a free TikTok Business account in the app and reconnects it in Metricool; Claude then rereads saves, reach, completion and For You share for every post after the switch. Until then, Justin reads TikTok Studio in the app for the five lesson clips over 599 and the five lowest single cards (completion and traffic source only). Also give each platform's bio link its own tagged code so PostHog can see Instagram, TikTok and YouTube separately. Success: at least completion and traffic source recorded for ten TikToks.
2. **Lead Instagram and TikTok with the topical evidence Reel, three a week.** One current thing parents are deciding this month, one UK number from a named source, one clear take, one "send this to" line. Keep 19:30 for half of them and move half to 12:30 so time and format finally separate. Success measure: median 3 second view rate over 50 percent and median views over 300 on Instagram.
3. **Bring Justin back to camera, one a week, on Instagram and Facebook.** The relaunch week founder Reels are the only Facebook format over 200 and four of nine Instagram top quartile slots. One true scene from `content/brand-story/founder-context.md`, never repeated. Measure against the 285 Instagram and 223 Facebook medians.
4. **Rewrite the first three seconds of the lesson clips, not the clips.** Replace the "This is a lesson from inside our app" opening with the child's moment as the first words on screen. Test two openings on the same clip a week apart. Success: skip rate under 45 percent (current lesson median about 60).
5. **Stop the weakest slots.** Single card photos on TikTok (median 126), DiGi problem demos on Instagram and Facebook (137 and 41), research text Reels on Facebook (10), and cross posted evidence Reels on Facebook (6). Upload the Facebook version natively with its own caption, as the carousel motion Reels already are (median 181).
6. **Keep at most one feed carousel a week on Instagram**, and make it Justin's own story or a saveable script, since the carousel feed gives 0 saves and 0 follows across 23 posts. Retire it if it stays under 100 views for four weeks.
7. **Hold YouTube to copies of what wins elsewhere.** No original Shorts work until a copied Short passes 100 views; the Shorts feed is the only source that moves.
8. **Log every short at seven days old** (views, 3 second view rate, average watch, saves, shares) beside the format and opening, in `content/analytics/`, so the next read ranks by median of matured posts and not by the newest.

Suggested on screen openings for test 4, in the house voice and with no dashes, for Justin's review:

- "Your five year old just saw something on a screen that upset them."
- "Turn it over. Go and tell. Here is the plan."
- "Your child thinks the screen is the whole person."

## What I could not access

- Any per post data before 2 November 2026 on any network (Metricool connected 12 November; the Inspired by Alma history is not there). The 90, 180 and 365 day windows therefore cannot be analysed separately.
- TikTok reach, completion, watch time, traffic source, saves and shares (null on all 62 posts, likely because the account is not a Business account).
- Instagram non follower reach, profile visits (deprecated in Metricool), Reel retention, total watch time, Reel duration, follows per Reel, and feed shares.
- Facebook Reel reach (returned as 0) and Reel shares.
- YouTube traffic source per video (only channel level).
- The account type of the TikTok profile, Instagram's in app insights, and TikTok Studio: these need Justin's phone.
- The footage itself: no video or transcript was retrieved. Every description of a post's content is from its caption or Metricool metadata, and visual style (for example "crinkled paper") is taken from the 14 December review, not observed.
- Which posts were cross posted to Facebook from Instagram rather than uploaded natively.
- Reliable PostHog attribution for TikTok and for bio link taps, which arrive as direct traffic mixed with bot sessions.
