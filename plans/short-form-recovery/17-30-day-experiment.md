# SHORT FORM RECOVERY, 30 Day Experiment

17 December 2026. The experiment is fixed before it starts so the result is
not decided after seeing the numbers. Built on the independent review (file 12,
section 5) and the root cause (file 14). Free slots only. Every existing
Metricool booking stays where it is. No spend.

## Window

| Period | Dates | What it is |
|---|---|---|
| Shakedown | Fri 18 December to Mon 4 January | Fix the preconditions, post the Christmas setup walkthroughs and the booked series. Logged and read, **not counted**: the holidays flatter everything and the week also tests the plumbing |
| Main test | Tue 5 January to Wed 3 February 2027 | The experiments below. Every decision uses the 7 day read |
| Final read | Wed 10 February | 7 day reads of the last posts, verdicts written to the register |

LinkedIn runs its own recovery test from 6 January to 4 February on Justin's
personal profile at 08:00. The two never share a variable.

## Rules

1. **At most one post a day per network.** TikTok held at one a day all month,
   so volume is not a hidden variable.
2. **No unplanned engine fills during the main test.** ChatGPT books a short
   form piece only when its Drive document names an experiment arm, or it is an
   existing booking. A free day stays free. Justin can overrule this; the
   review's reason is that a test cannot be read while the engine fills around
   it, which is the LinkedIn lesson again.
3. **One variable per experiment.** Each pair shares body, length band, caption
   shape, end line and time window. Only the named variable changes.
4. **Instagram Trial Reels** split arms on non followers where the account has
   them. Trial Reels are posted from Justin's phone unless ChatGPT confirms
   Metricool can post them.
5. **Reads at 24 hours, 72 hours and 7 days.** 24 hours catches broken posts,
   missing labels and dead links. 72 hours decides whether a Trial Reel is
   shared to followers. 7 days decides everything else.
6. **Medians, never means.** Counts, not rates, when there are under 20 events.
7. **Decision rule.** A variant wins if it beats its control on the primary
   metric in at least two of three pairs and its median is at least a fifth
   higher. Anything less is no difference, and the cheaper version stays. A
   group under five posts gives a direction, never a rule.

## Preconditions, before 5 January (fixes, not experiments)

| # | Fix | Who | State |
|---|---|---|---|
| P1 | TikTok on a Business account and reconnected in Metricool | Justin | **Done 17 Dec** |
| P2 | Tagged TikTok bio link (`/v/tt-bio`, utm_source=tiktok) | Justin sets the bio, Claude makes the code | to do |
| P3 | A weekly Instagram bio code and a Story link sticker code per test Reel | Claude prepares codes, Justin posts the sticker | to do |
| P4 | Internal traffic flag in PostHog, and the "UK, over five seconds, reached question two" filter | Claude | to do |
| P5 | AI label on every cloned voice film; rewrite or drop "he" and "she" openings in his voice and every unattributed first person hook on faceless video | Claude rewrites, the label goes on at posting | to do |
| P6 | The short form register (`content/analytics/short-form-register.json`) with the shape tag per post | Claude | built in this PR |
| P7 | Instagram insights and TikTok Studio screenshots once a week (profile visits, link taps, follows per test Reel, non follower share) into the analytics inbox in Drive | Justin, about five minutes | to do |
| P8 | Drive, Metricool and Supabase connectors on the Friday review routine | Justin, on the routine page | to do |
| P9 | This plan, written before day 1 | Claude | done |

## What is measured, and where it comes from

| Metric in the brief | Source | Note |
|---|---|---|
| Views | Metricool, every network | YouTube: engaged views only |
| Reach | Metricool (Instagram, TikTok, Facebook) | Facebook Reel reach returns 0; use views |
| Non follower reach | Instagram app screenshot (P7) | Not in Metricool |
| Early retention | Instagram three second view rate (Metricool) | TikTok: not offered; use the higher tier share |
| Average watch time | Metricool (Instagram, TikTok, Facebook) | Read over video length |
| Completion | Metricool TikTok full watched rate | Held until its scale is checked against TikTok Studio |
| Shares, saves | Metricool | TikTok saves are partial |
| Profile visits | Instagram and TikTok app screenshots | |
| Followers | Metricool daily, follows per Reel by screenshot | |
| Website visits | PostHog by utm_source and `/v/<code>` | Internal traffic excluded |
| Stage checks | PostHog, UK sessions reaching question two | |
| Registrations, revenue | Supabase by first touch source | Counts, expected to be very small |

## Primary metric by platform

