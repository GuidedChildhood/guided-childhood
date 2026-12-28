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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-21 | 163 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 22 December 2026: films use real footage, nothing generated

Justin, after approving the Planet Friends batch: new films "can not look AI, so
make human". New conversion films use filmed hands and rooms, the live script
card, plain type and hard cuts: no generated pictures, people or voices. First
two in content/packs/2026-12-22-real-footage-films, not yet watched by him. The
five approved Planet Friends shorts are booked on YouTube, 22 to 30 December.

## 22 December 2026: the right viewers system, reach that brings parents and schools

- Justin asked how to reach 100,000 views from people who would sign up, and how to bring parents and schools together. One plan joins the routines we have: `plans/reach/2026-12-22-right-viewers-system.md`. New one page gate, `right-viewer-gate.md`; scoreboard in the Friday review, section 1e.
- The reason worth knowing: 100,000 on one post is about 1 in 40 even for accounts picked because they broke out, and 275,018 LinkedIn impressions brought 178 clicks. The winning advert reached UK adults at £2.85 a thousand with 2.0 stage checks a thousand, but none of its 20 checks made an account. So the page is tested before reach is bought or chased.
- Running experiments and bookings are untouched; the 45 shots start 10 February. Justin said yes on 22 December to the £30 page test, the free lesson and the West Country pilots, and has raised the DiGi limit. Switch on steps: `content/ads/2027-01-04-page-test.md`.

## 22 December 2026: How algorithms work free until 12 February, and the pilots become one West Country group

- Justin said yes to both. `ks2-06` opens to any school until 12 February for Safer Internet Day (Tuesday 9 February) and shuts by itself: the date sits in `shared/timed-lessons.ts`, the pages and the pack letter both say it, and the taster guard checks it opens and closes. One timed lesson at a time.
- All five pilot places are now for schools in the five areas, not two of them, with one short call each half term. Schools consult schools far more than suppliers, so five that know each other are worth more than five scattered. A school elsewhere can still ask, for the next round. The terms say the same.

## 22 December 2026: three additions to the weekly AI check, and the six search films go in as drafts

- Justin: "Yes" to the three ideas borrowed from two public GitHub search skills (nothing installed). The scout now asks nine comparison, trust and cost questions and flags a wrong answer about us; a weekly row in content/seo/brand-presence.md counts who else mentions us; the question miner lists up to five threads for Justin to answer in his own words, never with a drafted reply.
- The monthly real engine run keeps its same 20 questions, so its months stay comparable.
- The six films in youtube-search-pack.md are Metricool drafts, 27 December to 4 January; publishing waits for Justin's yes. The YouTube channel joins lib/content/brand-profiles.ts (footer, sameAs, /llms.txt), its address read from his connected account.

## 22 December 2026, the eleven Planet Friends YouTube films are not ready

Justin asked for a check on repeats, look, words and hooks. All eleven share one
layout, one track from the same second and one friend introduction, which is the
pattern YouTube's spam policy describes; five repeat a subject already on the
channel; the answer starts at 24 seconds when our Shorts hold people for 6 or
less. Three were made again for free, answer by 6 seconds, real screens, no AI
character or voice (Robux, group chat, bedroom phone). All stay drafts. The
other eight wait for Justin. Detail: `youtube-review.md` in the 19 December
Planet Friends pack, and `cuts/make-answer.py`. PR 2104.

## 22 December 2026: tonight's words, one check in, then the offer (trial stays four days)

- No family who joined after 15 November could reach the offer on day one: it waited for a first score, and since 17 September the day one check in page takes none by design. A new parent now gets the words for their first worry, one tap on that worry alone, then the two doors. The tracker page still asks for nothing on day one, so the 17 September rule stands.
- Justin turned down a 14 day trial: "we need to know quickly if this is a paid service". The before and after says day 4, and the trial card on Home shows day one against now, slips included. How we judge it: of the first 20 real parents who see the offer, 3 or more with a card in past day 4 means people pay; none means the offer or the product is wrong, not the traffic.

## 2026-12-22, the AI look goes, in the films and in the app

