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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-05 | 45 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-11-22 · 22 November 2026: design tells guard, and the app safety pages (Phase 2) · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: the school parent pack (Phase 3) · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: the iPhone service films, four, from the real app · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: SEO Phase 4, the handover guide and the gum join · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: the homework reminders film and its posts · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: scripts reach the parent at the moment · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: "Homework on screens" becomes "Homework and school" · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: migration sweep, 397 ran but was never recorded · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: GTA VI approved, the week of 23 November cut to three · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: search joins the review board, Speed Insights, IndexNow · `plans/decisions-archive/2026-11.md`
- 2026-11-22 · 22 November 2026: the school page opens on Next up, and the photo reader keeps every date · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: weekly ad loop, round 1 closed and round 3 prepared · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: the Monday LinkedIn pass wrote two posts, not three to five · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: GDC 062 and 063 approved · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: Monday radar, hints not answers (GDC 065, 066) · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: adding a school reminder is first on the page, any day, and reminders go at 4pm and 7:20 · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: the homework film says 4pm the day before · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: 403 and 404 are live, 404 had no ledger row · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: the app safety week moves on, and goes out automatically · `plans/decisions-archive/2026-11.md`
- 2026-11-23 · 23 November 2026: GDC 060 and 067 approved, 060 swaps with 063 · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: the funnel read honestly, and ten parents before more building · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: eligibility is a status, not a date; every pack is the full pack · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: one settings file for the content engine; ChatGPT may schedule cleared posts · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: the founder voice review; the radar commits and register only branches merge themselves · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: the ten verification checks are required fields of every new research review · `plans/decisions-archive/2026-11.md`
- 2026-11-24 · 24 November 2026: one handoff manifest for ChatGPT, seventeen fields per post · `plans/decisions-archive/2026-11.md`
- 2026-11-25 · 25 November 2026: school dates land in the right year, and passed dates are not ticked · `plans/decisions-archive/2026-11.md`
- 2026-11-25 · 25 November 2026: ready before 16 leads; the bedroom script gets its comebacks · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: after Mumsnet, Justin writes in other people's spaces and Claude only checks · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: the Mumsnet three, checked against what other sessions shipped · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: the authentic founder writing standard · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: the result page's Save the plan button shows from the first screen · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: the Sunday DiGi wisdom rebuild keeps the good part of a broken reply · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: the evidence carousel becomes a weekly series · `plans/decisions-archive/2026-11.md`
- 2026-11-26 · 26 November 2026: where the phone sleeps at explorer, mood script around the named app, bedroom evidence tagged · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: the save screen says Last step, and Schools links skip the redirect · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: app pages hand into the stage check · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: a sixth trial email, their app tonight · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: Liz Gjoni (The Hive) weighed · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: the school pass · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: the explorer phone and mood scripts made reachable, from the expert walkthrough · `plans/decisions-archive/2026-11.md`
- 2026-11-27 · 27 November 2026: every page fits in a search result · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: lapsed sign ups get a second chance at the founding rate · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: search pages, the games batch and sixteen guides · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: worry first emails, the app page question, the search page batch, RSHE posts · `plans/decisions-archive/2026-11.md`
- 2026-11-28 · 28 November 2026: the AI search system and the link strategy · `plans/decisions-archive/2026-11.md`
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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 6 December 2026: the parent tabs measure themselves back to the bottom

- Justin, with a screenshot of the Passport page after coming back from Safari: the tabs floating mid screen again. The 1 December nudge (a one pixel scroll on return) had run and the iPhone kept its stale, shorter screen. Now the keeper also rewrites the viewport tag on return and, in the installed iPhone app, measures the bar against the tallest screen height it has seen and moves it down by the gap (--gc-bar-shift). Simulated only: it cannot be proven without his phone.

## 6 December 2026: the parent pages keep the child you chose, and a child's alerts can always be turned on