| Platform | Primary | Baseline to beat |
|---|---|---|
| Instagram | Three second view rate | About 29 percent outside the top quarter; Reels median 142 views |
| TikTok | Share of posts reaching the higher tier (500 or more views at 7 days), because views come in two clusters | About one post in five; median 272 since 16 November |
| Facebook | Median Reel views, native against cross posted | Native carousel motion Reels 181; cross posts 6 |
| YouTube | Engaged views | Median 3.5 views |
| Pinterest | Outbound clicks to guidedchildhood.com per pin, read at 7, 14 and 30 days | 0 (no pin links to the site today) |
| Business | UK stage checks from tagged short form sessions | 0. Floor 10 in 30 days, stretch 25 |

## The experiments, in priority order

| Pri | Experiment | The one variable | Arms | Where | Primary | Weeks |
|---|---|---|---|---|---|---|
| E1 | Opening split | The first two seconds | A: current silent build or "This is a lesson from inside our app". B: the first line on screen and spoken from 0 seconds, one concrete thing in frame | Three lesson clips, Instagram Trial Reels and TikTok a few days apart, order alternated | Three second rate; TikTok higher tier share | 1 and 2 |
| E2 | End card overlay | The ending | A: separate still card. B: the stage check line over the last live frame for 1.5 seconds, tail two seconds or less | Two lesson clips not used in E1, one carousel motion Reel | Average watch over length | 1 and 2 |
| E3 | Category lanes | Category, with the opening rule and end line held | Walkthrough once a week; Justin answering a parent question once a week; words to use once a week; lesson clip as control | Instagram and TikTok | Three second rate and views against the control; saves for words to use | 1 to 4 |
| E4 | Scripted against unscripted | Whether Justin reads | The same idea filmed twice in one sitting: prompter, then a fact card and three prompts | Three pairs, Instagram Trial Reels, same hour, consecutive days | Three second rate, average watch, comments of ten words or more | 2 to 4 |
| E5 | Paper against printed source | The look | The paper Reel, then 48 hours later Justin holding the real printed source with the same claim | The next two topical stories, Instagram | Three second rate, views, shares | when stories break |
| E6 | Facebook native upload | Upload route and caption | Every piece uploaded natively with its own caption, against the five cross posts | Facebook | Median views | 1 to 4 |
| E7 | CTA arms | The ask | A: current end line and bio. B: Story link sticker the same evening with its own code. C: "Comment STAGE and I will send you the link", Justin replies by hand | Topical evidence Reels | Tagged UK stage checks per code | 3 and 4, only once P2 to P4 work |
| E8 | Full frame against inset | Frame layout | The same lesson clip, inset against cropped to about 60 percent of the height | One clip, a week apart | Three second rate | 3 and 4, only if E1 shows lesson openings respond |
| EP | Pinterest destination | Where the pin points | Ten fresh site pins a week to guidedchildhood.com pages with utm_source=pinterest, against the Etsy pins already running as control | Pinterest | Outbound clicks and saves per pin | 1 to 4 |

**Parked for these 30 days:** the length ladder, voice against silence on
product films, a search titled series as its own test, profile changes as a
test, numbered series, posting time, any spend.

**Stopped during the test:** single card TikTok photos; the DiGi app film in
its current shape; research text Reels and Instagram captioned cross posts on
Facebook; original YouTube Shorts; more than one feed carousel a week;
unlabelled cloned voice; unattributed first person hooks; loops that do not
close inside the video; fear openings; children's faces or distress as the
attraction.

## The calendar

Times are UK. Reels and TikToks at 19:30 unless a booking says otherwise, so
time is held constant. **Booked** means already in Metricool; it stays, and is
logged in the register under its lane but is not an experiment arm. Codes in
brackets are concepts from file 18.

**Weekdays corrected 23 December 2026.** They were one day out. The dates never
changed, so anything booked by date is right.

### Shakedown, 18 December to 4 January

Existing bookings run as booked (Christmas phone setup 26 Dec, Call of Duty 27
Dec, Fortnite 30 Dec, TikTok age limit 2 Jan, and the rest). Free days carry
the series carousels B, C and D (23, 28, 29 December) and the Christmas setup
walkthroughs from file 18 (new iPhone, a Switch, a Robux gift card, Roblox).
Pinterest starts its first ten site pins. Everything is logged; nothing counts.

### Week 1, 5 to 11 January

| Day | Instagram | TikTok | Facebook (native) |
|---|---|---|---|
| Tue 5 | E1 pair 1 arm A (Trial) | E3 walkthrough | E3 walkthrough |
| Wed 6 | E3 walkthrough | **Booked** sextortion advice (photo post) | E6 native lesson clip |
| Thu 7 | E1 pair 1 arm B (Trial) | E1 pair 1 arm B | E1 pair 1 arm B |
| Fri 8 | **Booked** Roblox age rating | **Booked** Roblox age rating | E6 native words to use |
| Sat 9 | E3 words to use | E1 pair 1 arm A | E3 words to use |
| Sun 10 | E2 pair 1 arm A | E3 words to use | E2 pair 1 arm A |
| Mon 11 | **Booked** Discord age limit | **Booked** Discord age limit | E6 native walkthrough |