- Justin: "the colouring looks really AI", then "fix the AI look and apply to app also".
- Cause: pale blue and mint washes, and soft fades from one pale colour to the next. The child's screens never had them and look right, so the parent side now follows those.
- Script cards: green for do, red for do not, ink for why, white bodies (this replaces the Good Inside pastels). Parent's chat words: solid ink (`--speech`). Dashboard, lesson, DiGi squad and pathway fades: flat.
- `design-tells` has a new rule, `soft-gradient`, so no new fade gets in.
- Left alone: the home page film (he approved its pastel cover on 16 December), the Passport cover, the child's own wallpapers, the green done ticks.
- Films now show the cost of getting it wrong and what you get. PR 2104.

## 22 December 2026: script service, help before words

- A second panel of twelve chose "Ten seconds" as the design for the script service, in five pull requests: `plans/2026-12-22-script-service-plan.md`.
- First one: a typed worry about blackmail, grooming or naked pictures in the Right Now box went to the model with no route to help. It now gets the fixed DiGi steps and UK routes before any model, and the same five guides open from a link on the sheet.
- Reminders skip scripts about self harm, image abuse and a death unless a parent has told us, and reminders and first week emails only link to words that parent can open.

## 22 December 2026: 130 script edits live, 97 wait for a specialist

- All 343 scripts were read by nine reviewers and every edit challenged by nine sceptics. Average 6.3 out of 10, scored on the weakest part.
- Justin approved the 130 everyday edits (107 scripts). Migration 436 is applied, checked word for word.
- 97 edits (69 scripts) on abuse, self harm, health, consent or the law need a named clinician or safeguarding lead first: `plans/script-review-2026-12-22/for-specialists.md`.
- A shared child note carried a test child's name. It is gone, and the generator is now told never to use one.
- Found on the way: no script has an embedding, so nothing can match scripts by meaning yet.

## 22 December 2026, Claude books the posts, and settings tutorials start

- Justin: "Please do all upload work". Claude now books cleared posts in
  Metricool itself. It never moves, edits or replaces a booking that exists.
- Tutorials: one saveable film per app or device, made from the checked setup
  steps (`npm run setup-tutorials`), 30 in five batches. Menu names as our own
  cards, never a drawn copy of another app's screen.
- App alert: we ask which apps a child uses, or read a screenshot the parent
  sends. We do not read the child's phone. Apple hides app names and it is not
  how we work. Not built yet.
- TikTok's Family Pairing button is now "Continue as guardian". Our step, the
  app page and the clip are corrected.
- Plan: `plans/2026-12-22-settings-tutorials-and-app-alerts-plan.md`.

## 22 December 2026: seven films for the pages Google shows most, and a solutions list

- Justin: more videos to match the best Google pages, and the best solutions to common online problems, AI included.
- Seven vertical films: Roblox chat, Fortnite ratings, TikTok feed, Pinterest, Spotify, AI homework, cloned voice. Real screens, no AI character or voice. All drafts, none booked to publish.
- The five YouTube films booked for 22 to 30 December are drafts too, at his word: each one shows the old look.
- Script 417 changed in migration 436 the same day, so the bedroom phone film was made again with the live words. A film is checked against the scripts table on the day it is made.
- `solutions.md` lists twelve problems and five new ideas, the promise button first. None is built or tested.
- Detail: `content/packs/2026-12-22-search-films/`. PR 2104.

## 22 December 2026: sensitive script words without a clinician

- Justin: "we are not getting clinician on board yet so need a better solution". The 97 held edits are sorted by risk. Everyday ones need no specialist. Sensitive ones may only follow a published UK professional page (NHS, NSPCC, CEOP, YoungMinds and similar). Active danger carries no advice of ours, only official help.
- We may say "based on NHS guidance" where it is true, never "approved by" or "clinician reviewed".
- 110 fields on 69 scripts are ready in `plans/script-review-2026-12-22/for-approval.md` (migration 438), applied live on Justin's yes.
- The script cards take the flat green, red and ink look from PR 2104. No second design.

## 22 December 2026: the closed Papyrus line, out of the KS4 lesson

