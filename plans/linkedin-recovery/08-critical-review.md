# 08. Critical review of the seven reports

Agent 8, independent critic. Written 16 December 2026. I read reports 00 to 07 in
full and checked their claims against `content/analytics/` (the post register
JSON, the learning log, the Friday review), `content/gdc-post-register.md`,
`config/content-engine.json`, `.claude/skills/linkedin-week/SKILL.md` and the
per post table in report 01, which I re parsed and re cut myself. Nothing was
written, booked or changed anywhere except this file. No Metricool tool was used.

Grades: **strong** (measured on ten or more posts, or several independent
sources agree, and nothing in the repo contradicts it); **moderate** (measured
but confounded, or a documented mechanism without proof it applies here);
**weak** (fewer than ten posts, or one source, or a direction only);
**speculation** (consistent with the data, not shown by it).

## The verdict in six lines

1. Report 01 is right and the others mostly accept it: the typical post is flat
   (median about 250 at eight days old) and the breakouts stopped. 13 of 78
   posts passed 1,000 from 19 August to 15 November; 0 of 25 since.
2. No single cause is proven. Five things changed in the same fortnight. The two
   candidates that survive my cross checks are **the content lost its position**
   and **the posts became one engine shape with nothing only Justin could say**.
   Both point at the same fix.
3. The two most popular suspects fail the checks: the **Metricool switch** (its
   text and image posts since 18 November do as well as hand posted ones did before)
   and the **"source is in the comments" line** (posts carrying it did better
   than posts without it in the same month).
4. **Format is the cheapest proven lever, but not the cause of the break.**
   Video, document and multi image posts: 24 posts, median 148, none over 500.
   They took 11 of the last 25 slots.
5. **The business problem is not LinkedIn.** No channel produced a confirmed
   UK account in four weeks; the loss is at the account screen (07). Recovering
   reach will not by itself produce a customer.
6. The targets of median 500 and a 3 percent meaningful rate have never been
   met in any 30 days on record. They need resetting before the test, not after.

## 1. Ranked causes

Rank is evidence strength times impact, with ease of testing in 30 days as the
tie break. "n" is the number of posts the claim rests on.

### 1a. The fall in reach

| Rank | Cause | Strength | Impact if fixed | Ease (30 days) |
|---|---|---|---|---|
| 1 | Posts stopped taking a position: neutral digests, a limits block, both sides | moderate | high | easy |
| 2 | One engine shape with no first hand element (sameness; possible AI content filtering) | moderate (sameness), weak (filter) | high | easy to check, medium to test |
| 3 | Weak formats took 44 percent of slots (card films, PDF documents, carousels as video) | strong | medium | easy |
| 4 | Out of network distribution fell away after LinkedIn's 9 November change, with no early engagement to trigger it | moderate for timing, unmeasured for size | high | easy to check |
| 5 | Nobody present at publication; others' comments go unanswered | weak | medium | easy |
| 6 | Subject drift to schools compliance, policy dates and a product line in most posts | weak to moderate | medium | easy |
| 7 | Process failure: posts go out against the engine's own rules | strong as fact, weak as a cause | medium (mainly for reading the test) | easy |
| 8 | Seasonality: the summer news cycle behind, Christmas ahead | speculation for the past, real for the test | high for reading the test | not testable |
| 9 | The browser agent and an account level restriction | speculation | high if true | easy for Justin to answer |
| 10 | Time moved to 12:30 Tuesday to Thursday, away from early and weekend slots | weak | low to medium | easy |
| 11 | Links in the body (none in the decline; six now booked) | moderate (studies), not a past cause | low to medium | easy |
| 12 | The follower base is mostly a legacy business network | weak | medium | medium |
| 13 | Repost ask as engagement bait | weak | low | easy |
| 14 | Posting volume and cadence | evidence against as a cause | low | easy |
| 15 | Publishing through Metricool | evidence against | low | hard to isolate |
| 16 | "The source is in the comments" | evidence against | low | already removed |

