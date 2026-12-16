# LinkedIn recovery, part 7: conversion

Written 16 December 2026. Read only work: nothing was written, changed or
scheduled in PostHog, Supabase, Metricool or LinkedIn. Counts only, no names,
no addresses.

## The verdict in one line

LinkedIn is producing awareness among professionals and almost nothing that
can be counted further down: in the only four weeks that are properly
measured it sent 21 visits, 5 stage checks begun, 4 results reached, no
account, no school enquiry and no payment. The limit is not LinkedIn. No
channel has produced a confirmed UK account since 19 November, so LinkedIn
cannot be judged on customers yet and should not be asked for them.

## What can and cannot be measured

| Period | What exists | What it can tell us |
|---|---|---|
| Year to 20 October 2026 | LinkedIn's own analytics screen, read once | Impressions, engagement, profile button clicks, link visits. Nothing after the click. |
| 19 August 2026 onward | Metricool post list | Impressions, reactions, comments and reposts per post. **No clicks**: the clicks field is empty on all 92 posts, because LinkedIn does not give click data for a personal profile through this route. |
| 16 October 2026 onward | Source links (`/v/<code>`, tables `video_links` and `video_link_events`) | Follows, stage checks begun, and since 16 November pathways reached and save screens opened, per link. |
| 6 November 2026 onward | UTMs kept on the link rows and on the profile at the trial grant | Which post or campaign an account came from. |
| 19 November 2026 onward | PostHog on the public pages of www.guidedchildhood.com | Visits by referrer and UTM, every stage check step, account created. Anonymous by design: no cookie, so each page load is a new visitor and a returning parent cannot be recognised. |
| Never | The schools site | No page analytics at all. A LinkedIn visitor to schools.guidedchildhood.com is invisible unless they submit a form. |

So the honest position is that a year of LinkedIn activity can be measured to
the click, and only the last four weeks can be measured past it.

## 1. The LinkedIn funnel in numbers

### The year to 20 October 2026 (LinkedIn's own screen)

| Step | Count | Source |
|---|---|---|
| Impressions | 275,018 | `content/analytics/linkedin-365-days-2026-10-20.md` |
| Members reached | 114,314 | same |
| Social engagements | 7,505 (4,750 reactions, 1,712 comments, 121 reposts, 801 saves, 121 sends) | same |
| Profile views | Not recorded | Missing: the screen was not captured |
| Profile button clicks | 165 | same |
| Visits to links in posts | 13 | same |
| Site visits, stage checks, accounts | Not measurable | No source tracking existed |
| Paying customers | 0 | Supabase |

That is one profile button click per 1,667 impressions and one link click per
21,000. One post (75,842 impressions) was more than a quarter of the year.

### 19 November to 16 December 2026 (the measured four weeks)

| Step | Count | Source and note |
|---|---|---|
| Posts published | 22 | Metricool |
| Impressions on those posts | 5,294 (median 151 a post) | Metricool |
| Profile views | Missing | Not in Metricool for a personal profile |
| Link clicks reported by LinkedIn | Missing | Clicks field empty on every post |
| Site visits from LinkedIn | 21 sessions, 19 of them UK | PostHog: referrer linkedin.com or the LinkedIn app, or utm_source linkedin |
| of which through a Featured profile link | 4 | utm_medium profile, all since 11 December, all desktop, all under ten seconds, none past question one. These may be the links being checked by us. |
| of which through a tagged post link | 1 | To the school parent pack, 16 December |
| of which untagged | 16 | LinkedIn referrer, no UTM, so profile button, post comment or message cannot be told apart |
| Landed on the stage check | 19 of 21 | 1 on the home page, 1 on the parent pack |
| Stage check seen | 17 (16 UK) | |
| Stage check begun (first answer given) | 5 | All UK |
| Result reached | 4 | |
| Account screen opened | 2 | |
| Account created | 0 | PostHog and Supabase agree |
| Trial started | 0 | No profile carries a LinkedIn link code or utm_source |
| Paying | 0 | |

About 4 visits per 1,000 impressions in this window, against about 0.65 clicks
per 1,000 across the year. Do not read much into that: the numbers are tiny
and some of the 21 are probably our own checks. If it is real, it says the
audience that is left is the warm core.

### By month