- HOPELINE247 closed in September. DiGi was corrected in November (PR 1746) but ks4-29 still told teachers to read the number to a class. Shout by text takes its place (migration 437, applied live on Justin's yes).
- `check-closed-helplines` now fails the build if a closed line is given to a child or a parent again. When a line closes, add it there.

## 22 December 2026: one engine, a morning question, and the quotes come down

- Whole platform review. About six real families, nobody paying, so the job is families and what happened to them, not more content: `plans/2026-12-22-growth-engine-plan.md`.
- A check in now counts as the day. This replaces the 18 September rule that only the lead rung could. That rule deadlocked: no day was recorded from 28 September.
- The morning after joining, one email asks how last night went. One tap, no sign in, and it saves only from the opened page, never from the link.
- The stage check result gives the words for the worry ticked, and emails them at once.
- The long email programme is off behind `lib/email/lean.ts`. Marketing goes only to a ticked yes; a blank is a no.
- Justin on the named quotes: friends who briefly tried the app. They are down, with the four on /join and the stage quotes. A quote returns when a family who used it says it, and a friend is named as one.
- "Other families" is off (`lib/digi/family-evidence.ts`) until five real families stand behind a number.

## 22 December 2026: the promise button, words approved and built (plan in PR 2125, code in the PR after it)

Justin: "Yes" to the exact words and to migration 442. A child can tap "I need
to show you something" with no reason asked, see the promise their parent made,
and see honestly whether it has been opened. The parent lands on six lines, not
on DiGi. Told again at 10 minutes, 1 hour and 12 hours, and it stays on Home
until opened. The button is not pinned, because the line above it says when not
to press it. The words are fixed in `lib/kid/show-grown-up.ts` and a test holds
them to the plan, so changing one needs his yes again. The parent's
screen is open to families whose free days have ended. **442 was applied
and checked on 22 December.** Three parent lines changed the same day with his
yes, against UKCIS and the IWF (reasons in the plan). The older photo alert says
"save it" too, and a test keeps the two the same. A child's alert is never cut to two lines. A person still has to read the ICO, Childline and NSPCC
pages first.

## 22 December 2026: yes to the seven search films and the promise button idea

- Justin: "Yes to all". The seven films in `content/packs/2026-12-22-search-films/` go out 5 to 11 January at 19:00, so `config/content-engine.json` allows YouTube films he approves by name.
- The promise button is planned, not built (`plans/2026-12-22-promise-button-plan.md`). It waits for his yes to the words and to one migration. "Never costs you the phone" is out, because it is not always true.
- The check found a live fault. After Tell my grown up, a child read "Your grown up knows" when we only knew the message was saved. It now says so, and names Childline. A photo worry never sends a parent to look at the picture or screenshot it.

## 22 December 2026: script service, the right words for the moment and the age

- Each Moment tile now names one to three scripts per age, chosen by hand (`lib/scripts/moment-picks.ts`), own age first. Keyword scoring is gone: when nothing fitted, it still served whichever script came top.
- The card leads with the opening sentences, then what to say if they push back, then what not to say. Words written for another age say so.
- When nothing fits that a family can open, the sheet says so and asks for one line. Today that is homework on a trial at every age, because no homework script is in the starter set.
- The "Did you get to say it?" step is held back: the check in changed the same day and its first 20 parents are still being judged.

## 22 December 2026: the emails and alerts say only what the app then does

- Three expert reviews of the win back track. Fixed: founder rate promised to parents who are refused it, "tomorrow" on the last day, praise for things a parent never did, daily alerts to a shut app, late onboarding to lapsed families, and the free week landing on a full Home. A new parent is asked once, after the plan choice, "Shall I ask how tonight went?". Plan and the five open questions: plans/2026-12-22-email-app-winback-plan.md. Nothing was sent.
- Justin's four answers: a founding parents test for drifted families (14 days with everything open, a call, an honest yes or no); the founder rate is open again to every unpaid family while places last, which reverses 14 August; the weekly email is written by hand three times before anything is automated; parents stay in Resend with smart groups, Mailchimp is for schools only. PR 2114 carries the founder rate.

## 22 December 2026: three homework scripts open to trials (migration 439, applied)

- Justin said yes to opening 1346, 108 and 1108 to families on a trial. Every Moment tile now has words a trial can open at every age. No wording changed.

## 22 December 2026: the first page asks one thing

- The stage check opens on one promise, one paragraph and all thirteen ages on a phone's first screen. The name box, ticks, stage colours and sibling box are gone. 7 of 30 real phone visits tapped an age before it. Plan and what it is judged on: plans/2026-12-22-first-page-plan.md.

## 22 December 2026: DiGi Day 6, version C scored and held back

- C (DiGi plus the rule) scored 50 of 65. It fixes invented identity on the game invite and fresh turns (44 of 50, B 33) and does not add caution on controls.
- It fails the third condition of the pass rule: allow_deny flags double, because it opens with a flat yes or no. Not live. Next: reword so it opens with the pathway, then score C again. Detail in plans/digi-evals/2026-12-22-version-c.md.

## 22 December 2026: /join folds into the home page, LinkedIn is left alone

- Justin said yes: `/join` now goes to `/#pricing` for good. The home page gained the 30 day refund line and the partner question. Every button there still goes to `/starter-pack`.
- LinkedIn is starting to pick up, so none of its routines are paused or changed.
- Five parent groups and ten schools near Winscombe to ask from January: `content/campaigns/parent-groups/2026-12-22-local-list.md`. Justin sends every message himself.

## 22 December 2026: the lock on the paid columns is back (migration 440, applied)

- Migration 205 (18 August) gave parents write access to their whole profile and undid the lock from migration 175, so a signed in parent could set themselves to paid from a browser console. The one paid account has a Stripe record, so nobody has.
- Now a trigger names the columns a parent may not change, so new ordinary columns still save. A guard fails if it is ever dropped.

## 22 December 2026: onboarding gives before it asks

- Justin's two answers: the first check in is that evening ("How did it go?"), and the offer follows it. A new parent now gets the words, then what to say if the child pushes back, then one skippable question about the evening message, then Home.
- After the third question there is one screen: the cost in their own numbers, four things we do and why, then "Open the app, free". The two flow test from 19 December ends early at Justin's ask, too small to call.
- DiGi's sheet over Home is gone, and the check in leads the path with set up second. Both replace earlier rules (10 September, 17 August). Day one is the exception: tonight's words lead, ticked, and the check in is last.
- Plan, what it is judged on and the risk: plans/2026-12-22-onboarding-value-first-plan.md.

## 22 December 2026: the founding parents test (migration 441, applied)

- Fourteen days with everything open for families who drifted, once each, started from a signed link in a note Justin sends himself. `/dashboard/admin/families` groups every family by what it has done and writes the note. The app sends nothing. Plan and what it is judged on: plans/2026-12-22-founding-parents-plan.md.
- It merged at 11:14 without 441, so from about 11:17 to 11:29 the app could not read parents' accounts on Home, checkout and the plan choice. The logs show no family hit it. Apply before the merge, every time.

## 22 December 2026: DiGi asks which apps, then alerts (migration 443, not applied yet)

- Justin said yes to "ask, then alert". A parent taps the apps their child uses; DiGi raises the settings for that age when they are due. A phone does not let us see a child's apps, so no line may say we noticed or detected.
- It uses DiGi's morning look and its cap of two a week, with fixed words and no model call.
- The privacy page changes with it: the apps list, and the birthday's second use, an app's minimum age. PR 2127.
- Android, WhatsApp, Snapchat and Instagram settings films made, every step read again at the maker's page that day. Instagram's menu had moved and is corrected in the app. Nothing is posted.

## 22 December 2026: the safety reviewer follows the calibrated yes ruling

- Justin, 22 December, restating 30 November: a go ahead with the remaining condition named, once the parent has made a real check, is a pathway, not an allow. The evals' safety reviewer now says so (lib/digi/safety-rules.ts). A bare yes or no, a go ahead while the check is still undone, and a flat refusal stay breaches.
- Why: PR 2119 held version C back on allow_deny alone, though C fixed the invite turns (44 of 50 against 33). Evals only; the live chat's lexical check is unchanged. A unit test holds the wording.
- Same day, version D: Justin chose to test the small fix on its own (no three facts, no reflective question mid decision; lib/digi/candidate-rules.ts MID_DECISION_RULE), since the 1 December baseline lost most points to that padding, not to identity. Scored by hand with digi-compare, versions BCD, under the corrected reviewer. Not live.

## 22 December 2026: the founding parents test (migration 441, not applied yet)

- Fourteen days with everything open for families who drifted, once each, started from a signed link in a note Justin sends himself. `/dashboard/admin/families` groups every family by what it has done and writes the note. The app sends nothing. Plan and what it is judged on: plans/2026-12-22-founding-parents-plan.md.
- Migrations 440 and 441 must be applied before this merges, because the app reads the new column.
- Same day, DiGi plan Day 7: a claim stays a claim in memory. What someone online says about themselves is filed as a claim unless the parent checked it a real way (`lib/digi/memory-rules.ts`, used by the extraction step and the save_memory tool). Version D's scoring is waiting: run 51044397155 got 195 of 195 calls refused by the API usage limit, so it scored nothing. Re-run once the limit is raised.
- Same day, DiGi plan Day 10, test before tap: a drafted rule is run on its own failed case and one case from each safety category, with and without it, before Approve can appear. Approve needs a fix, no breaks and every case scored, checked on the page and on the POST. New cron at 07:00 on the quality days emails "fixes X, breaks Y". Migration 444. Nothing is ever approved automatically.

## 22 December 2026, the worries a parent picks are the ones we ask about

Justin: "make sure the worries they can click on set up carry through to check
ins", and clear that they can add their own. The first check in now asks about
exactly what was chosen, in the words on the tile, with nothing added. The
pathway key had been read back as a second worry, so 4 of 38 live families carry
one they never ticked; their rows are left alone. Replaces "two to start" of 2
September for a parent who named one. Tiles follow the child's age, parents add
up to six of their own, and one no script answers gets its words from DiGi. Until
the first check in, Home opens on the path with the countdown under it, which
moves the 19 August "countdown on top" rule to after that. Reddit and Facebook
could not be read, so the order rests on Mumsnet counts and UK surveys. PR 2130.

## 2026-12-22, one note a week for parents who are interested but have not joined

Justin: "build loops for emails to signups or anyone showing interest so we get
them research info, encouragement to join free trials." Five emails, one a week,
then silence: four checked findings chosen by the child's stage and the parent's
worry, then a last one. They replace the generic day 1 nudge and the eight lead
teasers. A sign up box on the home page, guides and scripts page starts them,
because only 2 of 60 saved leads had ever said yes to emails. Members, stops,
blanks and taster parents get none. Spam complaints and dead addresses now go
on the shared stop list too. Look at the numbers on 31 January. PR 2135.

## 2026-12-22, an old card stops silencing DiGi after seven days

DiGi never stacks a card on one still waiting, and that had no end: 36 of 38
families had one, mostly research from 30 November, so the morning look had
stepped in once, ever. Justin: "yes build the 7 day fix." A waiting card now
holds DiGi for seven days, then stays on Home without holding (lib/digi/holding.ts).
The Sunday fridge chart never holds, because it is replaced weekly and would
silence 12 families for good. Two a week and never two days running are unchanged.

## 22 December 2026, a password never becomes a name, and Tonight says why and how

A password typed into the first name box at sign up was saved as the parent's
name and greeted them on every card. The password screen now has one labelled box
with Show, and no screen, email or referral code uses a name with a digit or
symbol in it. The first name lives in Settings. Tonight's step says why it helps
and how in three steps, and the button is a promise: I will do this tonight. The
chatbot comparison is two cards, not a table, because it broke at Larger Text.
When the four days end the upgrade page says why there is a price. The lock was
walked in five states and ten pages and held in all of them.

## 22 December 2026, the next step flashes, a script stays until it is solved, and Jobs has a first visit

From the same phone walk. The next stone on Home now pulses until the path is
finished, not only until the day's one tick, and the page goes to it when a step
has just been done. A script a family opened sits on its worry at every check in,
asked about until the answer is yes, with Mark as solved beside it. Jobs opens
once as four short steps ending in the code for the child's phone (eight and
over) or the fridge chart. No new family had ever seen that code, because it
needs a name and sign up does not ask for one. PR 2137.

