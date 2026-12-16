# LinkedIn recovery 01: performance analysis

Performance analyst, independent strand. Written 16 December 2026 from the
numbers only. Every finding is labelled **measured** (read straight off the
data), **likely** (the data points one way and nothing found contradicts it) or
**guess** (consistent with the data, not shown by it). A pattern that lines up
with a date is a coincidence in time until something better tests it.

## Sources used

| Source | What it gives | Limits |
|---|---|---|
| Metricool, brand "Justin Phillips" (id 8056608), read only, pulled 16 Dec 2026 | **103 posts, 19 Aug to 15 Dec 2026**: date and time to the second, type, impressions, unique impressions, reactions, comments, reposts, video views, full text, URL. Daily account impressions (LIEV22) for every day 20 Aug to 15 Dec. Followers from 12 Nov only. | Back fill stops at 19 Aug (a query from June 2025 returned nothing earlier). Clicks and saves come back empty for every post. Figures are lifetime totals as of 16 Dec, so the newest posts are understated. |
| `content/analytics/linkedin-365-days-2026-10-20.md` | Year totals (275,018 impressions, 70 percent out of network, 13 link visits, 165 profile button clicks) and the top 31 posts with age at reading | Top posts only, so no medians; ages are LinkedIn's rounded "4mo" style; no dates. |
| `linkedin-7-days-2026-11-07.md`, `linkedin-7-days-2026-11-11.md`, `linkedin-post-register.json`, `linkedin-report-2026-11-11.md` | Early November readings at known ages (for example the Manchester post at 4,545 after 74 hours) | Window counts for older posts; 16 posts. |
| `linkedin-learning-log.md`, `metricool-linkedin-2026-12-02.md`, `visual-performance-*.md`, `what-is-working.json` | Metricool 90 day baseline (45,764 impressions, 76 posts, 10,734 followers, minus 54.4 percent first to last 30 days); visual notes | Secondary summaries. |
| `content/gdc-post-register.md`, `plans/decisions.md` and `plans/decisions-archive/2026-08` to `2026-12` (grepped, never loaded whole), `content/linkedin/reach-diagnosis-2026-12-02.md` | Dates the process changed | The register records drafts, not what went live; several rows say RETIRED for posts that are live. |

**Cross check (measured).** Metricool's lifetime figures match LinkedIn's own
year screen to within 0.1 percent wherever the same post appears in both:
Australia 15,190 against 15,186; "0.4 percent" 5,263 against 5,258; "misuse"
3,879 against 3,871; AI toys 6,042 against 6,036; AI toy rudeness 3,178 against
3,173; Haidt's trick 1,170 against 1,167. So the Metricool series can be trusted
as LinkedIn's own numbers.

## The short answer

1. **The typical post has not fallen. The breakouts have stopped.** (measured)
   The median post did about 250 impressions in every month since August. What
   went is the tail: 13 of 78 posts between 19 Aug and 15 Nov passed 1,000
   impressions; **none of the 25 since 16 Nov has**, and none of the 17 that are
   now at least eight days old. Average reach per post fell because the posts that
   used to carry the account (15,190, 6,042, 5,607, 5,263, 3,879, 3,178) stopped
   happening, not because every post got weaker.
2. **There are two steps down, not one.** (measured for the second, likely for
   the first) The first is from the spring and summer level (the 75,842 post in
   June and a run of 1,000 to 15,000 posts from May to August) to an autumn level
   where a 1,000 plus post came about once a week. It shows in the data from the
   week of 31 August. The second is from 16 November, when the 1,000 plus posts
   stopped altogether. In the first two weeks of December the median also fell,
   to 108, though some of those posts are still young.
