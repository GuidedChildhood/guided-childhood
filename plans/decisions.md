# Decisions Log — Guided Childhood Platform

Append only. This file is the index. The full text lives in the monthly
archives under `plans/decisions-archive/`.

**Writing an entry.** Append it to the bottom of this file, under a heading of
`## <date>, <what it is about>`. Keep it under a dozen lines: what was decided,
the one reason worth knowing, and the PR number where the detail lives. The
reasoning belongs in the code comments and the pull request body. An entry that
runs to three hundred lines gets read by every session for weeks afterwards.

**Reading one.** Do not load an archive whole. Each archive opens with an index
giving the line number of every entry, so one decision is
`sed -n '400,460p' plans/decisions-archive/2026-08.md`, and a search across all
of them is `grep -n "founder rate" plans/decisions-archive/*.md`.

**Migration numbers.** The authoritative count is `supabase/migrations/` plus
the numbers named in the open pull requests, never this file. Past ledger
entries are in the archives: `grep -n "migration" plans/decisions-archive/*.md`.

**Rolling.** `npm run roll-decisions` moves anything older than the keep window
into its month archive and rebuilds the index below. Run it at session end, or
when `npm run context-guard` says this file is over budget. Nothing is deleted.

<!-- roll:index:start -->
## Where the full entries live