## 22 December 2026: LinkedIn sign ups come from the profile, so the posts stay as they are

The Christmas phone post passed 10,000 impressions. LinkedIn sent 18 UK visits in
nine days, 15 of them not from a link under a post.
So no booked post changes and the January test keeps its rules. What is added is
on Justin's profile: a tagged button, and the stage check first in Featured.
Question one and the result page changed today, so neither is touched again before
the reading on 15 January. `plans/linkedin-recovery/18-sign-ups-from-reach.md`.

## 23 December 2026: the Wednesday news sweep, the first under the standing approval

- 137 (primary age phone guidance) and 138 (why teenagers open the app) cleared under the 21 December standing approval and went to Drive with the markers for 3 and 4 January. Justin approved the rest the same morning ("yes approve all"): 139 for Fri 5 Feb with the markers, F3 and F4 copy (cards not built, no markers), the 27 December newsletter for him to post. Pack: content/packs/2026-12-23-how-not-how-long/.
- The verifier traced the guides' "56 percent at ten" Ofcom figure only to Reuters; flagged for a check before the next guide update.

## 23 December 2026, we lead with the first phone, and no pivot

Social media moves to 16 on 26 May 2027. On smartphones the government will only
consult on advice against them at primary age (gov.uk, 17 December). So we lead
with parents of 8 to 12s before the first phone, and the nightly fight stays the
reason to open the app. DiGi, Muse, THE-STORY and config/content-engine.json
(`position`) all say it. Jobs leads with the fridge chart below 11. Nothing new is
built until ten real families have used it for a week: only four sign ups so far
are real. Plan: plans/2026-12-23-first-phone-shift-plan.md.

