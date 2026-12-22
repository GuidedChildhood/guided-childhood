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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-19 | 148 |
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-20 | 149 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 17 December 2026: LinkedIn recovery, Justin's decisions

- Publish the six December posts with auto publish off; schools series 090 to 097 off his profile to the company page; engagement target 3 percent including likes plus 20 real comments; signature visual is a real photo of a research page he has marked, never generated; first comments point to the newsletter. Detail: `plans/linkedin-recovery/12-30-day-experiment.md` section 10. ChatGPT told in Drive.

## 17 December 2026: short form recovery (Instagram, TikTok, Facebook, Shorts, Pinterest)

- Thirteen research lenses and a critic (`plans/short-form-recovery/`). Data only starts 2 to 5 Nov, so every finding is a hypothesis. Top causes: openings lose people in the first two seconds, generic topics instead of the week's decision, slots on our weakest shapes, and no way to see conversion. Posting time and missing shares fail the checks.
- One change: the one concrete thing on screen and spoken from frame one, stage check line over the last live frame. One stop: unlabelled cloned voice, faceless first person hooks, cross posted captions, unplanned fills.
- Crinkled paper is a capped lane (two a week on Instagram, topical only), not the default. TikTok is Business, reconnected 17 Dec.
- 30 day test 5 Jan to 3 Feb 2027, free slots only, bookings untouched, no unplanned fills, decided at 7 days by a rule fixed in advance. Engine changes in config `shortForm`, Friday review 1d, ChatGPT rules section 6. Seven Drive docs beside METRICOOL LOG. PR 2054.

## 17 December 2026: recovery posts drafted by the engine

- Justin: "create the posts using the engine". Eleven of GDC 112 to 126 drafted from cleared facts and his documented positions (`content/packs/2027-01-06-linkedin-recovery/posts.md`); 116, 121, 122 and 123 stay recording briefs because they are his own stories. None is CLAUDE REVIEWED until his yes; the lines stating his view are listed per post. Real page images (CC BY) highlighted and the lesson fake stamped FAKE, all in Drive.

## 17 December 2026: a check for repeats across the queue

- Justin asked for a rule that catches the patterns the daily routine repeats until the feed reads as machine made. `npm run queue-repeats -- <files>` reads a batch and warns on what repeats across posts (same closer, a five word phrase in three or more posts, same opening twice running, stacked clipped openers, tidy threes, colon reveals, announced honesty, too many question endings), each with a swap to try. Never bans a phrase. In the daily loop (step 5a) and the Friday review; tests in CI.
- Justin approved all eleven the same morning ("yes approve all 11"). They are in Drive with CLAUDE REVIEWED, NOT POSTED YET and RECOVERY for ChatGPT's 08:00 slots from 6 January. The own words rule now names that exception: a draft Justin approves by name or batch. This session is now titled "Post engine".

## 17 December 2026: the one line story, each step and ten minutes at a time

Justin chose hero line B: "The words for tonight's screen fight, and a plan for each step: their first phone, then social media at 16. Ten minutes at a time, together." "A day" read as a duty that busy families fail; "ready for a phone by 16" read as wait until 16, when most children get a first phone around 9 to 11 and 16 is the social media age. THE-STORY section 1 and the plan is ready screen now say the same. Never promise to keep a child safe online; promise the words, the plan and being ready.

## 17 December 2026: no voice notes, four engine drafts fill the story slots

- Justin confirmed the eSafety (112) and Ofcom (115) figures at source ("2 confirmed"). Both Drive documents were replaced and the first versions retitled OLD do not use.
- He will not record voice notes, so 116, 121, 122 and 123 are parked as briefs. Four engine drafts, GDC 127 to 130, take the 14, 24, 26 and 28 January slots, each built on a real source (Orben 2022, the 2019 and 2022 papers side by side, the ban script, the timer guide). Justin approved all four the same afternoon ("Yes"); they are in Drive with CLAUDE REVIEWED, NOT POSTED YET and RECOVERY.

## 17 December 2026: design guard upgraded from two outside skills

- Justin approved weighing taste-skill (Leonxlnx) and frontend-design-deslop (samber/cc-skills), both MIT, as input only: nothing installed, run or copied. 30 points already covered, 23 adopted, 12 adapted, 15 declined (cream, 16px radius, mono caps, Nunito, Stage 5 lavender, drawn icons are ours), dark mode parked. Verdicts: `plans/2026-12-17-design-tells-sources-weighed.md`.
- 17 new ratchet rules in `npm run design-tells` (existing hits seeded with the new `--seed` flag, so main passes), 18 new screenshot checks in design-tells.md, unit tests in `npm run design-tells-test` and CI. Branch `claude/design-tells-upgrade`.