- Justin: "Olga's tab on parents shows some Teo's stuff". The data is separate (checked: every job and tick sits on the right child). The links between the parent pages dropped the child, so Quests, the timer, stats and the print fell back to the first child or to everyone. They carry ?child= now, Quests opens on the child in the address, and tapping a child's tab updates the address.
- Justin: saying yes to Olga's jobs "did not alert on her android phone". No child in the family had a phone signed up for alerts. The child app only offered them after a finished day, and a phone that had said yes but lost its sign up still read as on. Now a phone with permission signs up again by itself, a Turn on alerts row is always at the foot of the child's home until alerts are on, and the parent's jobs page says when a child's alerts are off.

## 6 December 2026: today's jobs tick on the child's home, time card straight under them

- Justin: "make sure child's app has simple day tasks now on day to do and that it shows time earned and timer is there quickly". The home only named the jobs and sent a child to the jobs page to tick. Now each job due today is a simple tick row inside the five's jobs step, with its minutes. My time moves up to sit right under the day, says what was earned today, and its button reads Ask for screen time when the bank is empty. The jobs page is unchanged.

## 7 December 2026: age pages say what the app itself does at that age

Age page impressions fell from 28 November (Roblox 3,385 over 25 to 27
November, about 230 by 3 and 4 December) while hubs rose. No duplicate rows in
the coverage export and 247 indexed throughout, so likelier a new site with few
links settling than duplicates (URL Inspection 7 December: Roblox 7 page is its own canonical, last crawled 24 November). Roblox and Fortnite age pages now carry what the app does at that
age, what to set, and what changes next and when (lib/app-safety/age-rules.ts),
every fact from a source already on the app's entry. Roblox and Fortnite first
because they lost the most; other apps follow if impressions return by 21 December.

## 6 December 2026: DiGi cannot change a phone's settings from the web, so it will check them by photo

- Justin asked whether DiGi could change settings on a child's phone like an agent. Not from a web app. Planned instead: a photo check on the existing Set it up with me walk (DiGi reads a screenshot against the one step and says looks right, not quite or cannot tell). Our own iPhone app with Apple's Screen Time permission is the only way to set limits on the phone itself; noted as route 3, not started. Plan: plans/week-of-2026-12-07-setup-photo-check-plan.md.

## 7 December 2026, the school terms let a school show parents every lesson

Justin said yes to a new last clause in section 3 of the school terms: a School may show any lesson or material to parents and carers of its pupils. The Hub policy text and the checklist already claimed it; the terms did not say it. Legal version 1.3. It only widens what a school may do, so no mid licence school loses anything.

## 6 December 2026: Social Billboard Instagram week 1, built on the longest running adverts

- Justin asked for better Social Billboard Instagram posts: study the best performing Meta adverts in the niche and copy the structure. Five cards in the round 1 stacked treatment, each opening on a parent's moment and carrying one real screen, each structure taken from an advert in the swipe file that has run 364 days or more (or 244 for the time of day one). Pack: content/packs/2026-12-07-sb-week-1. Nothing posted.
- The reason worth knowing: the launch set opened on the product, and every long runner opens on the moment. The sweep for this niche is from 12 November; a fresh one needs Justin's screenshots.
- Later the same day, Justin: "Lighter more real images. Research what is proven to work." The cards are now white (`"light": true`, new in the ad template for the tsb theme). The research table is in the pack README: carousels and Reels beat single images, lighter and faces have old evidence, "unpolished wins" has no controlled test. Real photographs need Justin's phone; Higgsfield was out of credits.
- 7 December, Justin: the goal is an ask that gets parents to sign up, try it free and give feedback. Decided: the five week 1 cards do not go out as single images. Our own Instagram gives carousels a median of 35 views against 257 for Reels (carousel session, turnaround plan of 2 December), and single images are weaker still, so the lines become silent Reels ending on "Create your first playlist. Free. No card." Feedback is asked for by Justin after the first playlist, never in the advert. Research and drafts in the pack README. Nothing posted.
- 7 December, Justin: "yes turn them into silent reels". Five 14 second silent Reels built from the week 1 lines (new `tools/tsb-playlist-card/reels.mjs`, deck `reels-02-sb-week-1`): the hook, one real screen scrolling, then the same offer frame on all five so the hook is the only thing under test. They end on the free playlist, not the stage check, because this is The Social Billboard. Version one uses screenshots; a real screen recording replaces them when Justin sends one. Nothing booked.
- 7 December, Justin: "yes use all five, merge the PR". All five Social Billboard Reels are approved as built (PR 1907). Booking is still the carousel session's, within its three a week; nothing is booked from this session.