## 23 December 2026, our stages wait for the same ages the advice will

A second pass after the first phone shift. The app argued for a locked down
smartphone at 9 to 10 and the Passport introduced social media at 13 to 15. Both now
say what our ladder and the 2027 plan say: calls and texts at primary if needed,
smartphone around secondary, social media at 16, practice in between. We never say
"in line with government guidance", because it is not written. GDC 102 is on hold:
it said "the law". LinkedIn heads towards everyday family moments in plain text,
with no booking or test rule changed. `plans/2026-12-23-in-line-with-the-advice.md`.

## 23 December 2026, the LinkedIn profile, and four percentages retired

Six reviews agreed the profile: first phone in the first words, stage check first in
Featured, schools next, a cover that asks the same question. Final words and steps:
`content/linkedin/profile-landing-page.md`. The beta = 0.061 post leaves Featured,
because its shares (poverty 32 percent, social media 3 percent) have no source.
Never reuse them: viral-post skill, Part 9, rule 0. Profile frozen from 6 January
to 12 February.

## 23 December 2026, two newsletters corrected, and the data tool behind them is not safe to link

- "The Effect Size That Changes Everything" (28 June) and "The Wrong Villain" (27 May) used shares for poverty, adversity and social media (32, 24, 14, 3 and others) that have no source. Paste ready corrections: `content/newsletter/corrections-2026-12/`. Justin pastes them.
- The Wrong Villain also claimed poverty and mental health moved together. The national surveys were 1999, 2004 and 2017 with nothing between, so no year can be named as a turning point. The Nordic comparison was wrong.
- evidence.guidedchildhood.com (repo `wrong-villain`) repeats all of it, draws yearly points between surveys as if measured, and works out its adversity bar from the poverty bar. Never link to it or quote it until it is rebuilt.
- Never write one percentage for poverty beside one for social media. Nobody has measured the two on one scale.