## 17 December 2026: hero film re-cut to the homepage as it is now (PR 2064)

- The film's opening hand shot now shows the current homepage (logo, menu, Log in; the each step line; the drawn cover), then the stage check's first question. Its promise line in the app was "by sixteen, ten minutes a day" and now matches the one line story.
- The logo alone on cream is cut from the film, so HeroFilm.tsx plays from 0 with the cover still first; every cue moved a second earlier. The panels after "Screens off" no longer rise over half faded text. Build: `videos/2026-12-15-hero-film/build11.sh`.

## 18 December 2026: the news sweep, GDC 131 to 136 and Sunday's newsletter

- Justin asked for new posts from Google Alerts and the week's news, founder posts like the Gran post, family posts and the newsletter. No alerts reach hello@guidedchildhood.com, so the sweep ran on the web; the fix is in the CLAUDE REPLY.
- Five stories survived the verifier (YouGov Christmas phones, Ofcom draft age checks, NSPCC on messaging, the Frontiers longitudinal review, the Stony Brook sleep study with its minute figures demoted). Six LinkedIn drafts (131 to 136, 20 Dec to 2 Jan), two family posts and a newsletter were approved the same afternoon ("im happy with all"): 131 to 136 carry the markers in Drive, F1 and F2 wait for their cards, Justin posts the newsletter. Pack: content/packs/2026-12-18-christmas-and-the-rules/.

## 19 December 2026: the stage check's lost button, and Opal style onboarding (PR 2075)

- The stage check saved nothing after 30 November. Cause: on a phone the continue button on question 2 sat about 1,400px down a 660px screen. Week of 13 December: 298 parents reached question 2, 6 reached the next. It now stays in view from the first tick. No sign up errors were ever logged, so the account step is not shown to be broken; five people reaching it is too few to say.
- Justin weighed the Opal growth video (feedback filter, table in plans/2026-12-19-opal-onboarding-plan.md) and decided: the promise is fewer screen fights; the felt number is arguments before 16, with a year view of the cost only on sources we have verified; the payment ask moves to straight after the report behind a flag; a hard paywall is declined; "proven" waits for 30 families with 14 days of check ins.

## 19 December 2026: the felt cost flow goes to half of stage check visits (PR 2076)

- Question three asks how many nights a week a screen ends in an argument, then shows the sum for a year and to 16, the good news, and a before and after block on the plan. Still three questions: the time question gives way and the plan starts at ten minutes. Justin: "merge 2076 at half", so `FELT_FLOW_SHARE` is 0.5; the old flow reports step q4 and the new one step nights, which is how they are compared.
- The line on what a year of arguing costs a family was dropped: six sources opened, none carries it. Only the LSE 2018 survey line is shown.

## 20 December 2026: Planet Friends research shorts, the pilot and five more (PR 2078)

- Justin asked for short YouTube explainers on the research, a Planet Friend as the talking head on Muse 2, then the app solving the problem. Decided: the friend opens and DiGi closes, so the character guide stands; Shorts first; one `/v/yt-` link per film.
- Six films made and approved by Justin, with Bloop, Orbit and Nova takes now the voice reference for each friend. Chosen by which problems already have real app recordings. 60 credits spent.
- The AI homework film is out until its evidence is re-read: the Bastani figure was corrected on 23 November. Nothing is posted, and the stage check saving an account is still to confirm first. Detail in plans/2026-12-19-planet-friends-research-shorts-plan.md.

## 21 December 2026: schedules and tokens review, and `npm run token-audit`

- Measured 14 days from the transcripts on the Mac: interactive sessions 65% of usage, local routines 35%. Nine sessions left open for days were 60% on their own, so "one task per session, fresh past 200k" is the biggest lever and is now in CLAUDE.md.
- Every run starts with about 90k tokens, so a routine that only runs a script is mostly start up cost. The cloud DiGi safety routine has failed every 6 hours since at least 19 December (no repo access); 89 cloud PR check-ins in four weeks. Rule: no PR check-in reminders.
- Per routine verdicts (pause, slow, merge, Sonnet) in plans/2026-12-21-schedules-and-tokens-review.md. None applied yet: they wait for Justin's yes.
## 21 December 2026: the balance report's sources brought up to date (PR 2087)