### Week 2, 12 to 18 January

| Day | Instagram | TikTok | Facebook (native) |
|---|---|---|---|
| Tue 12 | E1 pair 2 arm B (Trial) | E1 pair 2 arm A | E1 pair 2 arm B |
| Wed 13 | E4 pair 1 scripted (Trial) | E3 walkthrough | E3 walkthrough |
| Thu 14 | E1 pair 2 arm A (Trial) | E1 pair 2 arm B | E6 native lesson clip |
| Fri 15 | E4 pair 1 unscripted (Trial) | E3 Justin answer (unscripted take) | E3 Justin answer |
| Sat 16 | E3 walkthrough | E2 pair 1 arm B | E2 pair 1 arm B |
| Sun 17 | E2 pair 1 arm B | E3 words to use | E3 words to use |
| Mon 18 | E3 words to use | lesson clip control | lesson clip control |

### Week 3, 19 to 25 January

| Day | Instagram | TikTok | Facebook (native) |
|---|---|---|---|
| Tue 19 | E1 pair 3 arm A (Trial) | E1 pair 3 arm B | E1 pair 3 arm A |
| Wed 20 | E4 pair 2 unscripted (Trial) | E3 walkthrough | E3 walkthrough |
| Thu 21 | E1 pair 3 arm B (Trial) | E1 pair 3 arm A | E1 pair 3 arm B |
| Fri 22 | E4 pair 2 scripted (Trial) | E3 Justin answer | E3 Justin answer |
| Sat 23 | E3 walkthrough | E2 pair 2 arm A | E2 pair 2 arm A |
| Sun 24 | E7 arm A topical Reel, or E5 if a story breaks | paper lane photo post | E6 native evidence piece |
| Mon 25 | E3 words to use | E3 words to use | E3 words to use |

### Week 4, 26 January to 1 February, and 2 to 3 February

| Day | Instagram | TikTok | Facebook (native) |
|---|---|---|---|
| Tue 26 | E4 pair 3 scripted (Trial) | E2 pair 2 arm B | E2 pair 2 arm B |
| Wed 27 | E7 arm B topical Reel with Story sticker | E3 walkthrough | E3 walkthrough |
| Thu 28 | E4 pair 3 unscripted (Trial) | E3 Justin answer | E3 Justin answer |
| Fri 29 | E3 walkthrough | E8 arm A (inset) | E8 arm A |
| Sat 30 | E7 arm C topical Reel, comment keyword | E3 words to use | E3 words to use |
| Sun 31 | E3 words to use | digital literacy challenge, one post | digital literacy challenge |
| Mon 1 | E5 run 2 if a story broke, else lesson control | lesson clip control | lesson clip control |
| Tue 2 | E8 arm B (cropped) | E8 arm B | E8 arm B |
| Wed 3 | building in public, only if Justin has a real change to show | free | free |

**YouTube Shorts:** copies only, of the week's best Instagram Reel by three
second rate, two a week, read on engaged views. No original Shorts.

**Pinterest:** ten fresh site pins a week, 2:3 at 1000 by 1500, each to its
mapped page with utm_source=pinterest (file 13, section 4). The Etsy pins
already running are the control. Pins do not have to go out on a fixed day.

**If Justin cannot film:** E4 and the Justin answer slots in E3 become
walkthroughs, and the plan says so in the register. Nothing else moves.

**If a booking moves or a new booking lands in a slot:** the booking wins and
the arm moves to the next free day on that network, with its pair partner
moved to match.

## What ChatGPT does

Books each piece from its Drive document only when the document names its
arm, its network and its date, at the next free slot on or after that date if
the date is taken. Never moves an existing booking. Copies the piece's
`/v/<code>` and arm into its METRICOOL LOG line. The CLAUDE REPLY, Short Form
Growth carries the instruction.

## What Claude does

Makes every arm, runs the founder voice and fact checks, writes the Drive
documents with the arm named, reads Metricool at 24 hours, 72 hours and 7 days,
writes each row into the register, and writes the verdicts at the Friday
review. Never posts, schedules or edits in Metricool.

## What happens at the end

On 10 February the register holds a 7 day read for every post. For each
experiment the verdict is written once: winner, no difference, or direction
only. Winners become the default in `content/short-form/hook-register.json`
and the skills that read it. Losers are dropped. Nothing becomes a default on
fewer than five posts.