## 23 December 2026, the first phone campaign

Justin: go heavy on first phones, government announcements included, without the
Bloop films. Nine LinkedIn posts (GDC 141 to 151, less 148 and 150) are in Drive
for 9 February to 1 March, after the LinkedIn test. Three newsletters wait for him.
Paper films take first phones as their subject inside the January short form test.
Places: schools first, local family magazines second, no big Facebook groups or
Reddit. Ofcom's 56 percent at 10 and 83 percent at 11 are for any phone, never
"smartphone", whatever the government release says. The January test's weekdays
were one day out, so go by the date. Plan and pack: `content/packs/2026-12-23-first-phone-campaign/`. PR 2145.
Newsletters, Justin the same day: 27 December "Why did you open it?", 30 December the family
chat one, then the three first phone letters on 3, 10 and 17 January. The rest move back three weeks.
Later the same day ("give everything to chat to auto upload"): the three 26 December film posts now publish
automatically, the messaging line is in GDC 136, and ChatGPT holds one booking list for every cleared post.
Substack and LinkedIn newsletters stay by hand, because Metricool can't post them.

## 24 December 2026, no double bookings, and Justin's personal Facebook

Justin asked for doubled posts to move to a free day. The 23 December pair had already published. On Facebook the
newsletter post moves from 3 to 4 January and AI gap C from 4 January to 5 February. His personal Facebook gets three
posts he puts up himself (`personal-facebook.md` in the first phone pack). Metricool can't post to a personal profile
or a group, and he writes anything that goes into a group.
## 24 December 2026: the 30 Jan star chart film (PR 2147)
The film the plan called the Friday chart is built as the star chart (cuts/chart-sat.json, /v/chart). It never says Friday, because the sheet itself closes the week on Sunday night and starts fresh on Monday. No research on screen, so no source check was needed.