- The "Where this guide comes from" panel showed AAP 2016 and RCPCH 2019 as current. The AAP replaced its hour limits on 20 January 2026 with a statement that gives no daily figure, and RCPCH archived its guide and endorses nothing on screen time. The panel now lists WHO 2019, the DfE and DHSC under 5s guidance (March 2026), Canada 2016, WHO 2020 (no figure) and AAP 2026 (no figure), each in the body's own wording. RCPCH is off the panel.
- The closing line is now ours and says so: a steer for the age, not a rule to police, with the steps between the published figures named as our judgement. It no longer reads as a summary of bodies who word theirs as caps.
- The minutes are unchanged. Plainly: 60 at 4 and 5 is the WHO and UK hour, 120 at 13 and up is Canada's figure, and 60 at 6 and 7, 75 and 90 are our own steps set under it. No body steps the figure by age. A guard now holds term time guides at or under 120 and keeps the two retired citations off the panel.
- Justin, same day: "Fix other citations". The three balance emails, the weekly programme email, the starter pack result and the schools philosophy page no longer name AAP 2016 or RCPCH as current backing. They name the WHO and UK hour for under 5s and Canada's 2 hours, and say the steps between are ours. Two email headings changed because they claimed more than the sources do ("settled by the science", "Nobody made that number up").
- Still open: the UK promises advice for ages 5 to 18 "in the New Year", so all of this needs a re-read then. The RCPCH entry on the schools philosophy page now says its guidance is archived; whether it stays on that page at all is Justin's call.

## 21 December 2026: AAP and RCPCH corrected on the other surfaces (PR 2091)

- Two sessions did this at once: PR 2087 pushed its own wording for the same files three minutes after this PR claimed them. This PR is stacked on 2087 and its wording wins where they differ, because each line here was checked at the source in the same run. Whether a UK Chief Medical Officers entry replaces RCPCH on the schools page is still Justin's call.
- Follow up to PR 2087. Four live emails (balance teaser, balance reveal, paid 7, week 19), the starter pack result and the schools philosophy page still named the AAP and RCPCH as current backing. Each now says the guide is ours and "sits beside" the published figures: WHO for under fives, the England guidance for 2 to 5, Canada for 5 to 17, WHO and the AAP with no figure. Never "set under", because the holiday uplift goes past every figure.
- RCPCH is off all of them. Its archived guide can only be had by email, so "no threshold" and "negotiate" can no longer be read at the source. The schools page entry is now the UK Chief Medical Officers 2019, live on GOV.UK, which says agree boundaries with the child (paragraph 7.1). The starter pack line leans on the same document.
- Three headings went with it: "settled by the science", "by the science" and "Nobody made that number up" claimed more than the panel does.
- The `11-13` line no longer says a couple of hours beside a 90 minute guide.
- What was live: the teaser had gone to 20 leads and the reveal to 1 account; paid 7 and week 19 had never sent. All are built at send time, so only future sends change. The guard now fails if RCPCH or "set under" returns to these files.
- Verifier notes kept for later: the AAP statement text is still unread (403), so "no daily figure" rests on AAP's own release and explainer; Scotland and Wales have parent pages we have not read, so no copy says "no UK body".

## 21 December 2026: weekly ad loop, nothing ran for a fourth week

- Round 3 still at 0 reached and £0 (ad sets ended 30 November); no stage check begun on any ad code, only crawler opens. No verdicts, no variants, no round 4 built on an untested round: left out stays the control and the three round 3 cards stay the next test. The stage check save fix (PR 2075) means a paid test would now reach a page that saves, which it would not have from 30 November to 19 December.
- Competitors: Qustodio holiday discount (14 Dec); Balance Phone's long running "everyone in the class" video logged as proof the moment keeps paying. No card needs a rewrite. Good Inside watchlist link moved to the exact phrase. Detail in content/ads/results-log.md.

## 21 December 2026: the 23 Jan balance film leaves the sources panel out
The balance film (cuts/balance-sat.json, /v/balance) shows the parent balance report but not its "Where this guide comes from" panel. The citation verifier found AAP 2016 was replaced in January 2026 and RCPCH 2019 archived, and "never a hard cap" overstates against WHO and Canada. Evidence or silence, so the film stays silent and the panel is queued as its own task. PR 2085.

## 21 December 2026: most stage check traffic was automated, and DiGi hit the API spend limit

- Correction to 19 December: the drop after question 2 was mostly automated visits (no referrer, 1920 by 720 desktop, South America), 201 of 422 visitors in the week of 13 December, none ever past question 2. Real visitors are few and do get through. The filter every stage check number now uses is plans/review-board/real-visitors.md (Justin: "filter the bots"). The server side start count is still inflated under `direct`.
- The Anthropic account reached its monthly usage limit on 20 December ("regain access on 2027-01-01"), seen in cron_runs for digi-wisdom and script-refresh. DiGi cannot answer until Justin raises the limit in the Claude Console.

## 21 December 2026: the search review's seven small fixes (PR 2092)