| Archive | Covers | Entries |
| --- | --- | --- |
| `plans/decisions-archive/2026-06.md` | 2026-06-13 to 2026-06-27 | 3 |
| `plans/decisions-archive/2026-07.md` | 2026-07-01 to 2026-07-31 | 217 |
| `plans/decisions-archive/2026-08.md` | 2026-08-01 to 2026-08-30 | 155 |
| `plans/decisions-archive/2026-09.md` | 2026-09-01 to 2026-09-30 | 297 |
| `plans/decisions-archive/2026-10.md` | 2026-10-01 to 2026-10-22 | 128 |
| `plans/decisions-archive/2026-11.md` | 2026-11-01 to 2026-11-30 | 234 |
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-12 | 91 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-11-28 · 28 November 2026: the upgrade page answers "why not a chatbot" first · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: eleven more games in the app safety guide, ahead of Christmas · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: nine social and AI apps in the safety guide · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: age pages for the phone question and the screen time question · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: the Christmas set, three search pages · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: DiGi reads photos, behind a gate, and the model trial says switch or keep · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: "Is this OK?" from a screenshot · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: "Something happened", the bad night entry · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: app check before they download · `plans/decisions-archive/2026-11.md`
- 2026-11-29 · 29 November 2026: a founder's SEO playbook, weighed · `plans/decisions-archive/2026-11.md`
- 2026-11-29 · 29 November 2026: the RSHE scheme that goes home, Phase 1 · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: Monday LinkedIn pass, two reserve posts from the government's own children's survey · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: Set it up with me (DiGi D) · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the family online safety plan (DiGi E) · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: DiGi F, Ask before you tap, in the child's app · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the sample lesson gets real fakes and Orbit's voice · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the curriculum consultation, weighed · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the new curriculum map, public · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the try lessons opened to Google · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: weekly search, the stage check's first step on the page · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: DiGi model trial runs on GitHub; keep Fable 5.1 for now · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: DiGi final plan approved; the evals now send the live prompt · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the stage check's first question, on the search pages · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: DiGi plan Day 2, the graders answer in a guaranteed shape · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the After school list · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the After school chart, round 2 · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: After school stars to cut out, and same as Alma · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: the fridge chart photo streak · `plans/decisions-archive/2026-11.md`
- 2026-11-30 · 30 November 2026: one job picker, one chart · `plans/decisions-archive/2026-11.md`
- 2026-12-01 · 1 December 2026: weekly ad loop, round 3 never ran · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: spot the fake, the ks3-12 game · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: star chart order, time of day, friendlier print · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: DiGi plan Day 3, the evals can hold a conversation · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the free schools Requirement checker, Phase 1 (draft, not live) · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026, the migration ledger and the files agree again · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the Roblox search result rewritten, as a test · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: jobs page and timer, simpler · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the passport page says what to do, and catching up is one check · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: chart print from the iPhone app, and December · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: spot the fake live, and our lessons tagged against the draft curriculum data · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: Claude may schedule the ten TikTok shorts in Metricool, auto publish on · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: DiGi plan Day 4, the game invite is in the evals · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: Quests, one To do today card and two reviews acted on · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: DiGi plan Day 5, a baseline that shows its reasons · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the jobs every child starts with · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: DiGi plan Day 6, the three way comparison is built · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: curriculum gaps wave 2, the KS2 lesson Who made this, and why? · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: wave 3's migration renumbered 423 to 425 · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: Print charts button on the Quests page · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the Safari print page no longer reads as logged out · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: every child's app code at the foot of To do today · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the DiGi evals run by hand, the model trial monthly · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: a hidden DiGi fair use cap for members, the model trial by hand only · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the DiGi safety MOT twice a year, live flags still weekly · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: migrations 422, 424, 425 and 426 applied · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: the big picture star chart · `plans/decisions-archive/2026-12.md`
- 2026-12-01 · 1 December 2026: chart rows fit their words · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026: DiGi's word and step in get room to think · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026: one minimum age table for every app · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026: the public home page names the star chart · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026: the star chart prints from inside the iPhone app · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026, the checker is called the free online safety checklist · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026: LinkedIn posts get shorter and stop pointing at the comments · `plans/decisions-archive/2026-12.md`
- 2026-12-02 · 2 December 2026, every checklist gap says who closes it · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: the short LinkedIn versions are approved, and the week is Tue Wed Thu 12:30 · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: the child's job list reads like the chart · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: sun and moon on the big picture chart · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: the day sheet, one day at a time · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: jobs seen on the passport, and a bigger small passport · `plans/decisions-archive/2026-12.md`
- 2026-12-03 · 3 December 2026: bigger job pictures on the day sheet, drawn by us · `plans/decisions-archive/2026-12.md`
- 2026-12-05 · 5 December 2026: the five a day's jobs row ticks when the jobs are agreed · `plans/decisions-archive/2026-12.md`
- 2026-12-05 · 5 December 2026: owed stars are a real ledger (migration 429) · `plans/decisions-archive/2026-12.md`
- 2026-12-05 · 5 December 2026: the child's star chart is the family's star chart · `plans/decisions-archive/2026-12.md`
- 2026-12-05 · 5 December 2026, Muse's build list weighed · `plans/decisions-archive/2026-12.md`
- 2026-12-06 · 6 December 2026: the parent tabs measure themselves back to the bottom · `plans/decisions-archive/2026-12.md`
- 2026-12-06 · 6 December 2026: the parent pages keep the child you chose, and a child's alerts can always be turned on · `plans/decisions-archive/2026-12.md`
- 2026-12-06 · 6 December 2026: today's jobs tick on the child's home, time card straight under them · `plans/decisions-archive/2026-12.md`
- 2026-12-06 · 6 December 2026: DiGi cannot change a phone's settings from the web, so it will check them by photo · `plans/decisions-archive/2026-12.md`
- 2026-12-06 · 6 December 2026: Social Billboard Instagram week 1, built on the longest running adverts · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: age pages say what the app itself does at that age · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026, the school terms let a school show parents every lesson · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: weekly search, Spotify and WhatsApp results name the minimum age · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: Monday radar found nothing it could stand behind · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026, Justin's answers on Muse's list, and two small builds · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: Set it up with me can check a step by photo (migration 430) · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026, the Google Play app sells nothing · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: five more apps have a Set it up with me walk · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: app pages rebuilt around what parents ask (part 1) · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: 428, 429 and 430 were live but unrecorded; no real conflicts open · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: app pages hand a parent to DiGi's settings walk · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: the makers' own films are linked beside the step · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: real app footage, filmed by Justin on test accounts · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: the tick box list asks DiGi to walk you through it · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: every app in the guide has a Set it up with me walk · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: weekly ad loop, round 3 still not run, first chatbot check · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: screen time is the first button on both Homes · `plans/decisions-archive/2026-12.md`
- 2026-12-07 · 7 December 2026: Muse's how long and too long questions reach the ending scripts · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 2026-12-08, the one plan film: one line at a time, and its own music · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 2026-12-08, the shouting and guilt films, and a guide page for the parent who shouted · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 8 December 2026: checkin-guard, the Change tap no longer races the one second save beat · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 8 December 2026: the Singapore crawler is filtered out of the visit counts · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 2026-12-08, the ban date launch: 26 May 2027 · `plans/decisions-archive/2026-12.md`
- 2026-12-08 · 8 December 2026: Planet Friends toys are not talking AI, Boop is Pebble, no microphones in pod one · `plans/decisions-archive/2026-12.md`
- 2026-12-09 · 9 December 2026: news catch up, GDC 099 to 101, and five posts held as already published · `plans/decisions-archive/2026-12.md`
- 2026-12-09 · 9 December 2026: homepage polish, the quick fixes, and the ban date strip · `plans/decisions-archive/2026-12.md`
- 2026-12-09 · 9 December 2026: homepage polish, round two · `plans/decisions-archive/2026-12.md`
- 2026-12-09 · 9 December 2026: homepage polish merged, what comes next · `plans/decisions-archive/2026-12.md`
- 2026-12-09 · 2026-12-09, the animated 1.4 pilot is built, not live · `plans/decisions-archive/2026-12.md`
- 2026-12-10 · 10 December 2026: rules from the humaniser skill folded into our own check · `plans/decisions-archive/2026-12.md`
- 2026-12-10 · 10 December 2026: one age page per band, and a four week search freeze · `plans/decisions-archive/2026-12.md`
- 2026-12-10 · 10 December 2026: Justin named on the app pages, first data story drafted · `plans/decisions-archive/2026-12.md`
- 2026-12-10 · 10 December 2026: the weekly loop, and the first phone age card · `plans/decisions-archive/2026-12.md`
- 2026-12-10 · 10 December 2026: the homepage and every guide link to the app pages · `plans/decisions-archive/2026-12.md`
- 2026-12-11 · 11 December 2026: the Vercel bill is builds, and the root app now skips builds that change nothing it reads · `plans/decisions-archive/2026-12.md`
- 2026-12-11 · 11 December 2026: no Vercel previews for Claude's branches; GitHub type checks pull requests instead · `plans/decisions-archive/2026-12.md`
- 2026-12-11 · 11 December 2026: the Mailchimp school pilot flow paused, the import's tag fixed, SB Parents v3 restarted · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: every school email links to the free checklist and the pilot; the French link is gone · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: cold school emails stay on Mailchimp for now; a Sales Navigator pack for Justin to run by hand · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: Quests suggests what to add and why; free week back moves to the first win back · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: the plan is ready screen leads with their answers, the RSHE promise and the road to 16 · `plans/decisions-archive/2026-12.md`

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 15 December 2026: the series song is "Ready, steady, DiGi" (song B)

Justin asked for better words than round one, then chose song B. The opening
(11.2 s) and sign off (7.8 s) go round every Stage 1 film; the 48 s full song is
kept for a sing along film. 88.15 credits in all, pictures reused. 1.4 with it is
5:17, public at https://youtu.be/3UGX7BibPQE on his word (15 December); the first upload is private. "Earn a stage" is sung as "stamp by
stamp and stage by stage", because one film counts towards the passport and does
not earn a stage. Two DiGi faults in the cut already unlisted on YouTube (a
smeared face in the goodbye, a blob at hello) are repaired in every local cut, so
the unlisted one must not go public. `content/child-films/series-song/README.md`.