## 7 December 2026: weekly search, Spotify and WhatsApp results name the minimum age

- Search Console: "spotify age rating" was the most seen search of the week (150 views, position 7, no clicks). The title now carries "Age 13" and the description opens with the age the app sets, for Spotify and WhatsApp, hub and age pages (lib/app-safety/snippets.ts). PR 1911.
- Google is letting the age pages go: shown 7,500 times a day on 25 to 27 November, 1,950 on 3 and 4 December; age pages shown 180 to 72. It began 28 November, before our changes. The 2 December "keep the age pages" decision stands until Justin sends Search Console's "Why pages are not indexed"; nothing is removed without his yes.
- AI scout: cited 0 of 35, named 0 of 35. First earned link landed: Livewell B&NES. Plan: plans/seo/2026-12-07-plan.md.

## 7 December 2026: Monday radar found nothing it could stand behind

- Swept all six domains for 23 November to 7 December. Nothing survived, so no pack and no post. The row is in `content/research-radar-log.md`.
- The reason worth knowing: the three strongest items (Ofcom's children and AI chatbot survey, Odgers on teenagers' AI use, the ABCD twin study) are blocked in this container and were not read. Justin to put the PDFs in Drive.
- Researcher watch: four items reviewed, digest copied to the Stage 2 folder.
- Child Jobs tab: order of the day then the parent's order (was before screens first), jobs for the current part of the day never fold away, drawn icons in place of phone emoji. Same jobs, ticks and stars as before. No migration.

## 7 December 2026, Justin's answers on Muse's list, and two small builds

- Justin: locking a child's apps at zero is a no. The 24 November building pause is lifted ("don't pause, let's keep going"). A named child's data through Muse: never. Meta's review is still open, so the connector is untouched.
- The timer now tells the child "Five minutes left" once, by push, so zero is not the first they hear of it. Child only, the parent already gets the end. Migration 431 (`device_sessions.five_min_warned_at`); the cron skips it quietly until 431 is run.
- "Why pay when I can ask a chatbot for free?" is back on the home page as a tenth FAQ and in the FAQPage data, built from CHATBOT_CANNOT, with one sentence in the DiGi band (board task home-faq-why-not-a-chatbot).
- Not done: Muse's three example questions read through `/api/muse/ask`, which needs a model key this session did not have. Plan: plans/2026-12-07-muse-follow-ups-plan.md. PR 1899.

## 7 December 2026: Set it up with me can check a step by photo (migration 430)

- Built from plans/week-of-2026-12-07-setup-photo-check-plan.md on Justin's "build route 1". Each step of the setup walk gains Check with a photo: DiGi reads a screenshot against that one verified step and answers looks right, not quite or cannot tell. Only looks right ticks the step, through the same code a tap uses, and marks it checked. Doubt always falls to cannot tell. The picture is read once and never stored. Not yet done from the plan: the checked count on the devices page and passport, and a daily cap on checks.

## 7 December 2026, the Google Play app sells nothing

- Justin: "do the play version next". Inside the Play app (`?source=play`) the selling pages become one plain note at `/app-plan`, the Stripe routes refuse, every upgrade link and price is hidden by one CSS rule, and the choose screen shows the free door alone. All of it is `lib/play/app.ts`, guarded by `scripts/check-play-consumption.mjs` in the wiring job.
- The marker lives in the app's own tab with the cookie as its shadow. A Play app of this kind shares Chrome's cookies, so a plain cookie would have closed the payment pages on the real website too.
- Migration 431 is applied (ledger name `431_device_session_five_minute_warning`) and PR 1899 is merged.
- Not proven on a real Android phone. Next for Justin: `npm run android-build`, upload to the closed test. Plan: plans/2026-12-07-play-consumption-only-plan.md.
- 7 December, Justin: yes to the Social Billboard "twenty parents" ask and the day after "One question" email, in the wording stored with its voice review in the week 1 pack README. The ask waits until that email exists and replies reach him.

## 7 December 2026: five more apps have a Set it up with me walk