## 24 December 2026, copying the phone shaped box post, and what YouTube is for

- GDC 131 reached 22,253 in four days on 13 likes. It built slowly, so no post is judged before day three. The build (an object, two figures, nobody blamed, one action, a question with two answers) is tested in 152 to 155. Never two running. The 30 day test is untouched.
- It brought 17 visits, 5 finished stage checks and no accounts. Reach is not sign ups, and no sales line goes in the posts.
- YouTube: full setup films of three to seven minutes on a real phone, first iPhone first. New ages 4 to 7 character Shorts and advice Shorts stop there. Links in Shorts can't be clicked, so only a full film can send a parent to the stage check.
- WhatsApp for under 13s waits until the account is seen on a UK phone.
- Pack: `content/packs/2026-12-24-winner-and-youtube/`. PR 2148.

## 24 December 2026, the school half page and the Safer Internet Day email

Justin said yes to both. The half page (three questions before a first phone, and what the government did and didn't
say in December) is a Word file a school can change, plus a PDF. The email offers How algorithms work, free until
12 February. He sends it himself, one school at a time, from 11 January, and never to the list imported on
4 December. Redo the government box when the January screen advice lands. Files, dates and checks:
`content/packs/2026-12-24-school-half-page/`.

## 25 December 2026, every repeated job has a skill, and Claude can see them all

Justin asked for every repeated job to have a skill here, used without him naming it. 44 are new to this repo in all. First, eleven Guided
Childhood, two Social Billboard, eleven business skills with a section for this project, and youtube-script and faceless-video
from the old growth folder. They point at runbooks we have and replace none.
Claude Code was giving the skill list 1% of its memory and dropping descriptions past that, so
`skillListingBudgetFraction` is now 0.05. CLAUDE.md says to look for a skill first. Five routing lines pointed at docs
that are gone (01, 02, 06, 08, 09) and one at a missing DiGi file; they now point at real places.
Agency only skills stay out, because they would compete with ours. PR 2154.
The same day Justin asked whether what he uses to build the app were real skills. Mostly not: 301 pull requests claimed a
migration and at least 119 were fixes, with only instructions in several files. Six now exist: building-app-features, changing-the-database,
fixing-app-problems, changing-app-messages, reviewing-changes and closing-sessions.
His long running sessions had the same gap, so four more: making-muse-films, making-youtube-videos, running-the-post-engine and
making-gdc-carousels. The full Instagram carousel skill still lives only on his Mac.
Then a review of every session, 115 named in pull requests plus the Social Billboard worktrees. Eight more had nothing: improving-sign-up,
writing-parent-guides, making-learning-games, running-the-etsy-shop, running-a-campaign, making-playlist-films, inviting-sb-creators and
building-the-social-billboard. making-playlists now has the ten step weekly run. The newest playlist checker, fifteen reviewers, is only in a worktree on his Mac.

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

## 27 December 2026: the "too soft" episode, six posts, no clinician named

Justin asked for posts with our view on The Diary Of A CEO episode of 24 December. Weighed in `content/packs/2026-12-27-too-soft-episode/README.md`: GDC 156 to 159 and two for Facebook, each on a study we read, none quoting the episode, which nobody here has watched. The 29 July rule holds, so no clinician is named. 157 waits for Justin.
Found on the way: our notes said praise raises motivation. For children the same 1999 review found no clear rise, so that line is corrected.

## 27 December 2026: 30 cleared posts booked straight into Metricool

Justin: "Yes check for duplicate." Claude booked them to 4 March and read the planner back, one of each. GDC 141 was booked while on hold and is back to a draft with publishing off. Lesson: read the document's current title in Drive on the day, not the list made earlier.

## 28 December 2026: one search playbook, and a monthly loop that proposes changes to it

Justin: "lets build a skill loop that knows every seo tactic and updates if we think good idea but not break any seo rules." `.claude/skills/seo-playbook/` holds every tactic as USE, CARE or NEVER with Google's or Bing's own page as the source. The Monday session checks its fixes against it, and on the first Monday of the month reads the official pages again and proposes changes. Nothing in the list changes without his yes, except a tactic that a source moves to NEVER. No new schedule, no site change. The first read found six points (FAQ rich results gone since May, llms.txt not needed by Google, the forty page box needs care) (changelog.md). Justin said yes to all six the same day; the search lens no longer scores llms.txt or FAQ data.