3. **The second step lines up with several changes landing in the same week**
   (measured as dates, causation not shown): the first post published through
   Metricool (18 Nov, 08:00:00), the new research radar to ChatGPT pack format
   with a fixed tail ("The source is in the comments", "If ..., repost this",
   a product paragraph about "the stage check we built ... three questions about
   one child"). Posting frequency did **not** change, and the shift towards
   video and documents had already happened in late October, while breakouts
   were still coming (measured).

## 1. When did the decline begin?

### Weekly view, account level (Metricool daily impressions, all content)

| Week from | Posts | Account impressions that week | Best post that week |
|---|---|---|---|
| 17 Aug (4 days) | 4 | 5,012 | 15,190 |
| 24 Aug | 6 | **21,817** | 3,879 |
| 31 Aug | 5 | 3,596 | 342 |
| 7 Sep | 7 | 2,742 | 1,022 |
| 14 Sep | 6 | 8,694 | 6,042 |
| 21 Sep | 8 | 4,977 | 3,178 |
| 28 Sep | 7 | 2,544 | 953 |
| 5 Oct | 6 | 3,820 | 1,375 |
| 12 Oct | 7 | 2,710 | 753 |
| 19 Oct | 4 | 2,027 | 338 |
| 26 Oct | 5 | 1,838 | 1,445 |
| 2 Nov | 7 | 6,025 | 5,607 |
| 9 Nov | 6 | 5,368 | 1,888 |
| 16 Nov | 6 | 2,915 | 504 |
| 23 Nov | 3 | **1,400** | 468 |
| 30 Nov | 5 | 1,518 | 519 |
| 7 Dec | 9 | 2,150 | 827 |
| 14 Dec (2 days) | 2 | 598 | 286 |

The year averaged about 5,300 impressions a week (275,018 over 52). The last four
full weeks averaged about 2,000. The quiet weeks of September and October (no
breakout) ran 2,000 to 3,800, so even against the autumn's own floor the four
weeks from 23 November are at or below the lowest seen (measured).

### Per post, by period (Metricool, lifetime impressions as of 16 Dec)

| Period | Posts | Median | Mean | Posts at 1,000+ | 75th percentile | Reactions per post | Comments per post |
|---|---|---|---|---|---|---|---|
| A: 19 Aug to 15 Sep | 24 | 272 | 1,542 | 6 | 1,022 | 14.5 | 7.0 |
| B: 16 Sep to 15 Oct | 29 | 242 | 439 | 2 | 403 | 5.4 | 2.7 |
| C: 16 Oct to 15 Nov | 25 | 245 | 662 | 5 | 741 | 4.6 | 4.0 |
| D: 16 Nov to 15 Dec | 25 | 205 | 244 | **0** | 317 | **1.8** | 1.4 |
| D, only posts 8+ days old (16 Nov to 8 Dec) | 17 | **259** | 276 | **0** | | | |
| 1 to 15 Dec only | 15 | 108 | 224 | 0 | | 1.6 | 1.5 |

D matches ChatGPT's read of Metricool exactly: 25 posts, 6,091 impressions,
mean 244, median 205 (measured).

### The break points and how sure the dates are

| Break | Date | Evidence | Confidence |
|---|---|---|---|
| Spring and summer to autumn | Somewhere between late June and early September; visible in our data from the week of 31 Aug | Year screen: 15 posts aged 4 to 5 months (May and June) total about 127,500, including 75,842, 9,974, 6,992, 6,940. Our first full Metricool week of September did 3,596 with no post over 342. | **Medium.** The exact date cannot be fixed because Metricool holds nothing before 19 Aug and the year screen lists only the top 31 posts with rounded ages. Late August itself was still strong (four posts over 1,000 in eight days). |
| Breakouts stop | **16 November 2026** (last 1,000 plus post: Bradford trial, Sun 15 Nov, 1,888) | 0 of 25 posts at 1,000+ since. At the 19 Aug to 15 Nov rate (13 in 78, one in six) the chance of 17 aged posts all missing is about 4.5 percent, and of 25 about 1 percent. At the quieter September to October rate (2 in 29) a run like this happens about one time in six. | **Medium to high** that something changed in mid November against the August to November norm; **low** that it differs from the weakest autumn month. The longest earlier gap between 1,000 plus posts was 22 days (9 to 31 Oct); this one is 31 days and running. |
| Median falls | 1 to 15 December | Median 108 across 15 posts | **Low.** Eight of the 15 are under eight days old, four are the new midday slots, two are newsletter shares. Re read on 23 December before believing it. |

## 2. Impressions per post and per follower; engagement

| Measure | Summer or autumn | Last 30 days | Label |
|---|---|---|---|
| Followers | not held before 12 Nov | 10,151 (12 Nov) to 10,817 (15 Dec), about 20 a day in December | measured; note a single day of +534 on 8 Dec after a gap in readings from 15 Nov, which may be a catch up rather than real growth |
| Median impressions per post per follower | about 2.5 percent (A to C, assuming about 10,000 followers) | 2.4 percent for posts 8+ days old; 1.0 percent for 1 to 15 Dec | likely; follower count in August is not held |
| Account impressions per follower per week | about 0.5 (year average) | about 0.19 | measured on the current follower count |
| Unique impressions as a share of impressions | 0.69 to 0.74 in every period | 0.69 | measured; the same people are not simply seeing posts twice |
| Reactions per 1,000 impressions | A 9.4, B 12.3, C 6.9 | D 7.4 | measured; the rate per viewer did not collapse in D, the number of viewers did |
| Posts with 0 to 2 reactions | A 7 of 24, B 10 of 29, C 12 of 25 | **D 18 of 25** | measured |
| Comments | A 7.0 per post | D 1.4 per post; **15 of 25 D posts have exactly one comment** and 15 of 25 tell readers the source is in the comments | measured; that most single comments are Justin's own source comment is **likely** (not checked: Metricool does not say who commented) |
| Reposts | 11 posts in A to C had one or two | none in D | measured |
| Link clicks | 13 link visits in the whole year to 20 Oct; 165 profile button clicks | Metricool returns no clicks for any post | measured; per post clicks are a data gap |

**What this says (likely):** people who are shown a post now react at roughly
the autumn rate, but far fewer people are shown it, and the early reactions that
would trigger wider, out of network distribution (70 percent of the year's reach)
are now in single figures. The engagement that is left is close to zero beyond
the author's own comment.

## 3. Historical high performers against recent posts

The 13 posts over 1,000 impressions in the Metricool window, against the 25 posts
of period D.

| Feature | 13 breakouts (19 Aug to 15 Nov) | 25 posts, 16 Nov to 15 Dec | What the whole 103 say | Label |
|---|---|---|---|---|
| Length | 98 to 481 words; 11 of 13 over 300 | median 324 words; recent short ones 73 to 279 | Median impressions by band: under 150 words 502 (n 10, mostly newsletter or article shares), 150 to 250 266, 250 to 350 168, 350 to 450 304. No clean length effect. Two short text posts are among the breakouts (Manchester 116 words, 5,607; Bradford 98 words, 1,888). | measured: long posts broke out often in August to November, so length alone does not explain the stop; that short text posts can lead is measured on two posts |
| Format | 11 single image, 2 short text or article share | 9 text, 6 video, 5 document, 5 image | **Video, document and multi image posts: 24 across the window, median 148, best 468, none over 500.** Their share of posts: A 2 of 24, B 0 of 29, **C 11 of 25, D 11 of 25**. Single image posts: median 255, carried 11 of the 13 big posts. | measured. The mix moved in late October (first video 21 Oct), a month **before** the break, and C still produced five breakouts, so the format shift does not date the mid November stop |
| Opening | Mostly a named study or regulator plus a finding in one sentence, or a contrarian line about the evidence (Orben 0.4 percent, Australia eight in ten, Meta whisper, Manchester 25,629, Bradford trial). Some were questions (AI toy rudeness) or confessions (Haidt's trick). | Almost all open on a named study or body and its figure, the same shape the files recommend | A number in line one: median 214 with, 258 without (n 33 and 70). The Follow the Money run (5 to 11 Sep), six posts opening on a bare figure, did 64 to 202 bar one (1,022). | measured: the recommended opening is in use and is not sufficient on its own |
| Topic | Evidence against the Haidt story, the ban and age checks, children and AI | The same three lanes (ban, AI chatbots, evidence quality) plus more school and Ofsted posts | No topic in D is new to the account | measured overlap; topic drift is not visible in the numbers, though school posts (Ofsted 66, Ofsted region 413, DfE phones 181) sit low (guess, n too small) |
| Body links | none | none | Only five posts carried a URL in the body (13 to 17 Oct, newsletter link), median 273 | measured, too few to judge |
| "Source in the comments" | 0 of 13 | 15 of 25 | 20 posts carry it: median 242 (same as the rest) but best 504, mean 248 against 812 | measured association with the missing tail; fully confounded with period D, so cause not shown |
| Repost ask | 4 of 13 (20, 22 Aug; 24 Aug; 11 Sep) | 13 of 25 | 44 posts: median 262 against 206 without | measured: a repost ask did not stop August posts breaking out |
| Follow ask | 4 of 13 | 0 of 25 | 27 posts, median 295 | measured; confounded with August |
| Product named in the post | 5 of 13 | 16 of 25 | 65 posts: median 238 against 266 without, mean 496 against 1,057 | measured association, weak |
| Ends on a question | most of those from late August on | 22 of 25 | median 238 with, 242 without | measured, no difference |
| Time of day | 06:45 to 08:45, published by hand | 08:00:00 sharp through Metricool, then 12:30 from December | Posts at 09:00 to 13:00: n 10, median 132; at 05:00 to 08:00: median 278 to 290 | measured association; half the late posts are December midday slots or Sunday newsletter shares, several still young, so any time of day effect is a guess |
| Publication route | all manual or native (odd seconds in the timestamp) | 20 of 21 non newsletter posts via Metricool (exact :00 seconds), from 18 Nov | Metricool posts median 193, mean 252, best 827 | measured that the switch and the stop coincide; **cannot be separated from period D**, so any scheduler effect is a guess |
| Frequency | about 6 posts a week | about 6 posts a week (6, 3, 5, 9, 2 by week) | posts a week: A 6.0, B 6.8, C 5.6, D 5.8; median gap between posts 24 hours in every period | measured: frequency did **not** change in mid November, so it cannot explain a mid November break. The 17 Nov cap of three a week was not kept (nine posts in the week of 7 Dec). |
| Newsletter shares | 13 Sep 811, 27 Sep 602, 18 Oct 741 | 22 Nov 273, 7 Dec 96, 13 Dec 104 | six short share posts | measured fall of about seven tenths on six posts |

### Repeats of the same text (a small natural test, measured)

| Text | First run | Second run |
|---|---|---|
| "Australia banned social media for under 16s..." | 22 Aug, 15,190 | 4 Sep, 203 |
| "When my eldest started asking for a phone..." | 10 Oct, 202 | 16 Oct, 450 |
| "Five years ago, I thought the answer was probably less technology." | 12 Oct, 104 | 15 Oct, 145 |
| "One of my daughter's friends moved to Wales." | 14 Oct, 231 | 21 Oct, 126 |

The same words can do 15,190 or 203. So the copy is not the whole story: timing,
first hour engagement and the feed's state matter at least as much (likely).

## 4. Process changes against the dates

| Date | Change (source) | What the numbers did around it |
|---|---|---|
| June 2026 | Beta = 0.061 post, 75,842 (year screen) | Account steps up; spring and summer posts at 1,000 to 10,000 |
| 19 Aug to 11 Sep | Claude built series packs: Louder Than The Evidence, Follow the Money (decisions 27 Aug, PRs 913 and 915); every post ends "repost" and "follow" | Four breakouts in the first eight days, then week of 31 Aug 3,596; Follow the Money (number openings) mostly 64 to 202 |
| about 12 Sep | ChatGPT GDC numbered drafts begin (GDC-001 and 002 match the 12 and 14 Sep posts; decisions 14 Oct: "the last three ChatGPT posts"); product paragraph ("while building Guided Childhood", "Digital Passport") in 25 of 29 posts in B | Breakouts drop to two in 29 posts (14 and 23 Sep, both children and AI) **likely the start of the first decline in the data** |
| 13 to 17 Oct | Newsletter link in the body of five posts | median 273, nothing over 753 |
| 26 Oct onwards | Posts move from 06:00 to 07:45 to 08:00 to 08:15 | No change in median |
| 31 Oct to 15 Nov | Posts Justin chose or wrote (GDC-053 "Justin wrote it"), plus the Manchester and Bradford short posts | Five breakouts in 13 days: 1,445, 1,106, 1,241, 5,607, 1,888 |
| 9 Nov | Every unposted GDC draft 018 to 053 retired, "start fresh" | |
| 10 Nov | Research Radar and ChatGPT run as one gated pipeline (decisions) | |
| 12 Nov | Metricool connected (brand join date) | |
| 16 Nov onwards | Radar packs go live: long research posts with "The source is in the comments", "If ..., repost this", "the stage check we built ... three questions about one child, no promise about what happens next" | **Breakouts stop** |
| 17 Nov | Cap of three personal posts a week (decisions) | Not followed: 6, 3, 5, 9, 2 posts a week |
| 18 Nov | First Metricool published post (08:00:00) | Every slot post since is Metricool |
| 24 Nov | ChatGPT may schedule cleared posts (decisions) | |
| 26 Nov | Authentic founder writing standard; backlog v2 rewrites (decisions) | Posts of 1 to 4 Dec from the approved queue: 519, 69, 259, 108 |
| 2 to 3 Dec | Posts to 120 to 220 words, no "source in the comments" line, Tue Wed Thu 12:30 (decisions) | Old approved queue still ran with the line to 7 Dec; the 12:30 posts so far 205, 73, 66 (11:55), 286 (12:18) |
| 7 to 15 Dec | Shorter posts without the comments line | 827 (spot the fake, 197 words, 08:00), 413, 181; too young to judge |

**Who wrote each post** cannot be read from the data. The Pipeline column in the
table below is my inference from the decisions and the register: A Claude built
series, B ChatGPT GDC drafts, C mixed with Justin leading, D the radar to ChatGPT
packs with Claude review. Treat it as likely, not measured.

## 5. Controls, outliers and caveats

- **Post age.** Metricool gives lifetime totals on 16 Dec. LinkedIn posts gather
  most of their reach in the first few days but breakouts keep running (Australia
  went from 9,703 at its 90 day read to 15,186). Every comparison above that
  matters is repeated on posts at least eight days old. Posts from 9 to 15 Dec
  are understated and the December median of 108 should not be quoted as final.
- **Outliers.** The 75,842 post is outside the Metricool window and is not in any
  average here. Inside the window the 15,190 Australia post is 21 percent of all
  103 posts' impressions. That is why medians and "posts at 1,000+" are used
  rather than means. The Metricool 90 day "minus 54.4 percent" compares a first
  30 days containing 6,042 and 3,178 with a last 30 days containing nothing over
  1,888; it describes the missing tail, not a fall in the typical post.
- **Text type is mixed.** Metricool's TEXT includes ordinary text posts and
  newsletter or article shares (short intros of 54 to 124 words). They are
  flagged in the table; the Manchester post was an article share (register) or
  newsletter (unconfirmed).
- **One empty post.** 1 Nov returned no text (326 impressions), probably an
  article share. Word count unknown.
- **Comments include Justin's own.** Metricool does not separate them. The run
  of single comments in D is most likely his source comment.
- **Everything changed at once in mid November.** Scheduler, pack format,
  closing lines, format mix and the slot time all moved within about two weeks,
  and LinkedIn's own feed changes are dated in the same weeks by the reach
  diagnosis (a "Profile Relevance" model from 9 Nov). With one account and no
  A/B split, the data cannot say which of these, if any, did it.
- **Small numbers.** Format groups other than image and text are under 12 posts
  each; the hour, newsletter and repeat comparisons are on 4 to 10 posts.
- **Survivorship in the year screen.** It lists only the best 31 posts, so it
  can show that the summer had many big posts but cannot give a summer median.

## Data gaps, biggest first

1. **No per post data before 19 August 2026.** The months that set the benchmark
   (the 75,842 post, May to July) have no median, no format, no time, no text in
   our hands. A LinkedIn analytics export (Creator analytics, Export, 365 days)
   would close it and is the single most useful thing to fetch.
2. **No follower count before 12 November**, so impressions per follower over
   the decline cannot be computed exactly.
3. **No clicks, saves, sends or profile visits per post.** Metricool returns
   none for a personal profile; the export does.
4. **No split of own comments from other people's.**
5. **No per post audience (in network against out of network) after 20 Oct.**
   The year's 70 percent out of network is the lever most likely to have
   changed, and it is unmeasured for the decline period.
6. **No record of the visual actually attached** to most image posts.
7. **Who wrote and who published each post** is inferred, not logged. The
   register and the live feed disagree: GDC-067 (YouGov, 77 percent) is marked
   moved by Justin to 28 Dec, yet Metricool shows it live on 1 Dec at 08:00; in
   November five posts marked RETIRED were live.

## The patterns I am most sure of

1. **The typical post is flat; the breakouts are gone.** Median of posts at
   least eight days old: 247 for 19 Aug to 15 Nov (78 posts), 259 for 16 Nov
   to 8 Dec (17 posts). Posts at 1,000+: 13 of 78 against 0 of 25. (measured)
2. **The account's weekly reach has roughly halved against the autumn and is
   at about two fifths of the year's average.** Last four full weeks about
   2,000 a week; quiet autumn weeks 2,000 to 3,800; year average about 5,300.
   (measured)
3. **Video, document and multi image posts have never carried this account.**
   24 of them, median 148, best 468, none over 500, and they rose from 2 of 53
   posts (19 Aug to 15 Oct) to 11 of 25 in each of the last two 30 day periods.
   (measured; but the mix changed in late October, before the break, and the
   image and text posts of D also stopped breaking out, best 827, so the format
   mix explains lower averages, not the mid November stop)
4. **The mid November break coincides with the Metricool switch and the radar
   pack template, not with any change in frequency.** First Metricool post
   18 Nov; 15 of 25 posts since then say the source is in the comments against
   0 of 13 breakouts before; posts per week unchanged at about six. (measured
   coincidence; cause unknown)
5. **Early engagement has dried up.** Posts with 0 to 2 reactions: 18 of 25 in
   D against 7 of 24 in late August; reposts none in D; reactions per 1,000
   impressions held at about 7, so it is reach, not reader response, that
   collapsed. (measured)

## Per post table (all 103 posts Metricool holds)

Impressions in bold are 1,000 or more. "Published via" is read from the
timestamp: scheduled posts land on exactly :00 seconds, manual ones do not.
From 18 Nov that scheduler is Metricool (connected 12 Nov); the one earlier
exact :00 post (24 Sep, 12:01:00) must have used LinkedIn's own scheduler. Pipeline: A 19 Aug to 11 Sep Claude built series; B 12 Sep
to 30 Oct ChatGPT GDC drafts; C 31 Oct to 15 Nov mixed, Justin leading; D from
16 Nov radar to ChatGPT packs (inferred, see section 4). Words are counted on the
post text Metricool returned. "Product named" means the text names Guided
Childhood, the stage check, the Digital Passport, DiGi or "I build / we built".

| # | Date | Time | Format | Impr. | React | Comm | Reposts | Words | Link in body | "Source in comments" | Repost ask | Follow ask | Product named | Published via | Pipeline | Opening line |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Wed 19 Aug | 06:30 | image | 295 | 7 | 1 | 1 | 403 |  |  | yes | yes |  | manual or native | A | A Nature reviewer opened her review of the biggest parenting book of the decade with a war |
| 2 | Thu 20 Aug | 07:30 | image | **5,263** | 61 | 24 | 2 | 342 |  |  | yes | yes |  | manual or native | A | Digital technology use explains at most 0.4 percent of the variance in a teenager's wellbe |
| 3 | Fri 21 Aug | 07:15 | image | 498 | 9 | 0 | 1 | 389 |  |  | yes | yes |  | manual or native | A | The same Nature reviewer said the quiet part out loud, and almost nobody quoted it. |
| 4 | Sat 22 Aug | 07:00 | image | **15,190** | 63 | 47 | 1 | 369 |  |  | yes | yes |  | manual or native | A | Australia banned social media for under 16s. Three months later, more than eight in ten of |
| 5 | Mon 24 Aug | 06:45 | image | **3,879** | 28 | 21 | 2 | 481 |  |  | yes | yes | yes | manual or native | A | There is a new study everyone in my world is about to misuse, so let me get to it first. |
| 6 | Tue 25 Aug | 06:30 | image | 233 | 3 | 2 | 0 | 408 |  |  | yes | yes | yes | manual or native | A | This year gave us the strongest new study for the phones cause harm case, and the stronges |
| 7 | Wed 26 Aug | 07:30 | image | **1,170** | 8 | 4 | 0 | 311 |  |  |  |  |  | manual or native | A | I write a lot about how Jonathan Haidt overreaches on the evidence. This week I caught mys |
| 8 | Thu 27 Aug | 06:30 | image | 315 | 4 | 2 | 0 | 370 |  |  |  |  |  | manual or native | A | You cannot build a ban on sixteen children. You can build a lesson. That one distinction i |
| 9 | Fri 28 Aug | 06:00 | image | 339 | 6 | 0 | 0 | 380 |  |  | yes | yes | yes | manual or native | A | The easiest post I could write this year is "Roblox is dangerous, here is the proof, share |
| 10 | Sat 29 Aug | 07:00 | image | 164 | 4 | 0 | 0 | 323 |  |  | yes | yes | yes | manual or native | A | This week I said you cannot build a ban on sixteen children, but you can build a lesson. H |
| 11 | Mon 31 Aug | 07:30 | image | 342 | 11 | 2 | 1 | 313 |  |  | yes | yes | yes | manual or native | A | Seven in ten children have met something harmful online. Fewer than one in five told a tru |
| 12 | Wed 02 Sep | 07:00 | image | 117 | 1 | 0 | 0 | 297 |  |  |  |  | yes | manual or native | A | Over a million children were referred to mental health services in England last year. The  |
| 13 | Thu 03 Sep | 06:30 | multi image | 131 | 1 | 0 | 0 | 416 |  |  |  |  | yes | manual or native | A | This week I did something I have not done since I started building Guided Childhood. I swi |
| 14 | Fri 04 Sep | 07:01 | multi image | 203 | 1 | 0 | 0 | 511 |  |  |  |  |  | manual or native | A | Australia banned social media for under 16s. Three months later, eight in ten of those tee |
| 15 | Sat 05 Sep | 08:00 | image | 111 | 3 | 0 | 0 | 289 |  |  |  |  |  | manual or native | A | 113 years. |
| 16 | Mon 07 Sep | 06:45 | image | 202 | 3 | 0 | 0 | 304 |  | yes | yes |  |  | manual or native | A | €515,547,908.15. |
| 17 | Tue 08 Sep | 07:03 | image | 149 | 1 | 4 | 0 | 290 |  |  |  |  |  | manual or native | A | 3.5 percent. |
| 18 | Wed 09 Sep | 08:00 | image | 92 | 2 | 0 | 0 | 349 |  |  |  |  |  | manual or native | A | Zero dollars. |
| 19 | Thu 10 Sep | 06:30 | image | 64 | 1 | 0 | 0 | 355 |  | yes | yes | yes |  | manual or native | A | Six weeks. |
| 20 | Fri 11 Sep | 07:15 | image | **1,022** | 27 | 0 | 0 | 380 |  |  | yes | yes |  | manual or native | A | 1.8 percent. |
| 21 | Sat 12 Sep | 06:00 | image | 249 | 6 | 5 | 0 | 306 |  |  |  |  | yes | manual or native | B | California has just moved the children-and-AI debate beyond the question I think we have s |
| 22 | Sun 13 Sep | 06:45 | text (short share, likely newsletter or article) | 811 | 17 | 1 | 0 | 54 |  |  |  |  | yes | manual or native | B | A child doesn’t need a social media account to see something frightening on someone else’s |
| 23 | Mon 14 Sep | 06:45 | image | **6,042** | 79 | 55 | 1 | 420 |  |  |  |  | yes | manual or native | B | There’s a question about children and AI I hadn’t thought enough about. |
| 24 | Tue 15 Sep | 07:08 | image | 121 | 2 | 0 | 0 | 286 |  |  |  |  | yes | manual or native | B | Something changed in school safeguarding this term that I suspect quite a few people will  |
| 25 | Wed 16 Sep | 06:31 | image | 168 | 6 | 1 | 0 | 265 |  |  |  |  | yes | manual or native | B | I have never thought the most important question was simply what age a child should be all |
| 26 | Thu 17 Sep | 08:06 | image | 282 | 4 | 1 | 0 | 456 |  |  |  |  | yes | manual or native | B | I came across a result this week that is almost designed to annoy both sides of the childr |
| 27 | Fri 18 Sep | 07:15 | image | 717 | 13 | 0 | 0 | 281 |  |  |  |  | yes | manual or native | B | One of the most worrying numbers I have read this week was not the headline figure. |
| 28 | Sat 19 Sep | 07:01 | image | 294 | 5 | 6 | 1 | 243 |  |  |  |  | yes | manual or native | B | I keep seeing the children-and-AI debate reduced to an age question. |
| 29 | Mon 21 Sep | 07:21 | image | 183 | 5 | 0 | 0 | 284 |  |  |  |  | yes | manual or native | B | A child producing better work with AI is not necessarily becoming better at the work. |
| 30 | Tue 22 Sep | 07:00 | image | 184 | 4 | 0 | 0 | 256 |  |  |  |  | yes | manual or native | B | Age checks on adult websites matter. As a parent, I also want my child to know what to do  |
| 31 | Wed 23 Sep | 06:46 | image | **3,178** | 12 | 25 | 0 | 355 |  |  |  |  | yes | manual or native | B | When a child speaks rudely to an AI toy, what should an adult help them understand about t |
| 32 | Thu 24 Sep | 07:12 | image | 81 | 0 | 0 | 0 | 469 |  |  |  |  | yes | manual or native | B | A family photo can be a starting point for teaching a young child about personal informati |
| 33 | Thu 24 Sep | 12:01 | image | 143 | 1 | 1 | 0 | 232 |  |  |  |  |  | scheduler (exact :00) | B | PSHE leads are being asked to turn 195 clauses into Tuesday afternoon. |
| 34 | Fri 25 Sep | 06:45 | image | 313 | 4 | 9 | 0 | 418 |  |  | yes | yes | yes | manual or native | B | 20.8% → 15.1%. |
| 35 | Sat 26 Sep | 07:15 | image | 164 | 6 | 0 | 0 | 445 |  |  | yes | yes | yes | manual or native | B | The screen-time debate may have two blind spots, not one. |
| 36 | Sun 27 Sep | 07:30 | text (short share, likely newsletter or article) | 602 | 19 | 2 | 0 | 69 |  |  |  |  | yes | manual or native | B | When a child sees something they were never meant to see, what have we already taught them |
| 37 | Mon 28 Sep | 07:45 | image | 953 | 19 | 10 | 0 | 231 |  |  |  |  |  | manual or native | B | When is my child ready for a phone? |
| 38 | Tue 29 Sep | 07:22 | image | 163 | 4 | 0 | 0 | 346 |  |  |  |  |  | manual or native | B | On 26 August a court approved a settlement requiring Meta to put default time limits on ev |
| 39 | Wed 30 Sep | 07:18 | image | 163 | 2 | 0 | 0 | 339 |  |  | yes | yes | yes | manual or native | B | When schools teach children about AI, I want safeguarding to sit alongside the discussion  |
| 40 | Thu 01 Oct | 07:30 | image | 71 | 1 | 0 | 0 | 352 |  |  | yes | yes | yes | manual or native | B | AI is already in the classroom, whether a school has finished writing its policy or not.  |
| 41 | Fri 02 Oct | 06:45 | image | 173 | 1 | 0 | 0 | 368 |  |  | yes | yes | yes | manual or native | B | A chatbot can sound caring without being safe to rely on.  That distinction sits underneat |
| 42 | Sat 03 Oct | 06:15 | image | 564 | 4 | 9 | 0 | 407 |  |  | yes | yes | yes | manual or native | B | Reading across the OECD just fell to the lowest level PISA has ever recorded. |
| 43 | Sun 04 Oct | 07:06 | text (short share, likely newsletter or article) | 335 | 0 | 0 | 0 | 84 |  |  |  |  |  | manual or native | B | Quick one, and no pitch attached. |
| 44 | Mon 05 Oct | 06:45 | image | 286 | 6 | 0 | 0 | 392 |  |  | yes | yes | yes | manual or native | B | Between 2018 and 2025 the share of fifteen year olds who move through a hard text fast and |
| 45 | Tue 06 Oct | 06:15 | image | 242 | 3 | 0 | 0 | 416 |  |  | yes | yes | yes | manual or native | B | Fifteen year olds who said they never use AI for schoolwork outscored the ones who do. In  |
| 46 | Wed 07 Oct | 07:18 | image | 744 | 10 | 0 | 1 | 398 |  |  | yes | yes | yes | manual or native | B | 2.8 million children is a huge number. |
| 47 | Fri 09 Oct | 07:08 | image | **1,375** | 17 | 0 | 0 | 428 |  |  | yes | yes | yes | manual or native | B | A new study has given the “what age for a first smartphone?” debate another number. |
| 48 | Sat 10 Oct | 08:00 | image | 202 | 3 | 1 | 0 | 250 |  |  |  |  | yes | manual or native | B | When my eldest started asking for a phone, I wanted an age. |
| 49 | Sun 11 Oct | 06:30 | text (short share, likely newsletter or article) | 403 | 2 | 1 | 0 | 124 |  |  |  |  | yes | manual or native | B | Quick one. I've just shared something I think you'll recognise: a child can be smartphone  |
| 50 | Mon 12 Oct | 07:09 | image | 104 | 1 | 0 | 0 | 346 |  |  | yes | yes | yes | manual or native | B | Five years ago, I thought the answer was probably less technology. |
| 51 | Tue 13 Oct | 06:46 | image | 273 | 2 | 5 | 0 | 413 | yes |  | yes | yes | yes | manual or native | B | Yesterday a UK online-safety rule crossed a line that matters. |
| 52 | Wed 14 Oct | 06:45 | image | 231 | 3 | 8 | 0 | 302 | yes |  | yes | yes | yes | manual or native | B | One of my daughter’s friends moved to Wales. |
| 53 | Thu 15 Oct | 06:30 | image | 145 | 1 | 0 | 0 | 343 | yes |  | yes | yes | yes | manual or native | B | Five years ago, I thought the answer was probably less technology. |
| 54 | Fri 16 Oct | 06:45 | image | 450 | 3 | 6 | 0 | 298 | yes |  | yes | yes | yes | manual or native | B | When my eldest started asking for a phone, I wanted an age. |
| 55 | Sat 17 Oct | 06:45 | image | 753 | 4 | 8 | 1 | 440 | yes |  | yes | yes | yes | manual or native | B | A school notice could soon sit one swipe away from an algorithmic feed. |
| 56 | Sun 18 Oct | 07:13 | text (short share, likely newsletter or article) | 741 | 8 | 2 | 0 | 107 |  |  |  |  |  | manual or native | B | Aaron Sorkin calls his new film a painting, not a photograph. |
| 57 | Mon 19 Oct | 07:01 | image | 338 | 1 | 5 | 0 | 476 |  |  |  |  | yes | manual or native | B | A new US bill has landed on a question we are trying to answer ourselves while building Gu |
| 58 | Wed 21 Oct | 07:10 | image | 126 | 0 | 0 | 0 | 254 |  |  |  |  | yes | manual or native | B | One of my daughter’s friends moved to Wales. |
| 59 | Wed 21 Oct | 09:46 | video | 230 | 3 | 4 | 0 | 221 |  |  |  |  | yes | manual or native | B | Nearly 59,000 children voted on smart glasses. |
| 60 | Fri 23 Oct | 07:00 | image | 261 | 1 | 0 | 0 | 420 |  |  |  |  | yes | manual or native | B | 80,878 young adults. Two questions about their childhood. Only one of them predicted their |
| 61 | Mon 26 Oct | 08:04 | multi image | 238 | 3 | 0 | 0 | 560 |  | yes | yes |  | yes | manual or native | B | 7.30. The television is on and the shoes are not. 3.30. The car, and a child who held it t |
| 62 | Tue 27 Oct | 08:12 | multi image | 164 | 2 | 0 | 0 | 199 |  |  |  |  | yes | manual or native | B | My son was four, watching a dance video, and it was time to stop. He was very upset. I thr |
| 63 | Thu 29 Oct | 08:15 | image | 112 | 0 | 0 | 0 | 325 |  |  |  |  |  | manual or native | B | The Lancet just reviewed 121 reviews covering nine million young people. |
| 64 | Sat 31 Oct | 08:00 | image | **1,445** | 5 | 2 | 0 | 324 |  |  |  |  | yes | manual or native | C | By the end of this month, Ofcom has to tell Parliament how to prove a child is sixteen. |
| 65 | Sun 01 Nov | 10:30 | text (short share, likely newsletter or article) | 326 | 3 | 5 | 0 | n/a |  |  |  |  |  | manual or native | C | (no text returned) |
| 66 | Mon 02 Nov | 08:00 | multi image | 128 | 2 | 0 | 0 | 559 |  |  |  |  | yes | manual or native | C | Part two, as promised. Four choices, one card, every reason. Pull it apart. |
| 67 | Tue 03 Nov | 08:10 | multi image | 112 | 1 | 0 | 0 | 385 |  |  |  |  |  | manual or native | C | I set a timer on my children’s screens because it was the rule I could actually check. |
| 68 | Wed 04 Nov | 15:15 | document | 245 | 2 | 0 | 0 | 157 |  | yes |  |  | yes | manual or native | C | The easiest time to plan a child's first phone is while it is still in the box. |
| 69 | Thu 05 Nov | 07:32 | multi image | 206 | 4 | 6 | 0 | 266 |  |  |  |  |  | manual or native | C | I have watched a YouTube feed narrow in my own house, and I still could not tell you the m |
| 70 | Fri 06 Nov | 08:06 | image | **1,106** | 11 | 12 | 0 | 412 |  |  |  |  |  | manual or native | C | Five years ago I would have shared the Sweden story without checking it. Screens out of cl |
| 71 | Sat 07 Nov | 07:45 | image | **1,241** | 17 | 11 | 0 | 414 |  |  |  |  |  | manual or native | C | Court filings unsealed last month show Meta employees discussing a whisper strategy agains |
| 72 | Sun 08 Nov | 08:45 | text (short share, likely newsletter or article) | **5,607** | 30 | 28 | 2 | 116 |  |  |  |  |  | manual or native | C | A study followed 25,629 teenagers in Greater Manchester for three years and found no evide |
| 73 | Mon 09 Nov | 07:45 | image | 134 | 2 | 0 | 0 | 389 |  |  |  |  | yes | manual or native | C | I have built a products around the word readiness and I still cannot tell you how to test  |
| 74 | Tue 10 Nov | 08:14 | document | 316 | 2 | 0 | 0 | 158 |  | yes |  |  |  | manual or native | C | For a lot of heads, the class group chat is the problem that walks in on Monday morning. |
| 75 | Wed 11 Nov | 08:01 | video | 171 | 1 | 0 | 0 | 336 |  |  |  |  | yes | manual or native | C | Ofcom has named four ways to check that a UK user is 16, and says no method is "completely |
| 76 | Fri 13 Nov | 08:08 | video | 118 | 0 | 4 | 0 | 262 |  |  | yes |  |  | manual or native | C | Twelve percent of American teenagers have already asked a chatbot for emotional support or |
| 77 | Sat 14 Nov | 08:00 | video | 99 | 6 | 0 | 0 | 317 |  |  | yes |  |  | manual or native | C | Parents in the UK say half of their children have already been given an AI toy or learning |
| 78 | Sun 15 Nov | 08:45 | text (short share, likely newsletter or article) | **1,888** | 3 | 6 | 0 | 98 |  |  |  |  |  | manual or native | C | About four thousand teenagers in Bradford are being assigned either a daily social media l |
| 79 | Mon 16 Nov | 08:11 | video | 266 | 4 | 3 | 0 | 340 |  | yes | yes |  | yes | manual or native | D | A new study landed that would make my argument easier to sell. |
| 80 | Wed 18 Nov | 07:30 | text | 317 | 0 | 0 | 0 | 344 |  | yes | yes |  | yes | manual or native | D | The European Commission has preliminarily found TikTok in breach of European Union law ove |
| 81 | Wed 18 Nov | 08:00 | image | 214 | 3 | 1 | 0 | 343 |  | yes | yes |  | yes | scheduler (exact :00) | D | A study published online on 6 November 2026 in Public Health Reports compared what parents |
| 82 | Fri 20 Nov | 08:00 | image | 504 | 4 | 3 | 0 | 350 |  | yes | yes |  | yes | scheduler (exact :00) | D | A scientific consortium of 14 UK academics across 10 universities, commissioned by the gov |
| 83 | Sat 21 Nov | 11:00 | video | 121 | 1 | 1 | 0 | 385 |  | yes | yes |  | yes | scheduler (exact :00) | D | In 2022, researchers commissioned by the ICO and Ofcom went into family homes to ask about |
| 84 | Sun 22 Nov | 08:10 | text (short share, likely newsletter or article) | 273 | 2 | 0 | 0 | 77 |  |  |  |  |  | manual or native | D | Six things published in the last three weeks, five studies and a regulator, and one patter |
| 85 | Mon 23 Nov | 08:00 | document | 468 | 3 | 1 | 0 | 270 |  | yes | yes |  | yes | scheduler (exact :00) | D | The Guardian has a message for parents: please don't buy Grand Theft Auto VI for your chil |
| 86 | Wed 25 Nov | 08:00 | video | 121 | 4 | 1 | 0 | 381 |  | yes | yes |  | yes | scheduler (exact :00) | D | A preprint on arXiv put 18 chatbot models through 32,555 simulated conversations with teen |
| 87 | Fri 27 Nov | 08:00 | text | 356 | 0 | 1 | 0 | 446 |  | yes | yes |  | yes | scheduler (exact :00) | D | Europe's draft law would let a 13 year old have a social media account, capped at one hour |
| 88 | Mon 30 Nov | 08:00 | video | 91 | 1 | 1 | 0 | 295 |  |  |  |  | yes | scheduler (exact :00) | D | You can check every account your teenager follows. |
| 89 | Tue 01 Dec | 08:00 | text | 519 | 0 | 2 | 0 | 386 |  | yes | yes |  |  | scheduler (exact :00) | D | 77 percent of parents told YouGov they back a ban on social media for under 16s, and they  |
| 90 | Wed 02 Dec | 08:00 | video | 69 | 1 | 1 | 0 | 371 |  | yes | yes |  | yes | scheduler (exact :00) | D | A survey in JAMA Pediatrics asked parents in the United States how comfortable they would  |
| 91 | Thu 03 Dec | 08:00 | document | 259 | 6 | 3 | 0 | 310 |  | yes | yes |  |  | scheduler (exact :00) | D | A £9.3 million research programme will study what happens to young people's mental health  |
| 92 | Fri 04 Dec | 08:00 | document | 108 | 4 | 1 | 0 | 281 |  | yes | yes |  | yes | scheduler (exact :00) | D | Ofcom has proposed new measures to stop suspected illegal content reaching children throug |
| 93 | Mon 07 Dec | 08:00 | document | 79 | 1 | 1 | 0 | 303 |  | yes | yes |  | yes | scheduler (exact :00) | D | The Scottish Government has reviewed 141 sources on digital media and young people's menta |
| 94 | Mon 07 Dec | 09:50 | text (short share, likely newsletter or article) | 96 | 1 | 0 | 0 | 73 |  |  |  |  |  | manual or native | D | Last week we asked parents on Mumsnet for honest feedback on what we're building. They gav |
| 95 | Tue 08 Dec | 08:00 | text | 827 | 1 | 6 | 0 | 197 |  |  |  |  | yes | scheduler (exact :00) | D | We made a fake on purpose, so children could catch it. |
| 96 | Wed 09 Dec | 11:55 | image | 66 | 2 | 1 | 0 | 347 |  |  |  |  |  | scheduler (exact :00) | D | Ofsted's first year of report cards found personal development and wellbeing was the area  |
| 97 | Thu 10 Dec | 08:30 | image | 75 | 1 | 1 | 0 | 330 |  | yes |  |  | yes | scheduler (exact :00) | D | The government has set the date. From 26 May 2027, the minimum age for social media in the |
| 98 | Thu 10 Dec | 12:30 | document | 205 | 2 | 1 | 0 | 205 |  |  |  |  |  | scheduler (exact :00) | D | Tomorrow, Australia's under 16 social media ban is a year old. |
| 99 | Fri 11 Dec | 08:00 | text | 413 | 2 | 2 | 0 | 279 |  | yes |  |  |  | scheduler (exact :00) | D | Ofsted's latest management information shows 123 of the 697 state funded schools across No |
| 100 | Sat 12 Dec | 12:30 | video | 73 | 0 | 1 | 0 | 324 |  |  |  |  | yes | scheduler (exact :00) | D | The older the teenager, the less likely they were to name an adult as part of how they pro |
| 101 | Sun 13 Dec | 10:00 | text (short share, likely newsletter or article) | 104 | 1 | 0 | 0 | 79 |  |  |  |  |  | manual or native | D | This edition is about the page the DfE sent schools on 8 December, and the one line in it  |
| 102 | Mon 14 Dec | 12:18 | image | 286 | 2 | 1 | 0 | 204 |  |  |  |  | yes | scheduler (exact :00) | D | TikTok's own UK terms have three ages in them: 13, 16 and 18. |
| 103 | Tue 15 Dec | 08:00 | text | 181 | 0 | 1 | 0 | 404 |  |  |  |  |  | scheduler (exact :00) | D | The Department for Education's phone guidance, statutory since 29 June and followed in sch |