- Justin chose "Build fixes 1 to 7" on the review of 21 December, which finished the audit of 14 December against a crawl of all 287 live pages and the 21 schools pages.
- `/say/<id>` is now noindex, follow: 41 pages of about 210 words on id addresses, shared rather than searched. A script becomes a search page only with a readable address and a full answer.
- The schools site gains a robots file naming its sitemap, a canonical on every open page, titles under 60 and descriptions under 160 characters, en-GB and Organization data on every page.
- No two pages of one app share a description (a test holds it), every sample lesson and /digi-squad is linked, 17 guides link the printables that belong with them, and public pages allow pinch zoom while the apps keep the root viewport.
- Plan: plans/2026-12-21-search-review-fixes-plan.md.
## 21 December 2026: a handed off question two reaches PostHog on its first tap

- Justin asked for the question two rate since the button went back (PR 2075). Raw: 140 reached question two, 5 went on. Of the 140, 135 arrived on it within a tenth of a second of the page opening, which only the `?age=` link from an app or age page does, and 130 of those are the 1920 by 720 visits. Of the 5 who tapped an age, 4 went on.
- So the automated visits open the handed off link and tap nothing. The start count already waits for a tap there (10 starts under `direct` in the same two days, against 130 of those visits). PostHog did not, and now does: no question one for a screen never shown, and question two sent on the first tap.
- The filter in plans/review-board/real-visitors.md is still needed for anything before this ships.

## 21 December 2026: a LinkedIn comment log, filled by the comment helper session
Justin asked to record every comment and reply to learn from and build posts from. content/analytics/linkedin-comment-log.jsonl, one line per comment (first name and role only, the point paraphrased, a post seed), added each time he pastes a thread; seven from GDC-074 and GDC-131 to start. The Friday review reads it in section 1b3: qualifying comments, objections seen three times, replies that earned a reply. PR to follow.

## 21 December 2026: a GitHub job clears decisions log conflicts by itself

- Justin's choice. GitHub ignores the merge=union driver on `plans/decisions.md`, so PRs were marked conflicted whenever two sessions added a decision the same day, though a local merge is clean. It blocked PRs on four days, 3 of 4 open ones today, each cleared by hand.
- `.github/workflows/decisions-union-merge.yml` runs `scripts/decisions-union-merge.sh` on every push to main and every PR update. It merges main into a PR only when the decisions log is its sole conflict, refuses unless every decision heading survives in the log or the archive, and pushes a plain fast forward. A conflict in code is left for a person, as a warning on the run.
- Known cost: the merge commit is not re-checked, since pushes by the workflow token start no workflows. It only brings in main, already checked.

## 21 December 2026: Planet Friends research shorts, the second five, in the Opal shape (PR 2099)

- Five more films on reviewed question films: chatbot as a friend and AI homework (Orbit), the second account (Nova), YouTube alone and asking for a phone (Bloop). 40 credits, four new clips; "seen something upsetting" dropped because its lesson is DiGi's alone.
- Justin asked for Opal's order: the pain, the cost, the plan, the win. From batch two a cost card shows arithmetic on the example family's number, only on a film about a fight that repeats, and a win card says what the app gives the parent. No film turns hours into years, and no cost is invented where there is no count. Detail in the pack's batch-2-posting-plan.md.

## 21 December 2026: the weekly news sweep, and what goes straight to ChatGPT

- Justin made the news sweep weekly, every Monday 07:42 UK (scheduled task in the Post engine session), and kept the one off on Wednesday 23 December.
- Standing approval, his choice "Research posts auto, stories wait": verified research and practical posts with no founder scene and nothing AMBER go straight to Drive with CLAUDE REVIEWED and NOT POSTED YET for ChatGPT to book. Founder stories, AMBER items, the newsletter and unfinished family posts wait for his yes. Rule in `.claude/skills/content-engine/autonomous-loop.md`.

## 21 December 2026: the 97 percent taken out of the 6 September briefing

- Justin: "fix the 97 percent in the 6 September briefing". The briefing said 97 percent of UK 8 to 17s play games online, in two places, and its ledger called it confirmed. It is not in the report it credited (PR 2014). Both lines now carry the 53 percent with its base and year, and the ledger says what was rechecked.
- The content pack's card stat and the 27 December short's check note carry the same correction. Migration 435 was already live (applied 15 December).

## 21 December 2026: the decisions log fixer handles stacked PRs and stops leaving empty failed runs

- First live day: it cleared six PRs by itself. Two gaps showed. It only looked at PRs into main, so #2091, stacked on #2087's branch, went conflicted when the job updated #2087 and was never seen. And its pushes made GitHub start every workflow on the PR and then block them, leaving empty failed and approval required runs.
- Now each PR is merged with its own base, a second pass catches a stacked PR whose base the first pass moved, and the job's merge commits carry `[skip ci]` (tested live: zero runs created). #2091 was cleared by hand.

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