| Month | Posts | Impressions | LinkedIn site sessions | Tracked link follows | Checks begun | Results | Account screen | Accounts |
|---|---|---|---|---|---|---|---|---|
| August (19 to 31) | 11 | 27,688 | not measured | none existed | not measured | | | |
| September | 28 | 16,902 | not measured | none existed | not measured | | | |
| October | 25 | 10,006 | not measured | no LinkedIn code made | not measured | | | |
| November | 24 | 14,428 | 4 (from the 19th only) | 5 | 2 | 2 | 1 | 0 |
| December (to the 16th) | 15 | 3,360 | 17 | 0 | 3 | 2 | 1 | 0 |

Impressions are by month of publication, from Metricool. December's median
post is 108 impressions.

### School enquiries, separately

| Measure | Count | Note |
|---|---|---|
| Visits to the schools site from LinkedIn | Not measurable | No analytics on that site |
| School checklist requests, all sources, ever | 0 | `schools.checker_requests` is empty |
| Rules update subscribers, ever | 0 | `schools.rules_subscribers` is empty |
| Invoice and pilot requests, ever | 5 rows | 3 are test rows from 14 August. 2 are real: one standalone request (21 October), one pilot request (10 November). Neither carries a source, so neither can be credited to LinkedIn or to anything else. |
| School enquiries credited to LinkedIn | 0 | |
| Enquiries since the three Featured links went up on 11 December | 0 | |

### Newsletter and leads

The LinkedIn newsletter's subscriber count lives only inside LinkedIn and is
not in any system read here. On our own side, `starter_leads` holds 59 rows
and none carries a channel: the `source` column records which free download
was claimed, never where the person came from. So leads from LinkedIn cannot
be counted at all.

### A correction to the known business state

The brief gives about 30 real accounts and 56 leads. The tables do not
support that.

- `profiles` holds 37 rows on **9 distinct base email addresses**. 31 of the
  37 sit on 3 base addresses (one of them holds 24) using plus aliases, which
  is the pattern of test accounts. Only 6 accounts are a single plain address,
  4 of them made in November. No account has been made in December.
- `starter_leads` holds 59 rows on **11 distinct base addresses**. 50 of the
  59 are plus alias rows. 9 are plain.
- The one profile marked `active` is on our own domain. No order has been paid.

So real outside families are at most about 6 accounts and about 9 leads, and
0 paying is correct. A plus alias can belong to a real person, so these are
upper and lower bounds, not a ruling on any row. Every conversion rate in
this business is being read against a denominator that is mostly us.

### Tracking gaps and the smallest fix for each

| Gap | Effect | Smallest fix |
|---|---|---|
| **The profile button and profile website link carry no UTM.** | 16 of 21 LinkedIn visits arrive as "LinkedIn, nothing else". The button is where a year of clicks went (165 against 13) and it is the one link we cannot see. | Change the button and the contact link to `/starter-pack?utm_source=linkedin&utm_medium=profile&utm_campaign=profile-button` (and `profile-contact`). Five minutes in LinkedIn. The LinkedIn app often strips the referrer, so without a UTM some of these visits are filed as direct. |
| Post links are untagged. | Only 2 of roughly 50 posts since 16 October had a source code. No visit can be tied to a post. | Every first comment link is `/v/li-<mmdd>-<slug>` with `utm_source=linkedin&utm_medium=post&utm_content=li-<mmdd>-<slug>`. The convention exists; it has been used twice. |
| "Opened" on a source link counts previews and link checkers. | The 5 follows on the two LinkedIn codes match no page visit in PostHog by time. | Never report opens. Report checks begun and pathways per code, and PostHog sessions per utm_content. |
| PostHog strips UTMs from our own events. | A stage check step cannot be filtered by source directly; it needs a session join (appendix B2). | Add the four utm values to the visit properties in `lib/analytics/posthog-policy.ts`, the way `ai_source` already is. |
| No analytics on the schools site. | LinkedIn to schools traffic, the channel's most plausible commercial use, is invisible. | Load the same PostHog component on the public schools pages (home, /check, /pilot, pricing). |
| Leads carry no channel. | A parent who leaves an email and no account is credited to nobody. | Write the source code and UTMs from the existing cookies onto `starter_leads` when the lead is saved, as the trial grant already does for profiles. |
| LinkedIn's own numbers are not captured. | Profile views, button clicks, per post link clicks, saves, sends, newsletter subscribers: all missing since 20 October. | One weekly screenshot or export of LinkedIn's analytics into `content/analytics/`, on the Friday review. |
| Test accounts are not flagged. | Accounts and leads look five times larger than they are. | An `is_test` flag, or a fixed rule that plus aliases and our own domain are excluded from every count. |
| Automated traffic in the start counter. | From 8 December a run of desktop Chrome visits from Singapore put 1,357 "direct" stage check starts in `video_link_events` in December, with 5 pathways. The Friday number is wrong until this is removed. | Count a start only for a UK request, or apply a bot check on `/api/video-link/started`. In PostHog, filter to UK. |