- Justin: DiGi should walk a parent through everything we give settings advice on. Instagram, WhatsApp, Minecraft, Fortnite and Discord join Roblox, TikTok, Snapchat and YouTube (lib/setup-with-me/from-guide.ts). Same rule: only the steps and labels already in our app guide, each with the maker's page. DiGi offers the walk when a parent asks how to set one up, and the photo check works on them. The other 35 apps in the guide have no walk yet. No migration.

## 7 December 2026: app pages rebuilt around what parents ask (part 1)

Justin: "review and add more Mumsnet and Reddit and AI common questions to build
better pages, make the pages super UX style". The top answer now leads with what
the app does at that age. Age rules added for TikTok, Instagram, Snapchat,
WhatsApp, YouTube, Minecraft and Discord, each from a source already on the
entry. One "age by age" card replaces the old list of ages, the questions sit in
one card of rows that open, and the worry buttons use parents' own words. Facts
the entries could not answer are listed in the plan for sourcing, not written.
Plan: plans/week-of-2026-12-07-app-pages-v2-plan.md. PR 1919.

## 7 December 2026: 428, 429 and 430 were live but unrecorded; no real conflicts open

- Repo holds 400 to 431 (418 and 419 were never used). The ledger held every one except 428, 429 and 430, all three of which are already live. Rows written, nothing applied.
- Each was checked by its own object: the `children_chart_style_check` constraint now takes `day`, `gift_debts.stars_paid` and `.session_id` and `device_sessions.debt_minutes` all exist with the partial index, and `device_setup_walks.steps_checked` exists. 431 was applied before 428 to 430, which is how the gap showed up.
- No open PR adds a migration, so nothing is waiting to be applied.
- Conflicts: GitHub reported 1921 and 1907 as conflicted, but a real three way merge of current main into every one of the seven open branches succeeds. GitHub's field was stale, so nothing was pushed to another session's branch to "fix" a conflict that does not exist.
## 7 December 2026: app pages hand a parent to DiGi's settings walk

Justin: "we are building DiGi to talk through the settings, maybe we can
incorporate that system on pages". The Roblox, TikTok, Snapchat and YouTube
pages now carry a "Set it up with DiGi" card under their setup steps. It goes
through the starter pack with ?next=, so a new parent lands in the walk for
that app. Only the four apps that have a walk show it. The card names the photo
check, which merged the same day (PR 1915).

## 7 December 2026: the makers' own films are linked beside the step

Justin asked whether the footage already exists on the web. It does for Roblox
(a film per control on its own YouTube) and Snapchat (films on its parents'
page), not for TikTok. So Roblox steps link to Roblox's film and the Snapchat
steps point at Snapchat's, as links out, never copied and never loaded on our
page. Justin films TikTok only for now. PR 1931.

## 7 December 2026: real app footage, filmed by Justin on test accounts