## 2026-12-14, animated 1.4 made fully animated and checked against the lesson data

- Justin approved about 530 credits. Built from 44 Kling 3.0 pro shots, each
  started from our own stills. Every beat now moves; the only stills are the
  two pause cards.
- The lesson data check is in `lesson-data-check.md`. Three gaps are closed by
  new DiGi lines: the feeling is a helper, telling isn't telling tales, and
  tell the first time.
- Still waiting on Justin:
  - his yes for the slide wording change (a database change);
  - his watch with the sound on.
- Nothing is live. PR 1950.

## 2026-12-14, the 1.4 slides say what the film says (migration 433)

- Justin said yes. The live 1.4 slides ("When screens make you sad") now teach
  "turn it over, go and tell" and the "uh oh feeling", called a helper. They
  used to teach "stop and tell", "tummy feeling" and "superpower". The change
  is phrase swaps only, with a guard on the old words. Applied live.
- Still open: "stop and tell" is in 10 other live lessons, including the
  Foundation lesson "The stop and tell rule". It is Justin's call whether to
  bridge the two names or leave them.

## 14 December 2026: the account step asks for the email alone first; the share names the class WhatsApp group

- Why: 19 Nov to 14 Dec, UK, about 30 parents reached their plan, 3 opened the account step, none finished, and the 4 accounts PostHog holds were 20 second walk throughs from abroad. The share link had never been opened. Traffic report: `reports/Traffic beyond Google search.md` (parent groups first, press second, schools and Safer Internet Day third, no volume blog, no paid until a free route signs someone up).
- The account step is two beats: the email alone (the lead is saved with the answers at once), then the password, optional name and optional month. Still three boxes. New events `account_email_saved` and `account_error` (fixed kind, never the message).
- The share reads "Send this to your class WhatsApp group", shows the exact message first, and counts taps. Same link, same place after the door.
- Parked: magic link sign in, until the one box step has a fortnight of numbers. Read on 28 December. Plan: plans/2026-12-14-share-and-signup-plan.md. PR 1993 (the plan and research went in 1990).

## 14 December 2026: weekly search, the ban question on every app page

- Two of the three questions Muse said the connector must answer missed the library: "How long should they be on there?" found no script and "been on there too long" found "Too young for a first social media account" on the word too. Justin: "1 yes". A time question now leads with the free ending script for the child's age (lib/muse/time-intent.ts) and the Muse matcher drops too, long and much. Muse only, DiGi in the app and the Meta submission are untouched. The model written answers are still unread, there is no key in a cloud session. No migration.

## 14 December 2026: search audit, the small fixes; the guides rewrite waits for Justin

- Audit in research_notes/Search review December 2026/audit.md. Nothing blocks the guides: they are thin (median 136 words of their own) and shaped like a door into the stage check, and most likely not indexed.
- Built: robots closes `/starter-pack?age=`, `?app=` and `?worry=` (1,282 handoff addresses against 287 real pages; `?src=`, `?utm_` and `?next=` stay open because LinkedIn and Facebook read robots before a link preview). Guides carry the founder as author, a published date and the author card. App pages date their sitemap entry by the later of the facts check and `APP_PAGES_REVISED`. `en-GB`, noindex on the sign in pages, canonical on `/say/<id>`.
- Waiting on Justin: rewriting the 19 short guides to a full answer with one script shown in full, which moves the free and paid line. Parked to after 7 January: an /about page, the age pages still 62 percent their hub (decide 20 January).
- Plan: plans/2026-12-14-search-small-fixes-plan.md. PR 1994.
### 14 Dec 2026: The Phone Is Not The Worry series drafted; crinkled paper is the evidence default
- Justin asked for a controversial but fact checked review of Haidt on TRIGGERnometry (12 Dec), built into a start, middle and end series on every platform. Pack: content/packs/2026-12-14-phone-is-not-the-worry/ (six LinkedIn posts, newsletter, family IG and FB, Shorts, quote cards, one page close, ChatGPT prompt). All DRAFT, none approved. Posture: concede first, criticise claims never motive, ban neutral.
- Real clips are allowed under fair dealing (Justin, 14 Dec): 5 to 15 seconds, attributed, always followed by longer commentary, Justin's channels only. Rules in the pack's clip-sheet.md. No timestamps yet.
- Metricool read (read only): the crinkled paper carousel as a Reel did 1,237 views against a median Reel of about 137, so it is the default for evidence stories, Instagram Reel first, LinkedIn text still leads. Recorded in config/content-engine.json and content/analytics/visual-performance-2026-12-14.md. One piece, so reviewed at two weeks.
- Post 4 uses the same Ofcom 81% as GDC 104; do not run both in one week. Matt Gray and Donnelly early growth: content/linkedin/matt-gray-and-donnelly-early-growth.md.
- Justin, 14 Dec, in his own words: "everything straight away as checked all". The ChatGPT prompt now tells ChatGPT to schedule everything in Drive since 3 Dec in Metricool from 27 Dec (Instagram, TikTok and Facebook daily, LinkedIn every other day), holding only a piece with a wrong number, a misquote, a feature that does not exist, or a missing asset. Existing scheduled posts are not touched.
- Justin, 14 Dec: "render the carousels and put in drive". The four paper carousels (A to D) are rendered by our engine (slides, LinkedIn PDF, feed motion, portrait Reel) and sit in the Drive subfolder "Carousels rendered". ChatGPT does the Shorts, quote cards and clip films, never a remake of the carousels.
- Justin, 14 Dec, wants out of the chain: ChatGPT checks Drive every day at 14:30 UK, uploads anything titled CLAUDE REVIEWED and NOT POSTED YET that is not in Metricool, books it with publishing on, and keeps a METRICOOL LOG doc. Four holds only (wrong number, misquote, feature that does not exist, missing asset). Rules: content/analytics/chatgpt-engine-rules.md section 5; config scheduling.standingRoutine; publishing is on for the pieces that routine books, newsletters stay manual; the manifest master switch E_automatic_publishing stays off (a guard requires exactly on or off). Claude's review title is now the only gate.