## 2. Which posts produced visits and checks

### Tracked link by tracked link

Only two LinkedIn source links have ever been made.

| Code | Post | Follows | Checks begun | Pathways | Save screens | Accounts |
|---|---|---|---|---|---|---|
| li-1123-homework | Homework reminders film, first comment (23 November) | 2 | 0 | 0 | 0 | 0 |
| li-1126-mumsnet | Mumsnet and why I use AI, first comment (26 November) | 3 | 0 | 0 | 0 | 0 |

Two of the five follows were four seconds apart on two different codes, and
none of the five lines up in time with a LinkedIn page visit in PostHog. The
likeliest reading is previews or checks, not parents. That cannot be proved.

One further tagged link exists outside the short link system: the school
parent pack (`utm_content=li-parent-pack`), 1 visit on 16 December, no action.

### Every other post

For the other 20 posts in the measured window, and every post before it,
visits cannot be tied to a post. What can be said:

- The 16 untagged LinkedIn visits are spread across the four weeks at one or
  two a day. They do not bunch after the bigger posts. The largest post in
  the window (827 impressions, 8 December, the classroom fake lesson) was
  followed by one visit that day, from outside the UK.
- 15 of the 16 landed directly on the stage check. The posts in the window do
  not link there in the body, so these came from the profile or a first
  comment. That fits the year's 165 against 13.

### Research posts against product posts

There is no evidence either way, and there cannot be on these numbers.

- Reach: evidence led posts carry the reach. The year's top posts are all
  research openings, and November's register showed evidence led posts at a
  median of 895 impressions against 156 for product led (4 posts against 2,
  which the register itself refused to rank).
- Conversion: 5 checks begun in four weeks, none tied to a post. Five events
  cannot show a pattern, and no claim is made.
- What the year does show is the shape: 275,018 impressions, mostly research
  posts shown to strangers (70 percent out of network), produced 13 link
  clicks. High reach research posts created awareness and close to no
  traffic. Whether product demonstration posts would convert better is
  untested, because they have never had tagged links and have rarely had
  reach.

The test that would answer it is in section 5.

## 3. LinkedIn against other sources

UK sessions only, 19 November to 16 December, PostHog. "Seen" is the first
stage check screen, "begun" is the first answer given. These include our own
test visits, which cannot be separated in anonymous data.

| Source | Sessions | Check seen | Begun | Result | Account screen | Account created |
|---|---|---|---|---|---|---|
| Mumsnet (one thread, 24 November) | 96 | 89 | 32 | 27 | 3 | 0 |
| Direct, no referrer | 192 | 39 | 6 | 5 | 2 | 1 |
| Search | 64 | 9 | 9 | 3 | 0 | 0 |
| Own site reload (source lost) | 35 | 8 | 2 | 2 | 2 | 0 |
| **LinkedIn** | **19** | **16** | **5** | **4** | **2** | **0** |
| Email | 9 | 3 | 0 | 0 | 0 | 0 |
| Instagram | 5 | 5 | 5 | 5 | 3 | 0 |
| YouTube | 5 | 5 | 1 | 1 | 1 | 0 |
| All UK | 430 | 174 | 60 | 47 | 13 | 1 |

Notes on reading it:

- Mumsnet's session count is inflated by the reload double count before
  24 November. Its begun and result figures match Supabase (32 begun, 28
  pathways, 3 save screens), so those stand.
- Instagram's five out of five is almost certainly our own testing of the
  link. Five sessions is too few to say anything regardless.
- The one account under Direct, and the three others PostHog holds from
  outside the UK, were judged walk throughs and automated visits in the
  14 December sign up plan. On that reading, confirmed UK accounts since
  19 November are none.