**1. Posts stopped taking a position.**
* For: of the 13 breakouts, 8 dispute the headline version of a finding, 2 are
  children and AI told as his own open question, 2 are him correcting himself
  in public (03, checked against 01's table). Of the 25 posts since 16 November,
  03 codes 9 as research digests, 7 as policy and dates, 4 as schools, and finds
  almost none arguing with a belief; several say "I'm not going to argue for or
  against the ban". 04 measures the limits and hedging share at a median of 18
  percent of words in recent posts against under 7 percent in the posts that
  reached thousands. 05 finds the roundup is the weakest thing every research
  communicator publishes (Hendrick, Nesi). The newsletter pointers, posted by
  hand, fell from a median of 672 (n 8, single studies with a view: Manchester
  5,607, Bradford 1,888) to 104 (n 3, digests and a DfE page).
* Against: the coding was done by analysts who knew the outcome, so hindsight
  bias is possible. Base rates are missing from 03: most posts on the account
  are evidence posts, so most breakouts would be evidence posts anyway; the hit
  rate is roughly one in six, not a sure thing. The same words did 15,190 and
  203 (01, Australia repeat). The biggest UK news of the month, the ban date
  (10 December), did 75. Period B (September to October) had stance posts and
  only 2 breakouts in 29.
* Why rank 1: it is the only explanation that three independent methods reach
  (the numbers, the writing count, the creator sample), it fits the manual
  posts as well as the scheduled ones, and it is the cheapest to test.

**2. One engine shape with no first hand element.**
* For: 04 counts the four core moves (figure opening, limit block, product,
  question) in 17 of 36 engine posts and three or more in 29 of 36; questions
  end 29 of 36. LinkedIn has said since May 2026 that generic AI content is
  "less likely to be widely distributed beyond a person's immediate network",
  stepped up on 30 July (02, primary sources). The one post of the window that
  reported something the team did ("We made a fake on purpose", 827) did four
  times the median. I checked the register JSON: the post Justin wrote himself,
  GDC 053 (Meta's whisper strategy, 7 November), is not 910 as 04 says; that was
  a 99 hour read. Its lifetime figure is **1,241, one of the 13 breakouts**.
* Against: the August engine posts were full of the old tells and reached 3,871
  to 15,186, after the 30 July classifier change. Justin's unedited GDC 046 did
  134. Reactions per 1,000 impressions held at about 7 since 16 November (01), so the
  people who are shown a post do not react less. The classifier has not been
  shown to touch this account.
* The cheap discriminating check (02): open post analytics on the last 25 posts
  for the "members told us this post seems like AI" notice, and read the in
  network against out of network split. Ten minutes, Justin only.

**3. Weak formats took 44 percent of slots.**
* For: video, document and multi image posts, 24 across the window, median 148,
  best 468, none over 500 (01). They rose from 2 of 53 posts to 11 of 25 in each
  of the last two periods. Platform studies agree on video (02). Since 16 November the
  six text posts did a median of 384 and the scheduled image and text posts 321,
  against 121 for the eleven video and document posts. Had those eleven done 321,
  the median since 16 November would have been about 321, not 205. The paper carousel
  became the config default on 26 November from **one** post (GTA VI, 468;
  `config/content-engine.json`, `evidenceCarousel.default`).
* Against: the mix shifted in late October and October to mid November still
  produced five breakouts (01). Format explains lower averages, not the stop.
  The strongest lane was spent in the weakest format (two children and AI posts
  went out as card films and did 121 and 69), so format and subject are tangled.
* Strong evidence, medium impact: it lifts the median, it does not bring back
  the tail.

**4. Out of network distribution fell away.**
* For: 70 percent of the year's impressions came from outside the network (365
  day file). LinkedIn's Profile Relevance model went live on 9 November and
  needs one like, comment or share from an unconnected member before it
  recommends a post (02, primary). The break is dated 16 November (01). Posts
  with 0 to 2 reactions went from 7 of 24 in August to 18 of 25 (01).
* Against: this is a mechanism, not a measurement. The in network split after
  20 October is not held. It is also partly a symptom of 1, 2 and 5.
* 02's claim that "about a tenth of the fall is everyone" is overstated: it is
  built on the mean fall of 54.4 percent, which 01 shows is the missing tail,
  and it assumes smooth platform drift when the November change was a step.

**5. Nobody present; comments unanswered.**
* For: since 14 December Justin is "out of the chain" (config). Since 16 November, 15
  of 25 posts have exactly one comment and every post carries a prepared first
  comment, so most single comments are his own. Posts with two comments show no
  third, which is consistent with nobody replying. Buffer's correlational data
  puts replied posts about 30 percent above the account's own baseline (02).
* Against: we do not know whether he replied in August either. Weak.

**6. Subject drift.**
* For: 0 of 13 breakouts are schools, curriculum or product posts; the schools
  posts sit at 66, 181 and 413 (n 3). The config itself says "posts for head
  teachers go to the schools account", yet eight schools posts (090 to 097) are
  booked on his profile.
* Against: naming the product shows a weak association only (median 238 with,
  266 without, across 103 posts; 5 of 13 breakouts named it). Fewer than ten
  schools posts. The AI lane is weaker than 03 implies: 2 breakouts in 11 AI
  posts, both in September, both his own open question.

**7. Process failure.** Measured, and it matters most for reading any test.
The cap of three posts a week (17 November) was not kept: 9 posts in the week
of 7 December. Two posts went out on one day five times. Posts the register
calls RETIRED went live (043, 047, 049, 050, 053); 067 was marked moved to 28
December and ran on 1 December. Six bookings from 17 to 26 December have auto publish off
(00), so they will be missed unless someone presses publish. Four rule files
disagree on length, cadence, days and who publishes (section 3).

**8. Seasonality.** The summer run sat on a hot news cycle (the Australia data,
the Haidt argument). No prior year data exists to separate season from
anything else. The proposed test window of 29 December to 18 January (00) is
the quietest stretch of the professional year. That does not explain November,
but it will flatter or sink any test read against November.

**9. Browser agent.** A Claude in Chrome plan for reading LinkedIn exists from
6 September (02). LinkedIn's help page now names AI agents that copy data. But
the Manchester post reached 5,607 on 8 November, after that date, and recent
posts still reach 200 to 800, which is not an account throttled to nothing.
Speculation until Justin says whether it was used.

**10. Timing.** Breakouts went out 06:45 to 08:45 and 5 of 13 on a Saturday or
Sunday. Posts at 09:00 to 13:00 have a median of 132 (n 10, confounded with
format and age). The 12:30 Tuesday to Thursday rule has no measured basis that I
could find. Weak, but the current rule rests on less.

**11 to 16, briefly.**
* Links: no post in the decline had one; studies agree on a 19 to 27 percent
  penalty for personal profiles (02). It is a future risk: six bookings carry a
  link preview against the engine's own zero links rule (00).
* Legacy followers (03): an inference from one post's conversion rate, and the
  follower series contains a +534 single day after a gap in readings (01), so
  the "new followers are not from the posts" arithmetic is softer than 03 says.
* Repost ask: 44 posts carry it; median 262 with, 206 without (01). Since 16 November,
  259 with, 142 without. No harm shown. Drop it anyway: LinkedIn defines it as
  engagement bait and it costs nothing to remove.
* Volume: about six posts a week in every period, breakouts included (01).
* Metricool: since 18 November the scheduled text and image posts did a median of 321
  (n 10) against 261 for image posts before 16 November, and the hand posted
  newsletter pointers fell by seven tenths. If the scheduler were the cause the
  hand posted ones would have held. Metricool is a listed LinkedIn partner (02).
* Source in the comments: posts since 16 November with the line, median 259 (n 15);
  without, 142 (n 10). All 20 posts carrying it, median 242, the same as the
  rest (01). Not a cause.

### 1b. The lack of business results

| Rank | Cause | Evidence | Strength | Impact | Ease |
|---|---|---|---|---|---|
| 1 | The funnel after the click is broken for every channel | UK, all sources, four weeks: 174 saw the stage check, 60 began, 47 reached a result, 13 opened the account screen, at most 1 account, 0 paid (07) | strong | high | medium |
| 2 | LinkedIn's audience reads and argues; it does not click | 275,018 impressions produced 13 link visits and 165 profile button clicks in a year (07) | strong | medium | easy to measure, hard to change |
| 3 | The main route cannot be seen | Profile button untagged; 16 of 21 LinkedIn visits untraceable; no analytics on the schools site; leads carry no channel (07) | strong | medium (it blocks every read) | easy |
| 4 | The real base is far smaller than believed | 37 profiles on 9 distinct addresses; about 6 real accounts and 9 real leads (07) | strong | medium (every rate is read against us) | easy |

Note on 07: its "4 visits per 1,000 impressions now against 0.65 a year ago"
compares sessions of any route with clicks recorded by LinkedIn. 07 says not to
read much into it; I agree.

## 2. Claims stated more strongly than the evidence

| Report | Claim | Problem |
|---|---|---|
| 02 | A tenth of the fall is the platform, the rest is us | Built on a mean that one or two posts carry; assumes smooth drift through a step change |
| 02 | Publishing is automatic, Justin out of the chain | Six of the next seven bookings have auto publish off (00) |
| 03 | "The new followers are not coming from his posts" | Rests on three or four follower readings, one of them a probable catch up |
| 03 | The legacy network is "probably the majority" | One post's conversion rate applied to the whole year; a guess until the connections export |
| 03 | Children and AI is the strongest lane | 2 hits in 11 posts; the framing (his open question), not the lane, is the common factor |
| 03 vs 01 | Product named in 18 of 25 posts | 01 counts 16 of 25. Same direction, but the counts are not reproducible |
| 04 | GDC 053, his draft, did 910 | Lifetime 1,241, a breakout. This strengthens 04's case, which it undersold |
| 04 | Hedge share 18 percent | A regular expression checked by eye on about twelve posts |
| 05 | Same author comparisons (McInerney, Mollick, Turner, Carrell) | One post against one post, mostly from the 2023 feed, reactions not reach |
| 05 | Parenting advice does not travel on LinkedIn | Three Becky Kennedy posts from 2023 |
| 06 | Templated formats "faded post by post" | Five or six posts each, the later ones younger, during an account wide fall |
| config | Paper carousel default for every evidence story | One post (468) |
| config | 120 to 220 words; 12:30 Tuesday to Thursday | No length effect in 103 posts (01); no timing evidence for 12:30 |

**Causes resting on fewer than ten posts** (hypotheses, not rules, by the
engine's own rule in `linkedin-week`): the schools posts (3), own drafts (2),
the newsletter pointers (8 against 3), the 12:30 posts (4), the repeat pairs
(4), the format fades (5 and 6), "we made a fake" (1), the GTA VI carousel (1).

**Generic advice I would not act on as written:** afternoon posting from
Buffer's global data; "space out similar topics"; "never the same visual type
twice running"; "open inside a moment"; reply within the first hour as a rule
(02 grades it lore). Each may be fine; none was derived from this account.
The specific recommendations worth keeping are 04's own words process, 06's
fake health scare image test, 07's tagging fixes and engagement rate, 03's
request for the connections export, and 02's analytics checks.

## 3. The content balance hypothesis

Justin's proposal: 30 percent founder stories, 25 percent practical parenting,
20 percent demos, 15 percent research, 10 percent product.

| Share | What the evidence says | Verdict |
|---|---|---|
| 30% founder stories | Ten founder and home scene posts (the eldest asking for a phone, the friend in Wales, the dance video, the timer, the YouTube feed): median about 155, none over 450. Scene led openings sit in the bottom third of the year's top 31 (year file). But the two "I got this wrong about the evidence" posts both passed 1,000 (1,170 and 1,106), and his own drafted post did 1,241. The repo holds none of his raw words (04), so a 30 percent share cannot be supplied without inventing, which is forbidden | **Contradicted as a share.** Supported only for change of mind and thing made stories, and only as often as he supplies one |
| 25% practical parenting | "When is my child ready for a phone?" 953; first phone document 245; a family photo 81; account checking video 91. Weak on LinkedIn (05, n small). Parents are the buyers, but LinkedIn sent 5 stage checks in four weeks (07) | **Partly supported**, at a lower share |
| 20% demos | Video never passed 500 here (24 posts). Product led posts median 156 (n 2). But a thing made, told as a story, did 827. App films have never been posted on LinkedIn (06) | **Contradicted as screen demos; untested as a story of a thing made** |
| 15% research | 10 of 13 breakouts are evidence posts with a view; it is the only lane that has ever recruited strangers | **Contradicted: too low.** Cutting it removes the reach engine |
| 10% product | Product already named in 16 to 18 of 25 posts. "One ask a week" (adopted 20 October) was not followed | **Supported**, if it means the product is named in no more than this, not that it is added on top |

**A mix I can defend, for about 15 posts in 30 days**

| Share | Posts | Lane | Reason |
|---|---|---|---|
| 40% | 6 | A finding he has a view on: the headline against what the study found, or an open question he really holds (children and AI included) | The only lane with repeated breakouts |
| 20% | 3 | Something we made or changed, shown (the fake on purpose; what Mumsnet parents said and what changed) | Best post of the decline window; carries the product without a plug |
| 20% | 3 | Practical for parents: one script, one card, one thing to do tonight | The buyers; keep the share modest on this platform |
| 13% | 2 | A change of mind or a true scene, from his own words only | Works when it is about the evidence; an empty slot goes to the first lane |
| 7% | 1 | A direct ask (stage check, or a tagged school invitation) | One clear ask a month, measured |

Schools compliance: none on the personal profile during the test. The product
may be named inside other posts, but in no more than one post in three.

This is a starting allocation for a test, not a finding: no lane has more than
about a dozen comparable posts. The bigger variable is not the lane but the
author and the stance. A founder story written by the engine is worse than a
research post in his own words.

## 4. Conflicting recommendations, resolved

| Conflict | Resolution |
|---|---|
| **What broke in mid November.** 01 points at the scheduler and template; 02 rules out the scheduler and points at AI filtering; 03 says positioning drifted but did not break it; 04 says writing shape, not the whole story | The cuts within 16 November to 15 December in section 1 rule out the scheduler and the comments line. The common element is the template without a position. Test that first |
| **Documents.** 02: studies favour them (1.39 times); config: default; 06: stop the default | The account's own data wins, as `linkedin-week` says: 14 documents and multi image posts, none over 500. Pause the default for LinkedIn |
| **Length.** Config 120 to 220 words; `linkedin-week` 1,300 to 2,500 characters; 02 warns short posts lose (0.64 under five sentences); 04 drop the minimum; 05 short complete posts win | 103 posts show no length effect (01). Keep a hard maximum, drop the minimum and the band in QA, and pick one rule file |
| **Schools on his profile.** 03 move them off; 07 one tagged school invitation a week; Friday review one schools post a week; config says the schools account | Compliance posts off his profile. One tagged school invitation in the 30 days, as a story or an ask, **after** analytics are on the schools site, or it cannot be read. The 090 to 097 bookings are Justin's decision |
| **Who writes.** 04 Justin's raw words; config and the Friday review say posts no longer wait for him; `linkedin-week` says Justin posts, Claude never schedules | 04 is right: "He cannot be out of the voice and also be the voice." This is the one trade only Justin can make |
| **Video.** 06 start founder to camera; 02 video underperforms everywhere | A face to camera is not a card film and has never been tried here. Allow two at most, judged against the text median; no card films |
| **Positioning.** 03 option D with "Built with AI" in the headline; 02 AI content is filtered; 03's own risk note on parents | Keep the evidence engine and his view (B's mechanics). Do not change the headline during the test: it confounds the read. "Built with AI" is Justin's call |
| **Product.** CLAUDE.md wants a proof path in every piece; 04 product in one post in three | Keep the proof path as an internal check that a claim is true. It does not have to appear in the post |
| **Openings.** Config requires a named study first; 03 and 05 open on the headline the reader saw or a thing made | A number in line one made no difference (214 with, 258 without, 103 posts). Drop the required opening |
| **Limits.** `viral-post` makes the honest pivot mandatory; 04 one limit at most | One limit line in the post; the rest in the first comment and on the card |
| **Cadence.** Config 3 to 4 a week; scheduling every other day; Friday review 4 a week; learning log one a day; bookings 7 in 12 days | Cadence did not cause the fall (01, 02). Pick one rule: about three a week, never two in a day. If Justin's words are the limit, fewer posts in his words beat more in the engine's |
| **Engagement rate.** Friday review weighted rate with reactions; 07 per 1,000 with site visits; 04 comments of 15 words or more | Section 5 below |

## 5. The meaningful engagement rate, and whether the targets are realistic

### Definition

**MER = (qualifying comments + reposts) ÷ impressions**, pooled over every post
published in the window, each read once at **seven days old**, reported as a
percentage and per 1,000 impressions. A second line, **MER plus**, adds saves
and sends when Justin's LinkedIn export gives them (Metricool does not).

* **Qualifying comment:** a comment or reply of **ten words or more** by anyone
  other than Justin, the Guided Childhood page, Natalia or anyone working on the
  business. Ten words keeps "My son is 11 and we waited and it worked" and drops
  "Great post, thanks for sharing". At most three comments per person per post,
  so one long exchange cannot carry the month.
* **Excluded:** reactions (one tap; the year's biggest posts collected them from
  strangers who never came back); Justin's first comment and every reply he
  writes; comments under ten words, emoji, tag only and link only comments;
  site visits and clicks (they belong to conversion, and most arrive through
  the untagged profile button, so they cannot be tied to a post).
* **Reposts:** every repost, with or without his or her own words.
* **Why pooled:** a post with 150 impressions moves 0.7 points on one comment.
  Under 20 qualifying events, report counts, not rates.
* **Who counts:** a hand count on the Friday review from the post pages. Until
  then, Metricool comments minus one per post with a first comment is the upper
  bound.

### What the data says (my cut of 01's table, own comments removed as one per post)

Removing one comment per post understates A and B a little, where a prepared
first comment was not yet routine.

| Period | Impressions | Comments + reposts per 1,000, own removed | Weighted rate with reactions |
|---|---|---|---|
| A, 19 Aug to 15 Sep | 29,779 | about 3.6 | 1.21% |
| B, 16 Sep to 15 Oct | 23,372 | about 6.3 | 1.95% |
| C, 16 Oct to 15 Nov | 13,142 | about 5.2 | 1.26% |
| D, 16 Nov to 15 Dec | 6,091 | about 2.1 | 1.31% |
| Year to 20 Oct (LinkedIn's screen) | 275,018 | 6.7 (own included); 10.0 with saves and sends | 2.73% |

The ten word filter will lower every row. So the account's MER has run at
roughly **0.2 to 0.6 percent**, and about 1 percent with saves and sends.

### The targets

| Target | History | Verdict | Realistic floor | Stretch |
|---|---|---|---|---|
| Median 500+ impressions | Never met in any 30 days on record: 272, 242, 245, 205. Best fortnight 342 | Not realistic in 30 days, least of all over Christmas | Median of posts at seven days **300** (back above the autumn 250; format alone would get about 320) | **400** |
| Average 750+ | Met in one period of four (A, 1,542, on one 15,190 post). Needs one post near 5,000 or two near 2,500 in 15 | A stretch, not a floor. It measures luck as much as change | Average **400** and **at least one post over 1,000** (0 of 25 since 16 November; this is the single most telling test) | **750**, with two posts over 1,000 |
| 3% meaningful engagement | The best period ran at about 0.6% on this definition; 3% is five to fifteen times anything on record. Even with reactions the account pooled 1.2 to 2.0% | **Not realistic under any definition that excludes reactions** | MER **0.5%** (5 per 1,000) and at least **20 qualifying comments** in the month | MER **1.0%**; MER plus 1.5% |

Read every post at the same age. Read the months against each other with the
holidays in mind: if the test can start on 5 January, it should.

## 6. What the data cannot tell us, and what only Justin can answer

**Cannot be known from the data held**
* Per post data before 19 August, including the 75,842 post: format, time,
  text, audience (01). The LinkedIn 365 day export closes this.
* The in network and out of network split after 20 October. This is the
  question that separates "LinkedIn stopped showing strangers" from "followers
  stopped stopping".
* Whether any post carries LinkedIn's "seems like AI" notice.
* Saves, sends, clicks and profile views per post (empty in Metricool).
* Who wrote each live post; the register and the feed disagree.
* Who the 10,800 followers are, and where 15 to 22 a day come from.
* Whether anything that happened is seasonal; there is no prior year.

**Only Justin can answer**
1. Was the Claude in Chrome agent ever used on linkedin.com, how often, and on
   which pages? Any warning, restriction or message from LinkedIn since
   September? What is listed under permitted services?
2. Since 18 November, does he read his own posts, reply to comments, and is he
   present in the first hour? Did he do so in August?
3. Has he commented on other people's posts less since November?
4. Which posts from August to November were his words, and how much of GDC 053?
5. Will he supply raw words, about ten minutes a post, two or three times a week?
   If not, the test below cannot run and he should say so.
6. Which true stories may be told (GREEN), and how the accountancy business and
   "built with AI" may be described?
7. Who presses publish on the six bookings from 17 to 26 December with auto
   publish off, and should Christmas Eve and Boxing Day posts run at all?
8. Do the eight schools posts (090 to 097) and the six link preview bookings
   stay on his profile?
9. Does he send or accept connection invitations most days?
10. Where does the profile button point, and will he tag it?
11. Did he change his headline, About or Featured in November?

## 7. The one change, and the one stop

**The single most important change:** every post on his profile starts from
Justin's own view, spoken or typed, on one finding or one thing made. The
engine supplies the facts and the checks, not the sentences, and he is around
for the first hour. Why: it is the only change that addresses ranks 1, 2 and 5
together; the two best signals in the decline window are a post with something
only the team could say (827) and the post he wrote himself (1,241, a breakout);
and it is testable in 30 days against the engine posts already queued.

**The single most important thing to stop:** automatic publishing on his
personal profile of engine drafted posts in the queued shape (the research
digest with a limits block, the card film, the paper document, the schools
compliance post with a link preview). It is the shape that has produced 0 of 25
breakouts, it fills slots his own posts would need, and while it runs with
nobody watching, the process breaks its own rules and no test can be read.
Moving or holding the bookings is Justin's decision; nothing has been touched.