### 14 December 2026: the autonomous content loop, permanent
- Justin: he is no longer the messenger between Claude and ChatGPT; Drive is the control centre. Claude owns research to finished production and saves each finished piece to Drive titled CLAUDE REVIEWED and NOT POSTED YET, with copy, first comment, platform, sources, media links and restrictions. ChatGPT checks at 14:30 UK daily and schedules with automatic publishing enabled.
- permissions.E_automatic_publishing is now "on" by his instruction (two radar tests now follow the switch instead of assuming off). Claude reads METRICOOL LOG before new content each day, answers in a Drive doc CLAUDE REPLY, keeps 14 days of reserve, and works the unpublished backlog the same way. Fridays: FRIDAY FEEDBACK applied to next week.
- Justin is involved only for strategy, unresolved facts, paid spend, real publishing failures and newsletters. Standing instructions: .claude/skills/content-engine/autonomous-loop.md; config autonomousLoop; scheduled task "Daily content engine loop". PR 1991.

## 2026-12-14, the weekly lesson film series is planned, 1.4 leads it

- Justin wants every lesson made like the animated 1.4, one a week, on YouTube,
  Instagram, Facebook, the app and the passport. Plan:
  `plans/2026-12-14-weekly-lesson-film-series-plan.md`.
- A made for kids film has no end screens, cards or comments, so the way on is
  a series playlist, the description and DiGi saying it. The film never sells;
  the stage check sits in the description and on a small card for the grown up.
- 1.4 has a public cut, a thumbnail, subtitles and its words
  (`youtube-post.md`). It goes up unlisted first.
- Open for Justin: the sung opening (it changes the no music rule), the app
  swap, and a standing weekly credit figure. PR 1996.
- 1.4 is on YouTube unlisted: https://youtu.be/8TG9pCCYLnY. Made for kids,
  thumbnail and subtitles on, YouTube's checks clean. Public on Justin's word.

## 15 December 2026: YouTube growth is checked weekly, judged at 100 views

- Ed Lawrence and the teaching channels weighed in
  `content/child-films/youtube-growth-playbook.md`. Adopted: titles that answer
  a question people ask, reposting our own best clips recut, long films first.
  Declined: adverts on children's films, daily posting.
- No video is a proven winner yet. The 191 view Short was watched for about two
  seconds. Nothing under 100 views gets a verdict.
- The check joins the Friday review; Monday's review keeps the Shorts. Children's films go up with searchable
  titles. Stop rule: four films, then look at whether YouTube earns its effort.
- Song for the series agreed by Justin; words and a cap of about 83 credits are
  in the series plan, waiting for his yes to the cost.
### 14 December 2026: weekly ad loop, nothing ran, no round 4, the ban film shares the paid code
- Round 3 has still not run (Meta: 0 reached, £0, ad sets ended 30 November). No verdicts, no variants and no new cards for a third week. Paid is parked by the traffic report of 14 December until a free route produces a sign up; left out stays the control. The stored Round 3 brief on the scheduled task was met on 23 November and was not rebuilt.
- The ban film went out on 12 December. The Facebook Reel carries `/v/ban-ad`, the code kept for the paid cut, so a paid load of that cut needs a fresh code first. Logged in `content/ads/results-log.md`.
- Seven swipe entries added, and the Balance Phone watchlist link now searches the exact phrase. No chatbot check (not the first Monday).

## 15 December 2026: the DiGi Casebook, approved model answers (DiGi plan week 3)

- Justin: "go for recommended". 51 draft model answers from the scenario library (lib/digi/casebook-drafts.ts), in DiGi's shape, no dashes, no allow or deny, no figures from memory, evidence marked honestly (professional judgement: the library cites nothing). The three safeguarding scenarios stay with the incident route.
- Migration 434 (digi_casebook, service role only, seeded as drafts). Justin reads them at /dashboard/insights/casebook, edits a line if needed, approves; the edit is held to the same rules. The founder sign in replaced the plan's signed link: no email needed, a forwarded link decides nothing.
- DiGi sees the one or two nearest approved answers as examples, never rules, and never on a crisis, safeguarding, photo, app check or setup turn. Off until DIGI_CASEBOOK=on, which waits for the evals run both ways (Day 15). PR 2003.

## 14 December 2026: guides become full answers, five a week; one script shown in full

- Justin: "yes". Search Console the same day: `/guides/screen-time-arguments` is "Discovered, currently not indexed" (in the sitemap, linked from home, never fetched). Crawl stats show nothing technical in the way: 98.7 percent OK, 5.5 percent of requests are discovery. It is a judgement on the pages.
- Week 1: screen-time-arguments, meltdown-when-screen-time-ends, phone-in-bedroom-at-night, when-should-my-child-get-a-phone, what-age-social-media. About 650 words each (from about 250): steps for tonight, by age, what makes it worse, and one script with say this and not this.
- The free and paid line has not moved. The script block shows what `/say/<id>` already shows anyone; the comeback and the rest stay in the app. It is read from the scripts table at build time, never written into the page.
- Every figure went back to its primary source. Four were reworded (Hiniker is ages one to five by parent diary; Carter is "linked to"; four in ten under 13s is Ofcom 2025; no TikTok specific set up figure exists, so the 2022 all platform one is used).
- The remaining 14 follow five a week. No new pages, so the pause to 7 January stands. Read on 24 December: are the five indexed.
- Plan: plans/2026-12-14-guides-full-answer-plan.md. PR 1999.

## 15 December 2026: the weekly digest's counts agree, and a long page gets a way through