- Search lands on guide pages, not the stage check, so its low "seen" figure
  is a different journey, not a worse one.

From Supabase, where PostHog does not reach:

| Source | Follows | Begun | Pathways | Save screens | Accounts |
|---|---|---|---|---|---|
| Facebook paid adverts (12 to 19 November, £34.39) | 2,989 (inflated by link checkers) | 21 | 6 | 0 | 0 |
| Personal messages ("warm ring") | 7 | 1 | 0 | 0 | 1 |
| Instagram links | 34 | 0 | 0 | 0 | 0 |
| LinkedIn links | 5 | 0 | 0 | 0 | 0 |
| School newsletter links | 0 | 0 | 0 | 0 | 0 |
| Facebook groups, print, email and other links | 8 in all | 0 | 0 | 0 | 0 |

The comparison in plain terms:

- **Volume.** One Mumsnet thread in one day produced 27 results. LinkedIn
  produced 4 in four weeks from 22 posts. For reaching parents who will do
  the check, a parent forum beat LinkedIn by a wide margin on a single try.
- **Quality of the click.** Of those who saw the check, 5 of 16 began it from
  LinkedIn and 32 of 89 from Mumsnet. On samples this small those are the
  same rate. LinkedIn visitors are not worse once they arrive. There are just
  very few of them.
- **Accounts.** Nothing separates the channels, because nothing converts on
  any of them. The only account ever credited to a link came from a personal
  message.
- **Schools.** No source of any kind has a counted school enquiry.

## 4. Is the funnel after the click the real limit

Yes, and by a distance.

- UK, all sources, four weeks: 174 saw the stage check, 60 began, 47 reached
  a result, 13 opened the account screen, at most 1 made an account, 0 paid.
- The loss is at the account screen: 47 results to 13 to at most 1. The
  14 December plan found the same thing and changed the screen to ask for
  the email alone first. That fix is too new to read, and no account has been
  made since 30 November.
- Paid adverts found the same wall three weeks earlier: 21 begun, 6 pathways,
  0 accounts.

Put LinkedIn's numbers through that funnel. If recovery returned reach to
November's level, a little under three times the measured four weeks, and
visits rose in step, LinkedIn would send roughly 55 to 60 visits and about
11 results a month. At the account rate every channel is showing, that is
still no customers. **Recovering
LinkedIn reach will not, on its own, produce a single paying family.** It
would only do so after the account step converts for somebody.

What that means for what LinkedIn is asked to do:

| Job | Ask LinkedIn for it? | Why |
|---|---|---|
| Reach and trust among heads, safeguarding leads, researchers, journalists | **Yes, this is the job.** | It is what the year's data shows it doing: 275,018 impressions, 1,712 comments, an audience that argues about evidence. Judge it on the meaningful engagement rate below. |
| School enquiries | **Yes, as the one commercial ask, on a 30 day test.** | The audience is professional, a school is worth far more than a family, and the three Featured links exist. But today it is unmeasured and at zero, so it is a hypothesis. Put analytics on the schools site first or the test cannot be read. |
| Partners and press | Yes, but count by hand. | Inbound messages and introductions never touch the site. A simple tally in the Friday review is the only way to see them. |
| Parent sign ups | **No, not now.** | 5 checks begun in four weeks, against 32 from one forum post. Parents are reached more cheaply elsewhere, and no channel converts yet. Keep the profile button on the stage check, tagged, and treat what comes as a bonus. |
| Paying customers | **No.** | Not a fair measure of any channel until the account step works. |

## 5. A meaningful engagement rate, and three conversion measures

### The rate

Reactions are left out on purpose. A reaction is one tap and the year's
biggest posts collected them from strangers who never came back. The rate
counts only things a person had to mean.

**Meaningful engagement rate, per 1,000 impressions, over the 30 days**

    MER = (comments by other people + reposts + UK site visits from LinkedIn)
          divided by impressions, times 1,000

| Number | Where it comes from |
|---|---|
| Impressions | Metricool `LIPO12`, summed over posts published in the 30 days, each read at seven days old or later |
| Comments by other people | Metricool `LIPO10`, minus Justin's own comments on each post (his source comment and his replies). Metricool cannot tell them apart, so this is a hand count on the Friday review: about four posts a week. |
| Reposts | Metricool `LIPO18` |
| UK site visits from LinkedIn | PostHog, appendix B3: sessions with a LinkedIn referrer or utm_source linkedin, country GB |

