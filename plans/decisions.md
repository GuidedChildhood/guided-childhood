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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-25 | 208 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-12-12 · 12 December 2026: cold school emails stay on Mailchimp for now; a Sales Navigator pack for Justin to run by hand · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: Quests suggests what to add and why; free week back moves to the first win back · `plans/decisions-archive/2026-12.md`
- 2026-12-12 · 12 December 2026: the plan is ready screen leads with their answers, the RSHE promise and the road to 16 · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 2026-12-14, animated 1.4 made fully animated and checked against the lesson data · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 2026-12-14, the 1.4 slides say what the film says (migration 433) · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 14 December 2026: the account step asks for the email alone first; the share names the class WhatsApp group · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 14 December 2026: weekly search, the ban question on every app page · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 14 December 2026: search audit, the small fixes; the guides rewrite waits for Justin · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 2026-12-14, the weekly lesson film series is planned, 1.4 leads it · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 14 December 2026: guides become full answers, five a week; one script shown in full · `plans/decisions-archive/2026-12.md`
- 2026-12-14 · 14 December 2026: the AI visibility checker asks the real engines · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the series song is "Ready, steady, DiGi" (song B) · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: YouTube growth is checked weekly, judged at 100 views · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the DiGi Casebook, approved model answers (DiGi plan week 3) · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the weekly digest's counts agree, and a long page gets a way through · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the AI check leads the content loop every Monday · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: AI visibility checker, first live proof, two engines still blocked · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: Make my week chains the content skills and stops at the Post Desk · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the bad night's steps are behind no limit, and there is a demo family · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: question 1 says what this is before it asks the age · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: guides week 2, five more full answers · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the homepage hero shows the app in use · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: The Phone Is Not The Worry series cleared for booking, without the interview · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the ban date is 26 May 2027 everywhere, and the school LinkedIn choices · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the hero film is recut as problem, solution, system · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the script deck reads as short lines, and the film has music · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: five figures corrected at the source, two removed (migration 435) · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: 435 applied (it had merged but never run); 432 recorded · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: guides week 3, five more full answers (PR 2032) · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: short lines carried to the reader, the moment card and the fridge card · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: homepage hero rebuilt around the film; Inside cards · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: stage check question 1 tidied; the save button names the check in · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: hero film made a neat window, with notification pop ups · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: hero type smaller on phones · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the hero film opens on the family photo; Planet Friends are back · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: hero film cut 4, glass checks, "What parents ask most" · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: hero type smaller again on phones · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the open lesson is a sample, then the path · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the whole homepage matches the hero on a phone · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the DiGi pop up becomes Meet DiGi · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: the sample ends as a sample · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: one sample on the homepage, the rest is short text · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: homepage after four expert reviews · `plans/decisions-archive/2026-12.md`
- 2026-12-15 · 15 December 2026: two real screens on the homepage · `plans/decisions-archive/2026-12.md`
- 2026-12-16 · 16 December 2026: hero film, fifth cut · `plans/decisions-archive/2026-12.md`
- 2026-12-16 · 16 December 2026: guides week 4, the last four full answers (PR 2044) · `plans/decisions-archive/2026-12.md`
- 2026-12-16 · 16 December 2026: hero film cover and varied camera · `plans/decisions-archive/2026-12.md`
- 2026-12-16 · 16 December 2026: the hero film advert as a post on each platform · `plans/decisions-archive/2026-12.md`
- 2026-12-16 · 16 December 2026: LinkedIn recovery, own words on Justin's profile · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: LinkedIn recovery, Justin's decisions · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: short form recovery (Instagram, TikTok, Facebook, Shorts, Pinterest) · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: recovery posts drafted by the engine · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: a check for repeats across the queue · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: the one line story, each step and ten minutes at a time · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: no voice notes, four engine drafts fill the story slots · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: design guard upgraded from two outside skills · `plans/decisions-archive/2026-12.md`
- 2026-12-17 · 17 December 2026: hero film re-cut to the homepage as it is now (PR 2064) · `plans/decisions-archive/2026-12.md`
- 2026-12-18 · 18 December 2026: the news sweep, GDC 131 to 136 and Sunday's newsletter · `plans/decisions-archive/2026-12.md`
- 2026-12-19 · 19 December 2026: the stage check's lost button, and Opal style onboarding (PR 2075) · `plans/decisions-archive/2026-12.md`
- 2026-12-19 · 19 December 2026: the felt cost flow goes to half of stage check visits (PR 2076) · `plans/decisions-archive/2026-12.md`
- 2026-12-20 · 20 December 2026: Planet Friends research shorts, the pilot and five more (PR 2078) · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: schedules and tokens review, and `npm run token-audit` · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the balance report's sources brought up to date (PR 2087) · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: AAP and RCPCH corrected on the other surfaces (PR 2091) · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: weekly ad loop, nothing ran for a fourth week · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the 23 Jan balance film leaves the sources panel out · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: most stage check traffic was automated, and DiGi hit the API spend limit · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the search review's seven small fixes (PR 2092) · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: a handed off question two reaches PostHog on its first tap · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: a LinkedIn comment log, filled by the comment helper session · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: a GitHub job clears decisions log conflicts by itself · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: Planet Friends research shorts, the second five, in the Opal shape (PR 2099) · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the weekly news sweep, and what goes straight to ChatGPT · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the 97 percent taken out of the 6 September briefing · `plans/decisions-archive/2026-12.md`
- 2026-12-21 · 21 December 2026: the decisions log fixer handles stacked PRs and stops leaving empty failed runs · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: films use real footage, nothing generated · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the right viewers system, reach that brings parents and schools · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: How algorithms work free until 12 February, and the pilots become one West Country group · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: three additions to the weekly AI check, and the six search films go in as drafts · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026, the eleven Planet Friends YouTube films are not ready · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: tonight's words, one check in, then the offer (trial stays four days) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 2026-12-22, the AI look goes, in the films and in the app · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: script service, help before words · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: 130 script edits live, 97 wait for a specialist · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026, Claude books the posts, and settings tutorials start · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: seven films for the pages Google shows most, and a solutions list · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: sensitive script words without a clinician · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the closed Papyrus line, out of the KS4 lesson · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: one engine, a morning question, and the quotes come down · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the promise button, words approved and built (plan in PR 2125, code in the PR after it) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: yes to the seven search films and the promise button idea · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: script service, the right words for the moment and the age · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the emails and alerts say only what the app then does · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: three homework scripts open to trials (migration 439, applied) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the first page asks one thing · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: DiGi Day 6, version C scored and held back · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: /join folds into the home page, LinkedIn is left alone · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the lock on the paid columns is back (migration 440, applied) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: onboarding gives before it asks · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the founding parents test (migration 441, applied) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: DiGi asks which apps, then alerts (migration 443, not applied yet) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the safety reviewer follows the calibrated yes ruling · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: the founding parents test (migration 441, not applied yet) · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026, the worries a parent picks are the ones we ask about · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 2026-12-22, one note a week for parents who are interested but have not joined · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 2026-12-22, an old card stops silencing DiGi after seven days · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026, a password never becomes a name, and Tonight says why and how · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026, the next step flashes, a script stays until it is solved, and Jobs has a first visit · `plans/decisions-archive/2026-12.md`
- 2026-12-22 · 22 December 2026: LinkedIn sign ups come from the profile, so the posts stay as they are · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026: the Wednesday news sweep, the first under the standing approval · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026, we lead with the first phone, and no pivot · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026, our stages wait for the same ages the advice will · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026, the LinkedIn profile, and four percentages retired · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026, two newsletters corrected, and the data tool behind them is not safe to link · `plans/decisions-archive/2026-12.md`
- 2026-12-23 · 23 December 2026, the first phone campaign · `plans/decisions-archive/2026-12.md`
- 2026-12-24 · 24 December 2026, no double bookings, and Justin's personal Facebook · `plans/decisions-archive/2026-12.md`
- 2026-12-24 · 24 December 2026: the 30 Jan star chart film (PR 2147) · `plans/decisions-archive/2026-12.md`
- 2026-12-24 · 24 December 2026, copying the phone shaped box post, and what YouTube is for · `plans/decisions-archive/2026-12.md`
- 2026-12-24 · 24 December 2026, the school half page and the Safer Internet Day email · `plans/decisions-archive/2026-12.md`
- 2026-12-25 · 25 December 2026, every repeated job has a skill, and Claude can see them all · `plans/decisions-archive/2026-12.md`

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 26 December 2026: every short film starts with an outlier check; parent films with real people