- Root cause shown to Justin first: the digest is per family (his 18 August rule) and no child's data crossed. The row said "0 of 80 done" and the pace line "79 left" because the big check was in one and not the other. One count now (`pageLeft`, lib/pathway/page-count.ts), read by the digest and the passport page.
- With two or more children the subject is "Your family's week on the pathway" and the heading names them all. One child reads as before.
- His ask: a long page should come with a plan. lib/pathway/catchup-plan.ts adds, under one child's row at most, the week's two small things, the lessons at one a week, how a talk counts and can be set aside, and why. Only when the page is past its birthday, beyond one a week, or 20 or more left with no clock. Every line is a thing the code does; no outcome is promised. PR 2002, no migration, no new send.

## 14 December 2026: the AI visibility checker asks the real engines

- `npm run ai-visibility` asks ChatGPT, Claude, Gemini and Perplexity (web search on) the top 20 parent questions from `content/seo/ai-prompts.json`, logs named, cited and who is cited instead, and diffs against the last run. Dry run by default; `--live` refuses over a $5 cap. Client details sit in `config/ai-visibility.json` so the script can be reused. Monthly, about $2 a run. Plan item 1, PR 2000.

## 15 December 2026: the AI check leads the content loop every Monday

- The daily loop (`content-engine/autonomous-loop.md`) gains a Monday step: the newest AI visibility check picks three gap questions; each gets a page as a draft PR (strengthen the guide that exists, or draft a new one held until the freeze ends 7 January), posts pointing at it, and a script in a weekly `VIDEOS TO MAKE` Drive doc for Shorts, Reels and YouTube. Pages because assistants quote pages, not posts. Settings in `config/content-engine.json` under `autonomousLoop.aiGaps`.

## 15 December 2026: AI visibility checker, first live proof, two engines still blocked