Use it pooled across the 30 days, not post by post. A post with 150
impressions moves by 7 points on a single comment, so a per post rate is
noise. Report the per post components as counts.

**The baseline.** 16 November to 15 December: 25 posts, 6,091 impressions,
34 comments, 0 reposts, and 19 UK visits (counted 19 November to 16 December,
because PostHog starts on the 19th). Gross, that is 8.7 per 1,000. But 15 of
the 25 posts have exactly one comment, and those posts say "source in the
first comment", so most of those are his own. Counting only the 6 posts with
two or more comments and taking one off each leaves about 13 comments from
other people, which gives **about 5 per 1,000**. Count it properly in week
one and fix the baseline then.

If the weekly LinkedIn screenshot is added, saves and sends can join the
numerator. They are the strongest signal LinkedIn has (801 saves and 121
sends in the year) and they are not in Metricool.

What a good result looks like after 30 days: the rate holds or rises while
impressions recover. Impressions up and the rate down means the reach is
strangers again.

### Three conversion measures per post

For every post that carries a link (tagged as in section 1):

1. **Visits per 1,000 impressions.** UK PostHog sessions with that post's
   `utm_content`, over the post's impressions from Metricool.
2. **Free action completed.** For a parent post, stage check results reached
   in those sessions (PostHog `stage_check_step` = result, or `pathway` rows
   on the post's code in `video_link_events`). For a schools post, checklist
   requests and pilot requests whose source note names the post.
3. **A contact left.** `account_email_saved` and `account_created` in those
   sessions, `profiles.utm_content` for the account itself, and for schools
   the same request rows counted as enquiries.

Posts with no link cannot be given conversion measures, and should not be
given invented ones. They are read through the weekly profile numbers
instead: sessions with `utm_medium=profile`, by campaign, set against the
week's posts.

### How to read the 30 days

- Report counts, never rates, for anything under about 20 events. At the
  present reach every conversion measure will be under 20.
- To compare research posts with product posts, tag each post's lane before
  it goes out and pool by lane at the end. With four posts a week that is
  about eight posts a lane and, on current traffic, perhaps ten visits a
  lane. Expect "no difference shown", and say so if that is what comes back.
- Give one of the four weekly posts a direct, tagged invitation to the
  school checklist. It is the only ask with a plausible buyer on this
  platform, and it has never been tested with a counted link.

## What is needed from Justin

1. Change the LinkedIn profile button and contact link to the tagged
   addresses in the gaps table. Until then the main route cannot be seen.
2. Say where the profile button points today, so the 16 untagged visits can
   be read.
3. One LinkedIn analytics screenshot a week (profile views, button clicks,
   newsletter subscribers, saves and sends).
4. Confirm which accounts and leads are tests, so real families can be
   counted.

## Appendix: the queries

All read only. PostHog project 358356, times in UTC. Supabase project
zgkdfiwtnzqmtfgfsxzo, SELECT only.

### A. Supabase

A1. Every source link with its counts.

```sql
select l.channel, l.code, l.title, l.active, l.created_at::date as made,
 count(e.id) filter (where e.kind='opened') opened,
 count(e.id) filter (where e.kind='started') started,
 count(e.id) filter (where e.kind='pathway') pathway,
 count(e.id) filter (where e.kind='save') save,
 min(e.created_at)::date first_event, max(e.created_at)::date last_event
from video_links l left join video_link_events e on e.code=l.code
group by 1,2,3,4,5 order by l.channel, l.created_at;
```

A2. Link events by month, channel and UTM.

```sql
select to_char(date_trunc('month', e.created_at),'YYYY-MM') mon, l.channel,
 coalesce(e.utm_source,'(none)') utm_source, coalesce(e.utm_medium,'(none)') utm_medium,
 count(*) filter (where kind='opened') opened, count(*) filter (where kind='started') started,
 count(*) filter (where kind='pathway') pathway, count(*) filter (where kind='save') save
from video_link_events e join video_links l on l.code=e.code
group by 1,2,3,4 order by 1,2,3,4;
```

A3. Every LinkedIn link event (code, kind, time, UTMs only).

```sql
select e.code, e.kind, e.created_at, e.utm_source, e.utm_medium, e.utm_campaign, e.utm_content
from video_link_events e
where e.code like 'li-%' or e.utm_source ilike '%linkedin%'
   or e.utm_campaign ilike '%linkedin%' or e.utm_content ilike 'li-%'
order by e.created_at;
```

A4. Direct starts by day (found the automated run from 8 December).

```sql
select created_at::date d,
 count(*) filter (where kind='started') started,
 count(*) filter (where kind='pathway') pathway,
 count(*) filter (where kind='save') save,
 count(distinct date_trunc('hour',created_at)) filter (where kind='started') hours_active
from video_link_events where code='direct' group by 1 order by 1;
```

A5. Profiles by month, with trial, source and payment state.

```sql
select to_char(date_trunc('month', created_at),'YYYY-MM') mon, count(*) profiles,
 count(*) filter (where trial_started_at is not null) trial_started,
 count(*) filter (where video_link is not null) with_video_link,
 count(*) filter (where utm_source is not null) with_utm,
 count(*) filter (where stripe_customer_id is not null) stripe_customer
from profiles group by 1 order by 1;

select coalesce(subscription_status,'(null)') status, count(*) n from profiles group by 1;

select coalesce(video_link,'(none)') video_link, coalesce(utm_source,'(none)') utm_source,
 coalesce(utm_medium,'(none)') utm_medium, count(*) n
from profiles group by 1,2,3 order by 4 desc;
```

A6. How many distinct people hold the accounts (counts only, no address output).

```sql
with p as (
  select *, lower(split_part(split_part(email,'@',1),'+',1)||'@'||split_part(email,'@',2)) base,
   (email like '%+%') alias,
   (email ilike '%@guidedchildhood%' or email ilike '%thesocialbillboard%') own
  from profiles),
b as (select base, count(*) n, bool_or(alias) has_alias, bool_or(own) own, min(created_at) first
      from p group by base)
select count(*) distinct_bases,
 count(*) filter (where n>1) bases_with_several_accounts,
 sum(n) filter (where n>1) accounts_on_those_bases,
 count(*) filter (where n=1 and not has_alias and not own) single_plain_accounts,
 max(n) biggest_cluster,
 count(*) filter (where n=1 and not has_alias and not own and first >= '2026-11-01') single_plain_since_november
from b;
```

A7. Leads by month and source, and the same distinct count.

```sql
select to_char(date_trunc('month', created_at),'YYYY-MM') mon, coalesce(source,'(null)') source,
 count(*) leads, count(*) filter (where converted) converted,
 count(*) filter (where marketing_consent) consent
from starter_leads group by 1,2 order by 1,2;

with l as (
  select *, lower(split_part(split_part(email,'@',1),'+',1)||'@'||split_part(email,'@',2)) base,
   (email like '%+%') alias from starter_leads)
select count(*) leads, count(distinct base) distinct_bases,
 count(*) filter (where alias) alias_rows,
 count(*) filter (where not alias) plain_rows,
 count(*) filter (where converted) converted
from l;
```

A8. Orders, free downloads.

```sql
select status, count(*) n, count(*) filter (where paid_at is not null) paid from orders group by 1;

select slug, coalesce(src,'(none)') src, coalesce(utm_source,'(none)') utm_source, new_lead, count(*) n
from free_download_events group by 1,2,3,4;
```

A9. Schools.

```sql
select 'invoice_requests' t, coalesce(band,'(null)') k,
 to_char(date_trunc('month',created_at),'YYYY-MM') mon, count(*) n
from schools.invoice_requests group by 1,2,3
union all select 'checker_requests', coalesce(kind,'(null)'),
 to_char(date_trunc('month',created_at),'YYYY-MM'), count(*) from schools.checker_requests group by 1,2,3
union all select 'rules_subscribers', coalesce(audience,'(null)'),
 to_char(date_trunc('month',created_at),'YYYY-MM'), count(*) from schools.rules_subscribers group by 1,2,3
union all select 'school_accounts', coalesce(licence_tier,'(null)'),
 to_char(date_trunc('month',created_at),'YYYY-MM'), count(*) from schools.school_accounts group by 1,2,3
order by 1,3,2;

select band, to_char(created_at,'YYYY-MM-DD') d,
 (notes ilike '%linkedin%') mentions_linkedin,
 (notes ilike '%utm%' or notes ilike '%source%') has_source_line,
 (school_name ilike '%test%') test_name
from schools.invoice_requests order by created_at;
```

### B. PostHog (HogQL)

B1. Event volumes by month (shows data begins 19 November 2026).

```sql
SELECT event, toStartOfMonth(timestamp) AS mon, count() AS n, uniq($session_id) AS sessions,
 min(timestamp) AS first_seen, max(timestamp) AS last_seen
FROM events WHERE timestamp >= '2026-01-01' GROUP BY event, mon ORDER BY event, mon
```

B2. The session funnel by source, month and region. UTMs are taken as the
largest value in the session because our own events do not carry them.

```sql
WITH s AS (
 SELECT $session_id AS sid, min(timestamp) AS t0,
  any(properties.$geoip_country_code) AS cc,
  max(coalesce(nullIf(properties.utm_source,''),'')) AS us,
  max(coalesce(nullIf(properties.utm_medium,''),'')) AS um,
  argMin(coalesce(nullIf(properties.$referring_domain,''),''), timestamp) AS ref,
  maxIf(1, event='stage_check_step' AND properties.step='intro') AS s_intro,
  maxIf(1, event='stage_check_step' AND properties.step='q1') AS s_q1,
  maxIf(1, event='stage_check_step' AND properties.step='q2') AS s_q2,
  maxIf(1, event='stage_check_step' AND properties.step='q4') AS s_q4,
  maxIf(1, event='stage_check_step' AND properties.step='result') AS s_result,
  maxIf(1, event='stage_check_step' AND properties.step='account') AS s_account,
  maxIf(1, event='account_created') AS s_created
 FROM events WHERE timestamp >= '2026-11-19' GROUP BY sid)
SELECT toStartOfMonth(t0) AS mon, if(cc='GB','GB','non_GB') AS region,
 multiIf(
  us ILIKE '%linkedin%' OR ref ILIKE '%linkedin%' OR ref ILIKE '%lnkd.in%', 'linkedin',
  us ILIKE '%mumsnet%' OR ref ILIKE '%mumsnet%', 'mumsnet',
  (us ILIKE 'facebook' OR us ILIKE 'fb') AND um ILIKE 'paid', 'facebook_paid',
  us ILIKE 'facebook' OR us ILIKE 'fb' OR ref ILIKE '%facebook%', 'facebook_organic',
  us ILIKE 'ig' OR us ILIKE 'instagram' OR ref ILIKE '%instagram%', 'instagram',
  us ILIKE 'youtube' OR ref ILIKE '%youtube%', 'youtube',
  um ILIKE 'email' OR um ILIKE 'nurture', 'email',
  us ILIKE '%chatgpt%' OR ref ILIKE '%gemini%' OR ref ILIKE '%chatgpt%' OR ref ILIKE '%perplexity%', 'ai_engine',
  match(ref, 'google|bing|duckduckgo|yahoo|ecosia|brave'), 'search',
  us != '', 'other_utm',
  ref = 'www.guidedchildhood.com', 'own_site_reload',
  ref = '$direct' OR ref = '', 'direct', 'other') AS source,
 count() AS sessions, sum(greatest(s_intro, s_q1)) AS check_seen, sum(s_q2) AS begun,
 sum(s_q4) AS q4, sum(s_result) AS result, sum(s_account) AS account_step,
 sum(s_created) AS account_created
FROM s GROUP BY mon, region, source ORDER BY mon, region, sessions DESC
```

B3. Each LinkedIn session with its landing page and the steps it reached
(anonymous sessions; this is also the "UK site visits from LinkedIn" count
for the rate in section 5 when filtered to cc = 'GB').

```sql
SELECT toDate(min(timestamp)) AS d, any(properties.$geoip_country_code) AS cc,
 any(properties.$device_type) AS dev,
 argMinIf(properties.$pathname, timestamp, event='$pageview') AS landing,
 max(coalesce(nullIf(properties.utm_source,''),'')) AS us,
 max(coalesce(nullIf(properties.utm_medium,''),'')) AS um,
 max(coalesce(nullIf(properties.utm_campaign,''),'')) AS uc,
 max(coalesce(nullIf(properties.utm_content,''),'')) AS uct,
 argMin(coalesce(nullIf(properties.$referring_domain,''),'(none)'), timestamp) AS ref,
 countIf(event='$pageview') AS pv,
 arrayStringConcat(arraySort(groupUniqArrayIf(toString(properties.step), event='stage_check_step')), ',') AS steps,
 countIf(event='account_created') AS created,
 dateDiff('second', min(timestamp), max(timestamp)) AS secs
FROM events WHERE timestamp >= '2026-11-19'
GROUP BY $session_id
HAVING us ILIKE '%linkedin%' OR ref ILIKE '%linkedin%' OR ref ILIKE '%lnkd.in%'
ORDER BY d
```

B4. Pageviews by month, UTM and referrer (the raw table behind B2).

```sql
SELECT toStartOfMonth(timestamp) AS mon, properties.$host AS host,
 coalesce(nullIf(properties.utm_source,''),'(none)') AS utm_source,
 coalesce(nullIf(properties.utm_medium,''),'(none)') AS utm_medium,
 coalesce(nullIf(properties.$referring_domain,''),'(none)') AS ref,
 count() AS pageviews, uniq($session_id) AS sessions
FROM events WHERE event = '$pageview' AND timestamp >= '2026-11-01'
GROUP BY mon, host, utm_source, utm_medium, ref ORDER BY mon, pageviews DESC LIMIT 200
```

B5. What the December direct surge is (desktop Chrome from Singapore on the
stage check, from 8 December).

```sql
SELECT toDate(timestamp) AS d, properties.$pathname AS path, properties.$browser AS browser,
 properties.$os AS os, properties.$geoip_country_code AS cc, count() AS pv
FROM events
WHERE event='$pageview' AND timestamp >= '2026-12-05'
 AND coalesce(nullIf(properties.$referring_domain,''),'$direct')='$direct'
 AND coalesce(nullIf(properties.utm_source,''),'')=''
GROUP BY d, path, browser, os, cc HAVING pv >= 15 ORDER BY d, pv DESC
```

B6. LinkedIn session start times, 22 to 30 November, set against the five
short link follows in A3 (no match).

```sql
SELECT min(timestamp) AS t0, any(properties.$device_type) AS dev, countIf(event='$pageview') AS pv,
 arrayStringConcat(arraySort(groupUniqArrayIf(toString(properties.step), event='stage_check_step')), ',') AS steps
FROM events
WHERE timestamp >= '2026-11-22' AND timestamp < '2026-12-01'
 AND properties.$referring_domain ILIKE '%linkedin%'
GROUP BY $session_id ORDER BY t0
```

### C. Metricool (brand 8056608, analytics read only)

- Posts, 1 September to 16 December 2026: `LIPO02` time, `LIPO19` type,
  `LIPO12` impressions, `LIPO09` clicks (empty on every row), `LIPO13`
  reactions, `LIPO10` comments, `LIPO18` reposts. 92 posts.
- Posts, 1 December 2025 to 31 August 2026: `LIPO01`, `LIPO12`, `LIPO09`,
  `LIPO13`, `LIPO10`. 11 posts, the earliest 19 August 2026, so Metricool
  holds nothing before that date.
- Posts with text, 19 November to 16 December 2026: `LIPO02`, `LIPO19`,
  `LIPO12`, `LIPO04`. 22 posts.
- Account, 1 November to 16 December 2026: `LIEV01` followers, `LIEV08` new
  followers, `LIEV07` post clicks (empty), `LIEV18`, `LIEV22` impressions.
  Follower figures are present only from 12 November.

### D. Repo files read

`app/v/[code]/route.ts`, `lib/video/utm.ts`, `lib/video/link.ts`,
`lib/video/follow.ts`, `app/api/video-link/started/route.ts`,
`components/Analytics.tsx`, `lib/analytics/posthog-policy.ts`,
`schools/lib/checker/source.ts`, migrations 062, 299, 372, 379 and 398,
`content/analytics/` (the year file, both November reads, the Metricool note,
the learning log, the Friday review), `content/ads/results-log.md`,
`.claude/skills/content-engine/linkedin-cta-rules.md`,
`plans/2026-12-14-share-and-signup-plan.md`,
`reports/Traffic beyond Google search.md`.