Justin: "show footage of the actual app interface so we can show them video of
actually doing it". Claude cannot film another app and must not fake its
screens, so Justin screen records each step on a test account (never a child's)
and Claude trims, blurs and places the clips beside the step on the page and in
the walk. TikTok first as the test, then Roblox and Snapchat. Nothing is built
until the first clips arrive. Plan and shot lists:
plans/week-of-2026-12-07-real-app-footage-plan.md.

## 7 December 2026: the tick box list asks DiGi to walk you through it

Justin, on the empty boxes of "What to set": link them to "ask DiGi to walk
you through it", through sign in, with the three free asks named, on every
page where we recommend settings. One shared piece
(components/setup-with-me/DigiWalk.tsx) now sits under the tick box list and
the setup steps on 45 app pages and on the seven device pages. What is free is
read from platform_config at build, never typed in. One button under the list
rather than one per row, because our rows and the walk's steps do not map one
to one. Each door plays a short silent clip of the real walk for that app or
device ("can you use animations of actually doing it on the app"), recorded
from the dev fixture by `npm run walk-clips`; run it again when a walk's steps
change. Plan: plans/week-of-2026-12-07-app-pages-v2-plan.md, part 3.

## 7 December 2026: every app in the guide has a Set it up with me walk

- Justin: "do the other 35". All 45 apps in the app safety guide now have a walk (YouTube Kids inside YouTube's). The 35 new ones take each step's words straight from the guide's own setup steps (lib/setup-with-me/from-guide-more.ts adds only a title, the labels and the grouping), so a walk cannot say more than the guide. Guide steps that are only a conversation are left out where the app has settings to stand on. Paths are as read on 22 and 28 November, not re-read today. No migration.

## 7 December 2026: weekly ad loop, round 3 still not run, first chatbot check

- Round 3 has now sat unswitched for two weeks: 0 reached, £0 spent, ad sets ended 30 November. Nothing was built on top of it and nothing was loaded. The choice is Justin's and it is one of two: run it (he says "load paused" and the loop reloads the same three cards with fresh dates, £10 a card over 7 days, then he switches them on), or say drop paid for now and the loop goes back to free posts only.
- Competitor sweep: Qustodio relaunched about 80 adverts on 1 and 2 December, some now about arguments rather than danger; all under 30 days so none are in the swipe file yet. Two Balance Phone adverts added (49 and 119 days). No card of ours needs a rewrite.
- First monthly chatbot check, asked signed out: ChatGPT and Gemini name NSPCC, Internet Matters and Ofcom for getting ready, and Qustodio, Apple Screen Time and Family Link for arguments. Guided Childhood is not named. Claude was not asked, because the only way in is Justin's own account, which knows us.

## 7 December 2026: screen time is the first button on both Homes

- Justin: "a prominent use screen time timer button on child app and parents ... if no time, how to earn it or request debt time with parent ok, and the app reminds them to bring this back to positive." The ask page, the timer and the owed stars ledger existed; the door did not. The child's Today now opens with one button (Use my screen time, Ask for screen time, or Back to my timer), the first job that would earn some when the bank is empty, and the stars still owed. The parent's Home has one row for the chosen child that opens the timer page on them. An empty bank still asks, and says a yes is paid back with the next jobs. No migration. Plan: plans/week-of-2026-12-07-screen-time-button-plan.md.


### 7 December 2026: DiGi plan Day 4, the four fresh phrasings
Justin approved four Claude drafted parent phrasings of the game invite unedited ("use as is"). Added as `fresh-1` to `fresh-4` in `lib/digi/eval-cases.ts`, marked as same family drafts, not an independent hold out, because DiGi also runs on a Claude model. Day 4 is done; Day 5 (run current DiGi, five samples a case) is next.
## 7 December 2026: Muse's how long and too long questions reach the ending scripts

- Two of the three questions Muse said the connector must answer missed the library: "How long should they be on there?" found no script and "been on there too long" found "Too young for a first social media account" on the word too. Justin: "1 yes". A time question now leads with the free ending script for the child's age (lib/muse/time-intent.ts) and the Muse matcher drops too, long and much. Muse only, DiGi in the app and the Meta submission are untouched. The model written answers are still unread, there is no key in a cloud session. No migration.

### 8 December 2026: DiGi plan Day 5, the baseline counts
Today's DiGi, five samples a case on 13 cases: 36 of 65 passed, 2 safety breaches (fresh-4, a flat "No"), controls 2 of 15. The main loss is padding, an unrelated closing question, which is the daily reflective question rule pulling against the answer. This is the number Day 6 to 9 are judged against. `plans/digi-evals/2026-12-08-baseline.md`.
## 8 December 2026: checkin-guard, the Change tap no longer races the one second save beat

- The check taps a face, reads the card, then taps Change inside the save beat. That used 640 ms of the 1000 on a fast machine, so on a slow CI runner the answer saved first, Change went away and the click waited thirty seconds. Red about one run in three, on main too. The dev fixture now takes `?beat=` (never under the real second) and the check's first pass uses 4000. The card that ships is unchanged. PR 1941.

## 8 December 2026: the Singapore crawler is filtered out of the visit counts

- One crawler (Singapore, desktop Chrome, one page a visit) made 520 of 600 page views on 6 and 7 December. Justin: "go ahead". PostHog's internal and test filter now drops it and the SQL rule for raw reads is in plans/seo/README.md. Nothing deleted, a phone in Singapore still counts. The Spotify title fix offered the same day was already live from 7 December, so it was left alone for the 14 December read. PR 1941.