- The one question proof in the cloud session found three faults, none of them the laptop's key problem. Fixed two in the checker: ChatGPT now asks `gpt-6.2-sol` (OpenAI retired `gpt-5` on 11 December) and Perplexity now calls `/v1/responses` with `perplexity/sonar` (the old Sonar endpoint was retired). ChatGPT answers.
- Still blocked, both outside the code: Perplexity's new API needs paid credits on the account, and the proxy sends the Gemini key as a bearer token where Google wants it in the `x-goog-api-key` header. No full run and no baseline yet.
- Second proof the same day: the Gemini key now works and Gemini asks `gemini-3.5-flash` (Justin's choice; `gemini-2.5-flash` is closed to new users). ChatGPT and Gemini answer. Perplexity still returns the paid credits 403, so still no full run. PR 2006.
- First full baseline, same day, once Perplexity credits landed: 20 questions, three engines, no errors. Perplexity named us on 1 of 20 and cited us on 2; ChatGPT and Gemini 0. Two sessions ran it by mistake within the hour; the second gave ChatGPT 1, Gemini 0, Perplexity 1, so a swing of one answer between runs is noise. The first run is the file kept. PR 2018.

## 15 December 2026: Make my week chains the content skills and stops at the Post Desk

- New skill `.claude/skills/make-my-week`: one recording, transcribed locally, three to five moments, drafted through content-engine, family-social, sb-carousel, talking-head-video and evidence-reveal, checked by founder-voice-review, put on the Post Desk marked READY FOR REVIEW, then stops. Client details in `brand.md` and `voice.md` so it can be reused. Each correction is asked "one off or forever?". Guarded by `scripts/check-make-my-week.mjs` in wiring. Plan item 3.

## 15 December 2026: the bad night's steps are behind no limit, and there is a demo family
- Justin, after the deep review of the app: "yes build both".
- The safety floor: a parent out of chats, at the member ceiling or past their free days still gets the fixed words (crisis line, the ten minutes of Something happened, the CEOP line). No model, no count, nothing saved. The one reason: they are fixed words that cost nothing, and the route already said so for the image gate.
- The Something happened tile also shows on the limit screen once a chat has started.
- The demo family: `npm run demo-family` prints SQL that writes one made up three week story (two stars, four, five and sorted, a stamp, one Tell my grown up alert) into ONE named account, and takes it back. Never on a real family, never shown as a real result.
- Not done: a lapsed parent is still sent to the upgrade page before the chat, so the floor has no button for them yet.
- Plan: plans/2026-12-15-safety-floor-and-demo-family-plan.md.

## 15 December 2026: question 1 says what this is before it asks the age

About 1,700 visits opened on the stage check in thirty days and about 470
tapped an age. The first screen never said what Guided Childhood is or what the
three questions buy. It now opens with the one line story and the three things
the result shows (stage, words, plan). No landing page yet: that waits for paid
ads. Question 2 loses four in five and needs its own look. Plan:
plans/2026-12-15-stage-check-promise-plan.md.

## 15 December 2026: guides week 2, five more full answers

Justin pressed Request indexing on the first five and asked for the next five
the same day. Rewritten in the same shape (PR 2011 named them, the copy is in the PR after it): Robux spending, stopping
a game, a stranger's message, upsetting content, getting round the controls.
Each shows one script in full, read from the scripts table. No Search Console
order exists yet (no guide had been shown at all, data to 12 December), so the
five were chosen as week 1 was: the questions parents type most, each with a
script that answers its heading. Every figure went through the citation
verifier before the push. Nine short guides remain, for weeks 3 and 4.

## 15 December 2026: the homepage hero shows the app in use

A 19 second silent loop replaces the family photo in the hero: four real app
recordings (ask DiGi, the words, the child's timer, the check in to Sorted) in
generated hands with no faces, which Justin chose ("ai hands is ok"). Labelled
"An example family. Real app screens." on every frame. No reviews invented, no
face shown. Plan: plans/2026-12-15-hero-film-plan.md.

## 15 December 2026: The Phone Is Not The Worry series cleared for booking, without the interview

ChatGPT held the whole series on 14 December. Every figure was read at source
again and the six LinkedIn posts, the family captions and carousels B, C and D
were corrected and saved in Drive under CLAUDE REVIEWED (18 documents). Post 1
no longer reviews the Triggernometry interview: nobody has read a transcript,
so it uses the episode title only. Carousel A, short S1, the clip shorts, the
newsletter and the quote cards stay on hold. Wording and what was removed:
research/2026-12-14-phone-is-not-the-worry/05-verification-15-dec.md.

## 15 December 2026: the ban date is 26 May 2027 everywhere, and the school LinkedIn choices

- Justin: "yes go ahead with all four". The schools checklist (two live rows), nine parent surfaces, a parent script and DiGi's forecast now give 26 May 2027 instead of spring 2027. Nothing calls it law: the draft regulations are affirmative and neither House has approved them (facts F5 to F10). Discord is off the outside the ban list. Before and after: content/campaigns/2026-12-08-ban-date/live-text-fixes-2026-12-15.md. Left for Justin: the KS4 readiness lesson, and whether to retire the old static pages in public/ (their ban lines are fixed).
- The 22 December school reminder (28 schools) moves to Wednesday 6 January, 09:30: schools break up on 18 December. Its "Two weeks ago" now reads "Before Christmas", and the reminder template says 35 lessons, not 34.
- The optional LinkedIn touches (unasked follow up, cold InMail) stay off; look again from 2 February 2027.
- The privacy notice draft (content/campaigns/school-linkedin/privacy-notice-draft.md) covers LinkedIn and two older gaps: emails we send first, and open and click tracking on the 24 school journey emails. Not live until Justin approves; he also chooses whether tracking goes off. PR 2017.
- After three independent reviews, the ban guide, the workarounds page, all 46 app answers (now tested), the schools guide, DiGi (context and hard rules) and one parent script add "once Parliament approves"; elsewhere the date stands alone, and nothing calls the ban law (the explanatory memorandum: draft affirmative, to be made in March 2027), the schools guide quotes the DfE schools guidance of 8 December (schools do not monitor pupils' use), and the C3 and OFSTED-03 toolkit labels match the toolkit. The four January Readiness Papers still say March: Justin's call.

## 15 December 2026: the hero film is recut as problem, solution, system

- Justin asked for moving hands, a zoom onto the key line, the Passport stamped
  and a lesson running. The film now runs in three labelled parts: the problem
  (the parent's own words), the solution (the words to say, the child's timer),
  the system (the check in, a lesson, the Passport).
- Hands are generated clips with the real recordings keyed in; every screen is
  the real app with the film family's made up data.
- Same files in public/hero-film, so the homepage code is unchanged.
- Build: videos/2026-12-15-hero-film/build2.sh.

## 15 December 2026: the script deck reads as short lines, and the film has music

- Justin found the script card wordy. In the deck, "Say this" is now one line
  per sentence with the stage direction as a small "When" line, "Not this" is
  split at "Or", "Why it works" leads with one sentence and keeps the evidence
  behind "Read the research", and "Tonight" is numbered steps. No words in the
  scripts table change (lib/scripts/chunks.ts).
- The hero film is recut with that card, the check in being tapped, and a
  generated instrumental. The homepage plays it muted with a sound button.
- Still paragraphs: ScriptReader, MomentCard, the fridge card.

## 15 December 2026: five figures corrected at the source, two removed (migration 435)

- The citation check for PR 2013 found figures in `lib/content/device-issues.ts`, `agreement-clauses.ts`, `lib/digi/horizons.ts` and the database that named no group, no year or the wrong report. Each line now says who and when, and each source constant points at the report the figure is in.
- Removed, not softened: 69 percent of 8 to 11s gaming online (Ofcom's 2022 report, 2021 fieldwork), 97 percent of 8 to 17s playing online (not in the report it was credited to), and the 32 percent regret figure credited to 5Rights (it is Ofcom's).
- Migration 435 corrects script 9651 and one `expert_knowledge` row. Written, not applied: it waits for Justin's yes.
- `scripts/check-device-issues.mjs` section E holds the old wordings out. Ofcom and NSPCC refuse automated reads, so four details still want a human look at the PDFs; they are listed in PR 2014.

### 15 December 2026: Monday AI gaps loop, first run
Three gap questions from the 15 December engines check: r5 earn screen time by jobs (/kids-app, PR 2023), r4 first phone (/guides/new-phone-for-christmas, PR 2021), r2 what to say (/scripts, PR 2022). The five guides for a7 to a10 were already rewritten in PR 1999 today, so the guide slot went to the Christmas phone guide. Posts GDC-108 to 110 plus three family Facebook pieces and VIDEOS TO MAKE 15 December 2026 are in Drive, each held until its page merges. Claude engine row not run: no ANTHROPIC_API_KEY in the environment.

## 15 December 2026: 435 applied (it had merged but never run); 432 recorded

- 435 merged at 11:20 today and was never applied. Script 9651 still told parents "97 percent of 8 to 17 year olds play games online", a figure not in the report it credited, and DiGi's knowledge row named the wrong report. Applied as one transaction that would have rolled back unless the new wording landed and every trace of the 97 percent line was gone: now 0 in scripts and 0 in the knowledge bank. The knowledge row's embedding is null by design until the 06:40 sweep.
- 432 was already live (both corrected sentences in script 9671, neither old one left); only its ledger row was missing.
- 433 and 434 checked by object, not by row: the 1.4 slides hold none of the old wording, and `digi_casebook` exists with RLS and its match function.
- Repo and ledger now agree to 435.

## 15 December 2026: guides week 3, five more full answers (PR 2032)

- Justin pressed Request indexing on the second five and asked for the next: angry after screens, video after video, the class WhatsApp group, sneaking the phone, the teenage battle. Fifteen of 19 are now full answers. Four left for week 4.
- Every figure went through the citation verifier first. Two corrections worth knowing: the Radesky study never counted autoplay, so the guide says so, and Ofcom's WhatsApp figure is 52 percent of 8 to 12s (no 8 to 11 figure exists).
- The same check corrected three older lines: "one switch in most video apps" on the meltdown guide, and two lines in `device-issues.ts`.
- Stattin and Kerr, Hawk and Smetana were confirmed from abstracts only.
- After the merge the teenage guide showed no script: its script id was mistyped, and the local fixture carried the same typo so the browser check passed. Fixed in the PR after 2032. A guide's script ids are now checked against the scripts table by query before the push, never by eye.
## 15 December 2026: short lines carried to the reader, the moment card and the fridge card

- Justin: "carry it to the other three script screens". `components/scripts/ScriptLines.tsx` (SayLines, NotLines, StepLines) is the one split now used by ScriptReader, MomentCard and the printed ScriptFridgeCard, on the same helper as the deck.
- Layout only: a script's words still come from the table, broken where a sentence ends. The reader keeps Why it works behind its tap, with the first sentence in bold when open.
- The fridge card still prints on one side of A4 (checked with the longest card). Fixture: /ref-script-reader.

## 15 December 2026: homepage hero rebuilt around the film; Inside cards

- Justin, with the Pillow Fit page as reference: the film fills the right of the hero, plays once and stops on the Passport, captions are live text. Chips, climbing friends and the passport badge left the hero; the proof line sits in a strip under it.
- Film cut 3 adds jobs ticked, stars on the way, screen time ready and the timer running (`videos/2026-12-15-hero-film/build3.sh`).
- New "Inside Guided Childhood" section: three cards, one real screen each. Stages show one outcome each at every width. The family photo is in the closing section.
- Plan: plans/2026-12-15-homepage-hero-inside-plan.md. PR 2031.

## 15 December 2026: stage check question 1 tidied; the save button names the check in

- Question 1 opens with one line of the problem, the promise, and three short ticks; the bubble box went. Each age button wears its stage colour (bands from `lib/children/age.ts`), with a five name key under the grid. Every age still sits on a phone's first screen.
- The result screen button now reads "Save Olga's plan and check in", because the first check in is what follows the save. PR 2031.

## 15 December 2026: hero film made a neat window, with notification pop ups

- Justin: the film "takes up too much screen" and he liked the banners that pop over the film on the Pillow Fit page. The film is now a rounded window about 470 wide beside the headline.
- Three banners pop in over it, in step with the film. Each is a push the app really sends, in its real words (script week, job waiting for a yes, all five done). Change the wording in those routes and change `NOTES` in `components/marketing/HeroFilm.tsx`.

## 15 December 2026: hero type smaller on phones

- Justin's iPhone screenshot: the hero copy alone filled the screen and the film sat under the fold. Under 600 wide the headline is two lines, the sub line is body size, the button is full width, and the film starts on the first screen of a large iPhone.
- The brand word in the nav now hides under 520 wide (was 430), because at 440 it pushed Get Started off the edge.

## 15 December 2026: the hero film opens on the family photo; Planet Friends are back

- Justin asked whether the first homepage was better than the film. The film explains the product but has no faces, so it now opens on the family on the grass photo for about two seconds ("More of this, less of the fight"), and three Planet Friends peek over the window.
- To settle film against the old hero properly, compare `home-hero` taps per homepage visit before and after 15 December in PostHog, after a week of traffic.

## 15 December 2026: hero film cut 4, glass checks, "What parents ask most"

- Justin asked for the hand to really press the buttons, glass pop ups showing what DiGi checks, and the settings, jobs and timer in the film. Cut 4 (`videos/2026-12-15-hero-film/build4.sh`) does that with three real presses.
- The glass ticks use DiGi's own thinking lines (`ThinkingReassurance.tsx`), nothing new claimed. Reword there first.
- New homepage section `#asked`: the four questions parents ask most, each linked to the page that answers it. The count is ours from Mumsnet (`content/seo/question-bank.md`, 14 Dec); Reddit could not be read from the session.
- Not done: a DiGi answer to "what age for social media" inside the film.
- Later the same evening, Justin asked for a real lesson with its curriculum mapping shown. The lesson shot is now the real Builder lesson "Why stopping feels hard, and how to win at it" with its KS2 and Education for a Connected World chips, and the child answers its check.

## 15 December 2026: hero type smaller again on phones

- Justin sent Good Inside on the same iPhone: still too big beside it. Under 600 wide the headline is now about 28px (was 34), the sub line 15px, the small print 13px and the button slimmer. Desktop is unchanged.

## 15 December 2026: the open lesson is a sample, then the path

- Justin: the lessons on the homepage should be a sample, then a set pathway to continue. The stage cards now say "Try a sample lesson", and each `/try` page ends on that stage's real lessons in curriculum order with the sample marked, the Passport stamp and the stage check (`components/marketing/SamplePath.tsx`).
- The sample is still one whole lesson per stage and still indexed; only the framing and the ending changed.
- Later the same evening Justin asked how the sample gives "just a bit". This replaces the 26 November whole lesson: `/try` now sends only the starter slides and the first stretch of teaching, up to the first quick check (`sampleSlides` in `lib/content/try-lessons.ts`), then one closing slide. One parent note stays open; the rest are named as coming with the full lesson.

## 15 December 2026: the whole homepage matches the hero on a phone
Justin: "give the whole homepage a size check to match". Under 600px the
homepage steps its type tokens down one notch (body 15px, lead 16px), section
headings to 25px, card headings 17px, buttons slimmer but still 44px to tap,
sections 44px top and bottom. Fields stay 16px so iOS does not zoom. Desktop
unchanged. One rule block in app/globals.css, no inline style edits. PR 2038.

## 15 December 2026: the DiGi pop up becomes Meet DiGi
Justin asked whether the homepage DiGi pop up was worth keeping. It waited five
minutes and 5 of 349 homepage visits in thirty days lasted that long, so nobody
saw it; it also drew a flat star, not the approved DiGi. Kept, rebuilt: comes up
once per visit after "What parents ask most", the real star, three lines on how
DiGi differs from a usual chatbot (each one checked against the route), one
button to the stage check tracked as home-digi-greeter. Remove it if the taps
do not come.

## 15 December 2026: the sample ends as a sample
Justin opened a homepage lesson on his phone and it ended on the teacher's
screen ("worksheet verdicts... printed pack"). On /try the last screen now says
"That is the sample", that the whole lesson and every one after it up to 16 is
in the app, and leads to the stage check. The homepage keeps the sample only;
whole lessons live in the app.

## 15 December 2026: one sample on the homepage, the rest is short text
Justin: "one sample of a bit of the lesson and other ones just short text to
show what's covered". The stage cards list three lesson titles each and carry
no button. One "Try a sample lesson" button under the row opens the first part
of the Builder lesson (ks2-06). The other /try pages still exist for old links.

## 15 December 2026: homepage after four expert reviews
Four agents scored the homepage 5 to 6.5. Adopted through the feedback filter:
hero sub names the nightly fight, founder badge to pricing, Ask DiGi up to
second, school and homework off the homepage, phone heads left aligned and the
page cut from 27 screens to 22, pricing heading and one button label. Parked
and declined points are in plans/2026-12-15-homepage-four-reviews-plan.md.

## 15 December 2026: two real screens on the homepage

- Justin: "Say yes if you recommend". Recommended, built: the real stage check result sits under the proof line, and the real settings walk (step 4 of 13) sits in the safe settings section.
- Reason: every button asks for the stage check and the page never showed what comes back. Both were the top parked items from the four reviews.
- Captures use the example child Ava through `?name=` on `/ref-reveal` and `/dev/setup-walk`; recapture from there when either screen changes.

## 16 December 2026: hero film, fifth cut

- Justin: open on the check in that remembers, follow the worry until it drops off the list, show the daily path, end on how children learn social media.
- Built with `videos/2026-12-15-hero-film/build5.sh`, about 42 seconds. New real screens: the follow up check in, the path on Home, the day's tick. Captions in `HeroFilm.tsx` follow its join.
- `/ref-today-path` and `/ref-day-tick` take `?name=` for the example child.
- Same day, Justin on the goal: the law holds social media until 16, so on that day they are fully ready, with a Passport that shows they were taught and prepared, no cliff edge. The film's last two captions now say exactly that over the Passport cover. This is the line every film and page ends on.
- Sixth cut, same day: Justin asked for an Apple level finish. Every loose screen is now a white card on cream that lands, drifts and leaves on eased curves, cuts sit on a half second grid, chapters change with a slide (`build6.sh`, `make-card.py`). The Passport caption says what it records, "what they have learned", never an outcome promised for a child.
- Seventh cut, same day: Justin asked for Apple's own demo films as the reference. Three Apple Pay how to films from apple.com were studied frame by frame (YouTube blocks downloads here). Taken as structure only: the canvas travels between beats instead of dissolving, a three panel recap ("Check in. Fix it. Learn.") before the Passport, and accent colour on the key words of each caption (`build7.sh`, README "Seventh cut"). Their twenty second length is not taken yet; that means dropping shots and is Justin's call.
- Eighth cut, same day: Justin loves "Check in. Fix it. Learn." and asked for a first screen that grips. The film now opens on "Screens off. Same fight, every single day." answered by the three panels, and closes on the same three (`build8.sh`). The check in screen in the hand is recut so it sits square in the phone. "Check in. Fix it. Learn." is approved as the three word system and can lead other films and pages.
- Ninth cut, same day: Justin asked for the path straight after the opening, each part opened from its stop on the path, lessons shown by class, and the small passport flicking open page by page at the end with the years. Built as `build9.sh`, 56 seconds. The closing passport is the real `PassportMini` with all five pages stamped, as the goal; the years in the captions are the ones the passport page shows. `/dev/lessons-filter` and `/dev/passport-howto` take `?name=` for the example child.
- Tenth cut, same day: Justin asked for the ending to be the call to action, then for the site's colours and glass notifications with the real platform marks, ticked. Built: four glass notifications (WhatsApp, Instagram, Roblox, Facebook, each ticked for secure settings done or taught what to watch out for), then "Check your child's stage" (`make-fin.mjs`, `build10.sh`, 66 seconds). The marks were Justin's ask; the ticks say what a family did, never "safe". The ended film is a link to the stage check, counted as `home-film-cta`. Last pass: it opens on the real homepage in a hand with the thumb pressing Find my child's stage; a squiggle under the headline was tried and dropped at his word. Then, on his notes: the three panels in the site's pastel stage colours, close ups as the phone itself zoomed in with a slow push, and the thumb at filmed speed with no frozen hold.
- Opening, same day: Justin brought a reel that opens logo, what it does, a grid of objects, and asked for the same with the apps we help on. Structure taken, message ours (`make-intro.mjs`): our logo, "Guided Childhood gets your child ready for social media by 16", then a grid of the 21 apps we have a guide for. Homepage film 70.5 seconds, advert 44.
- Advert cut, same day, at Justin's ask: `build-ad.sh` makes a 42 second vertical cut with the captions baked in and the hook word for word, packed in `content/packs/2026-12-16-hero-film-ad/`. Not posted, not loaded, no spend; its link code `film-ad` is not in the links table yet.
## 16 December 2026: guides week 4, the last four full answers (PR 2044)

- Justin: "start the last four guides". Group chat turned nasty, phone and homework, phones at the dinner table, and the AI chatbot friend now carry the full answer, each with one script from the database. All 19 short guides are done.
- Script ids were read from the scripts table by query and the local fixture was built from that query, per the week 3 rule.
- The citation check corrected two lines at source in `device-issues.ts`: the Ofcom 23 percent counts nasty or hurtful treatment online or off (88 percent of those said online), and is from the 2025 to 2026 Children and Parents report; the 39 and 84 percent were Ofcom 2022 and are gone. Ofcom's one in ten is one in ten AI users, not of all 8 to 17s.
- No Ofcom figure on being removed from a group chat exists; the guide uses the 33 percent added to a group without an invitation instead.
- Ahrefs' failed crawl on 14 December was its free monthly credits running out (Justin's screenshot), nothing on the site. No spend.