Justin, after a video on making shorts with Claude, weighed through the feedback filter. Adopted: before a brief, find three films on the problem that beat their own channel's usual views five times over, write one format sheet, borrow the shape and never the message (`.claude/skills/product-shorts/outlier-check.md`). Declined: picking topics by ad revenue, and generated people, scenes or voices, which the 22 December decision already rules out. He confirmed new films are for parents, with real people using the app, not cartoons. Already ours: proof led topics, storyboards, batching.
- Same day, the hold becomes a revenue gate: the scheduled model jobs stay held until Stripe MRR reaches £5,000 (daily /api/cron/mrr-check, one email to Justin when first reached), then each runs at most once a month. The three parent facing jobs wait too. DiGi test runs default to about 50 replies, not 200. PR 2159.
- Same day: the three DiGi jobs families receive (weekly review, DiGi's word, step in note) are never held and keep their schedule; only behind the scenes model jobs wait for £5,000 MRR. PR 2159.

## 26 December 2026: the acted trial, AI actors in a separate engine

Justin: "Let's do it as a trial and new engine not the existing one so we do not break anything." AI actors may act out a top parent worry, in `videos/2026-12-26-acted-trial` only. The 22 December rule stays everywhere else. Fixed: never an actor as a parent who used the app, "Acted scene, made with AI" on screen plus the platform label, no generated child's face, real app screens for the answer, the stage check at the end. Film 1 is the first phone worry, judged against the 9 January film on stage checks per thousand views.

## 26 December 2026: YouTube blocked a Short over the Pixabay track; long Shorts move to our own music

YouTube blocked "She's 10 and asks for a phone every single day" (yt-first-phone, 63.5s). Content ID claims our Pixabay track (music-leberch) as "Crossroads" by LowMile, owner We Are Era Music AB, and the notice says the film is over the length the owner allows. yt-youtube-alone is the same length on the same track, and was a YouTube draft for 28 December. Both cuts now point at music-ren-style-66. The finished files still need a fresh render on the Mac, where the screen recordings live. The track is in 59 cuts: no new film uses it, and any YouTube film over a minute is recut first.

## 26 December 2026: one public name, Guided Childhood, and one sentence for it

Justin: "guided childhood yes", to the name and to the 30 day AI search plan. Assistants cited us 0 times in 39 questions for four weeks; the pages pass, the brand is unknown and was described three ways under two names. The sentence now lives once in `lib/content/brand.ts` and the Organization data, the home page and /llms.txt all print it. Guided Digital Childhood stays as the company's registered name and is given to engines as another name for the same brand. The agreement and printables pages open by saying what they are, with the name in it. No new pages. Plan: `plans/week-of-2026-12-21-ai-search-30-day-plan.md`.

## 26 December 2026: the guards run once a night, not on every push, while minutes cost money

Justin: "keep close to free until we hit the 2000", then "stay at 0" as schools is not live. The repo is going private (it holds school contact lists) and a private repo pays for GitHub's minutes: about 50,000 in the last 30 days against a free 2,000. So the quick guards run once a night as one job, the parent app browser check on Mondays, the school slide check only from the Run workflow button until a school signs, Typecheck skips drafts, the Bing ping is daily only, and the decisions log merge runs after a merge to main only. `npm run guards` is the check before a merge, run by the session. About 950 minutes a month. This overrides "guards on every push" until revenue covers it. Plan: plans/2026-12-26-free-checks-plan.md. PR 2166.

## 26 December 2026: contact lists live in Drive, not in the repo

Justin chose to keep the repo public until there are 10 paying customers, so the three files that name people came out now: the two school lists in the October pilot pack and the December local list. They are in his private Drive folder "Guided Childhood private contact lists (moved out of GitHub 26 Dec 2026)", shared with nobody, and the old paths hold a pointer. Older copies stay in the git history until the repo goes private; rewriting history was weighed and left. From here a list of people is kept in Drive and pointed to. PR 2167.

## 26 December 2026: the checks switch themselves on whether the repo is private

Justin: wait for 10 paying customers before going private, and run the checks on every change until then, as public minutes are free. So nothing is switched by hand: every job in wiring, typecheck, indexnow and the decisions merge asks `github.event.repository.private`. Public, they run on every push and pull request as before. Private, they fall to the lean set of PR 2166 (about 950 minutes a month) the moment the visibility changes. `npm run guards` before a merge stays either way. PR 2167.

## 27 December 2026: the RCPCH entry stays on the schools philosophy page

Justin: "Keep RCPCH entry". It stays as PR 2087 left it, in the past tense and saying the College archived that guidance in 2026 and does not currently endorse resources on screen time. It is history a school reader may still look for, told as history. It stays off the parent balance report, where only current sources are listed. Re-read both when the UK advice for ages 5 to 18 lands.
## 27 December 2026: the "too soft" episode, six posts, no clinician named

Justin asked for posts with our view on The Diary Of A CEO episode of 24 December. Weighed in `content/packs/2026-12-27-too-soft-episode/README.md`: GDC 156 to 159 and two for Facebook, each on a study we read, none quoting the episode, which nobody here has watched. The 29 July rule holds, so no clinician is named. 157 waits for Justin.
Found on the way: our notes said praise raises motivation. For children the same 1999 review found no clear rise, so that line is corrected.

## 27 December 2026: 30 cleared posts booked straight into Metricool

Justin: "Yes check for duplicate." Claude booked them to 4 March and read the planner back, one of each. GDC 141 was booked while on hold and is back to a draft with publishing off. Lesson: read the document's current title in Drive on the day, not the list made earlier.

## 28 December 2026: the Sunday review had been stock text, not DiGi

The health sweep found six of the eight newest weekly reviews were the built in template, four from before the spend limit. The cap of 700 tokens left the model no room to think and write, the fault DiGi's word already had. Now 6000, and a Sunday when DiGi wrote none of them is a failed run with its reason. Seen in passing, not changed: other calls on the same model with caps of 160 to 800, such as the Sunday plan and homework help.
## 28 December 2026: one search playbook, and a monthly loop that proposes changes to it

Justin: "lets build a skill loop that knows every seo tactic and updates if we think good idea but not break any seo rules." `.claude/skills/seo-playbook/` holds every tactic as USE, CARE or NEVER with Google's or Bing's own page as the source. The Monday session checks its fixes against it, and on the first Monday of the month reads the official pages again and proposes changes. Nothing in the list changes without his yes, except a tactic that a source moves to NEVER. No new schedule, no site change. The first read found six points (FAQ rich results gone since May, llms.txt not needed by Google, the forty page box needs care) (changelog.md). Justin said yes to all six the same day; the search lens no longer scores llms.txt or FAQ data.
## 28 December 2026: Google is back, and app pages now link to every guide

Shown 16,764 times and clicked 34 in the week to 25 December, from 2,247 and 5. It began eight days after the age pages were cut to one per band. Google has still shown only 3 of our 24 guides, so each app page links to three, spread by `lib/app-safety/page-guides.ts`, plus the ban guide; Christmas guides only fill a gap. Fortnite pages under 12 answer "can a 10 year old play Fortnite", the way parents type it. Still cited in 0 AI answers. Plan: `plans/seo/2026-12-28-plan.md`.
## 28 December 2026: weekly ad loop, nothing ran, and DiGi must be checked before the 4 January test

- No paid advert ran and no ad code began a stage check, so no verdicts and no new hooks: the three round 3 cards are the £30 page test Justin approved for 4 January.
- The founder card shows the Snapchat script as it read before migration 436 reworded it. A corrected card is made and gated, not loaded: it waits on Justin's "load the founder card". When a script changes, any card showing it needs a fresh capture.
- DiGi was still refused on 25 December ("regain access on 2027-01-01"), after the limit was said to be raised on 22 December. Nothing is switched on until DiGi replies on the day. Detail in content/ads/results-log.md.

## 28 December 2026: four small fixes from the Ahrefs audit, and what was left alone

Justin chose "Build all four" from the audit of 28 December (project covers www and schools; most of its counts were schools pages).
- School teach pages name one canonical address, so `?slide=N` stops reading as 67 thin pages. Every schools page now carries og:url from the layout.
- App pages describe the app as a CreativeWork with additionalType SoftwareApplication: typed as software, Google's check wants a star rating we will not invent.
- The ban workarounds title is under 60 characters.
- Left alone: the nine "too short" descriptions. Each is a whole true sentence and five are one or two characters under Ahrefs' line; padding them means a cut sentence or a new claim. The noindex, nofollow and redirect counts are the script pages (PR 2092) and the locked lessons, by design.
## 28 December 2026: both engines hold what is working, and the look has to vary

Justin: make sure ChatGPT's engine and ours both know what is working, and don't always use the same look. The rule is section 7 of `content/analytics/chatgpt-engine-rules.md` and `visual.variety` in the config: keep the idea (named app or game, the child's age, its own rating), rotate six looks, never the same one twice running on a network, crinkled paper at most two in seven days. The paper stops being the default because the subject looks stronger: three named app or game Reels had a median of 1,306 views, five other paper Reels 219. Small groups, so a lead.
The booked January run is 13 paper Reels of 17 and stays as it is; no new paper Reel on Instagram before 4 February. His 27 December Paper, Editorial, Evidence mix reached us only as a line in ChatGPT's status, so his own words win where they differ.

## 28 December 2026: the site says where we are, and the first live engine check

Justin: "location yes". With engine keys saved, ChatGPT named us for the first time (1 of 20, Perplexity 1 named and 3 cited) and said we were "based in Bath". No page of ours said a place, so `lib/content/brand.ts` now gives Winscombe, North Somerset, to the Organization data and `/llms.txt`. Town and county only. Log: `content/seo/ai-visibility/2026-12-28-engines.md`.

## 31 December 2026, the hero film waits for a tap on a phone

It started on its own, ran 70 seconds and filled the screen under the button.
Stacked under the words it is now a short card, Watch how it works, that plays
when tapped and opens to full size without the pop ups. The wide layout is
unchanged. Judge it on 100 real phone visits against 6 in 43 going on to the
stage check. Plan: plans/2026-12-31-hero-on-phone-plan.md.

## 2026-12-31, the homepage headline says what we do

"Get your child ready for their first phone." replaces "From first tablet to
first phone.", with three ticks in place of the paragraph: safe
settings, what to say tonight, ten minute lessons. The old line named a journey
and never mentioned device set up. "Safe settings", never a promise of a safe
child. Page length waits for about 100 real phone visits.
Plan: plans/2026-12-31-hero-says-what-plan.md.

## 2027-01-01 Never ask twice is a step in the skills
Closing a session now saves every correction Justin made, repeats are logged and count as a Friday failure, replies start from `tools/comment-history.mjs`, and changed skills get the intern test. One reason: a rule only holds once it is written where the job reads it. Detail: plans/2027-01-01-never-ask-twice-plan.md.
## 2 January 2027, the welcome goes the moment setup finishes

The route written for this in September never sent one: the database refused its
"sent" row and the code read that as already sent, so every welcome waited for
the 08:00 run. It now writes with the service role, and a failed send is left
for that run. A parent who typed their email was sent their words at that step,
so their welcome still waits for the morning, never two in a minute. Google and
Apple sign ups hear straight away. No migration. `lib/email/welcome-now.ts`.

## 2 January 2027, the welcome email is rewritten around one evening

Their worry and its words, when to say them, his Saturday football story, one
button. The old one promised a child "safe online" by sixteen, which we never
do, and carried two buttons and five features. Evidence and limits in
`plans/2027-01-02-best-welcome-email.md`. No migration.

## 2 January 2027, the note to parents who stopped asks for nothing

The Families page note used to want three check ins, a call and a verdict on
paying. Now: words for tonight, one question, fourteen days with no strings.
Parents told "this is the last time I will ask" are not asked again. Justin
sends each from his own inbox. `plans/2027-01-02-ask-what-stopped-plan.md`.
Every answer a parent gives on /tell-us is also emailed to Justin, with Reply
going to the parent: he had never seen one (push and admin page only).
The Friday board now reads the answers: two parents with one reason make a task.

## 2 January 2027, the family phone plan is a two page PDF from the stage check

The result page and /free/phone-plan offer a plan with the child's first name
on it: a fridge sheet and a page of words for the grown up. Every line comes
from the stage content, nothing new is written. Built with @react-pdf/renderer
on the server, with no browser. The consent box is unticked and the plan goes
either way; only a tick enters nurture (source in migration 446, applied 2 January).
From 13 the sleep spot is chosen together. PR 2201.
  Redesigned the same day after laying it beside Sesame Workshop’s guide: page one is the
  family’s own promises (never the parent’s instructions), colour to the paper’s edge, and
  fillable on a phone. A new tick also lifts an old unsubscribe.
## 2 January 2027, the app sends that note itself

Justin: "Can you auto send this". Once ever, a week after the last "what stopped
you" ask, to a parent who never started. It keeps the one a week rule and the stop
link, and skips test addresses. `lib/founding-note-send.ts`. No migration.

## 2 January 2027, paying early keeps the free days

All three upgrade page buttons keep any free or founding test days left, and the
page prints the first payment date above them; once over it says taken today.
Limits still hold until that payment (14 August 2026 rule). The webhook copies
Stripe's trial end, so every screen names the real day. The reminder email goes
in the last two free days and names the plan's own price. An account already
paying cannot open a second subscription. No migration.
`plans/2027-01-02-upgrade-keeps-free-days-plan.md`.
## 2 January 2027, Justin is emailed when the API bill stops DiGi

Justin: warn him, and do not change what parents are told. When DiGi's chat is
refused for the spending limit, credit or the key, he gets one email, at most
every twelve hours. Parents keep the same "ask again" line. It comes after the
limit is hit; the early warning is still the Console alert only he can set.
`lib/ops/digi-refused.ts`, PR 2205. No migration.
## 2 January 2027: every new Instagram Reel goes out as a Trial Reel first

Justin asked the Instagram engine to do Trial Reels. Each new Reel is shown to people who do not follow us first, read after about 24 hours and decided at 72. It goes to followers only if average watch time and sends per reach both beat the median of our last ten Reels of a similar length. If not, the hook is rewritten and the losing version is never reposted. Metricool can book them (type TRIAL_REEL), so ChatGPT books and Claude never does. Instagram's 30 April 2026 rule on original work and its three ranking signals sit beside it. One source: `config/content-engine.json`, `shortForm.trialReels`. Booked posts and the January test do not move. The phone plan Reel (`content/packs/2027-01-02-phone-plan-reel`) is approved by Justin for 4 February or later. He answers the word PLAN himself.

## 2 January 2027, ten tonight sheets, one for each of parents' ten hardest screen moments

Two printed pages from the guide's own answer: the words and five steps in
front, one UK figure and the research on the back, with what it does not show
beside what it does. No "neuroscience fix" is claimed, because we found none
proven. Free with no email, then the stage check. `lib/problem-sheets`,
`/free/tonight-sheets`. Plan: `plans/2027-01-02-tonight-sheets-plan.md`. No
migration.
