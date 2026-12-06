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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-01 | 28 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-11-18 · 18 November 2026: the child's passport page, the weekly email reminder, and honest evidence · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: the remade 1.6, 1.5 and 1.4 are live in the app · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: the Stage 2 film 2.1 is built, and kept out of the app · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: 2.1 goes to YouTube and the family account only · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: 2.1 is live on YouTube · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: the remade films come out, and the format is on hold · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: French lesson films, pilot started; both curricula reviewed · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: the top of the Quests page, redrawn · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: children on Quests are their letter on their colour, not their buddy · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: Quests setup is a settings list, not fourteen screens of cards · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 Nov 2026: the Evidence Reveal is the default for research led posts · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: the starter page's three fixes are drawn the way the app draws them · `plans/decisions-archive/2026-11.md`
- 2026-11-18 · 18 November 2026: Pebble has a voice, and 1.4 is the animated pilot · `plans/decisions-archive/2026-11.md`
- 2026-11-19 · 19 November 2026: search foundations (Phase 1 of the SEO plan) · `plans/decisions-archive/2026-11.md`
- 2026-11-19 · 19 Nov 2026: posting slots, the Sunday issue and the daily numbers · `plans/decisions-archive/2026-11.md`
- 2026-11-19 · 19 November 2026: homework and projects get reminders that lead up to the day · `plans/decisions-archive/2026-11.md`
- 2026-11-19 · 19 November 2026: the walkthrough fixes Justin chose, and two promises brought into line · `plans/decisions-archive/2026-11.md`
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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 2 December 2026: DiGi's word and step in get room to think

- Health sweep found DiGi's word had run 25 times since 8 September and stored no insight: the 900 token cap went on thinking, the reply was empty, the cron replied ok. Cap now 6000 in word.ts and moment.ts, the evals cure. Draft, unproven against a live call. PR 1870.

### 2 December 2026: public device setup pages, phase 1
Teardown move 3, approved by Justin. /parental-controls plus seven pages
(iPhone, iPad, Android, Switch, Xbox, PlayStation, home broadband), static.
The steps are the verified walks in lib/setup-with-me/verified.ts, rendered as
they are with source and checked date; lib/device-setup/pages.ts holds only the
page words, and its test fails on any step not in verified.ts. Linked from the
two Christmas guides, the Fortnite, Minecraft and Roblox pages and the app hub.
Fire tablet, Samsung, Steam and smartwatches wait on a verification pass. PR 1874.
### 2 December 2026: requirement checker, quick fill
Justin after using the live checker: too long to ask a status on every line, and
the answers did nothing (browser only, blank boxes on the print). Decided here:
a line asks for a status only where there is something to have in place today
(law or guidance, in force, applies to the school); "what inspectors look at"
and lines not yet in force are good to know rows with no question. A primary
goes from 38 questions to 28. One tap marks a section in place, sections fold,
and the answers come back as "Where you stand" on screen and at the top of the
print. Answers still never leave the browser, so the emailed PDF stays blank
and the page says so. Follow up: drop the boxes from the good to know rows in
the emailed PDF (parent app, lib/checker/pdf.ts). PR 1873.

## 2 December 2026: one minimum age table for every app

- `/app-age-limits`: all 46 apps in apps.ts, own minimum age, App Store, Google Play, PEGI, source and checked date (teardown move 4). Nothing added or changed in apps.ts.
- Not confirmed shown as such: `checked: false` shows no value; uncertain lines about a shown age or rating flag it (listed in lib/app-safety/age-table.ts, each tied to its line by a test).
- UK under 16 section only while `social_media_law` is `partial_ban`, from the GOV.UK release checked in facts-checked.md section F. FAQPage plus Dataset JSON-LD. Linked from the hub, every app page, llms.txt, sitemap.
### 2 December 2026: outside SEO check weighed; the age pages stay
An outside SEO check called the ~200 age pages duplicates and suggested
canonicalising them to the hubs. Search Console says no: the age pages earned
87 percent of app page impressions in 14 days (30,522 against 4,406). So each
age page is made more distinct instead, and the competitor teardown's move 5
is reversed. Flagship phone and screen time pages, age-first openings and
Search Console were already there. Verdicts in plans/2026-12-02-muse-seo-check-weighed.md.

## 2 December 2026: the public home page names the star chart

- Justin, on his phone: lessons lead the page, "surely we should have quests". The 25 November order stays; the star chart is now named and shown. Fifth hero chip reads "Jobs, stars and a shared timer", section 2 has a "A star chart for the fridge" card with a picture of the real print page, and on a phone the lessons block shows one line per age. Plan: plans/2026-12-02-home-names-the-star-chart.md.
- Print page (PR 1884): the yellow note no longer draws an arrow, because it read as a button; it names the app's icon as the way back.

## 2 December 2026: the star chart prints from inside the iPhone app

- Justin, from his iPhone: "nothing happens, it did not print", and "the back button at top does not take you back either". Both came from handing the chart to Safari. The installed app now makes the chart into an A4 PDF itself and opens the phone's share menu over the app (Print, Save to Files), so nobody leaves and there is nothing to come back from. Safari stays as the fallback where a phone cannot share a file. lib/quests/chart-file.ts.

## 2 December 2026, the checker is called the free online safety checklist

Justin: "free checker" did not say what it checked. The public name is now "free online safety checklist" (nav: "Online safety checklist"; school page, PDF and email: "online safety checklist"). The URL stays /check and internal code names stay "checker".

## 2 December 2026: LinkedIn posts get shorter and stop pointing at the comments

- Justin asked why LinkedIn views are low. Diagnosis: mostly platform wide, plus our long posts, the "source is in the comments" line and posting too often (`content/linkedin/reach-diagnosis-2026-12-02.md`, PR 1890).
- He chose: trim the ten queued posts (drafts in `content/linkedin/trim-pass-2026-12-02.md`, not approved until he says so), drop the comments line, and let Claude read Metricool analytics (read only, nothing else there).
- QA now holds a post that points at the comments, and the length band is 120 to 220 words (`config/content-engine.json`).
- His idea, adopted: each post ends its review with one question to him, and he writes one sentence over a marked line in his own words. Never invented for him.
- Open: posting days and time, the first phone age card.

## 3 December 2026: the short LinkedIn versions are approved, and the week is Tue Wed Thu 12:30

- Justin approved the ten short versions ("1 approve") and set GDC 061 for Thursday 10 December. Handoff for ChatGPT: `content/packs/2026-11-30-catch-up/chatgpt-handoff-short-versions-2026-12-03.txt`. Figures cut from a post sit in its first comment in his approved words.
- LinkedIn days are Tuesday, Wednesday, Thursday at 12:30 plus the Sunday newsletter. One call to action per post. DiGi is live and described as live. No series numbers. PR 1890.
## 2 December 2026, every checklist gap says who closes it

Justin: cover our gaps in the best way possible, and decide how to handle the ones we cannot fix. Each line a school can mark says Guided Childhood covers it, helps with part (and what stays with the school), or it is not ours, naming the owner and the best free official route. Rules: we claim "covers" only where the RSHE mapping proves it; we never say compliant; for gaps that are not ours we name no product and take no paid placement. A vetted partner list may come later, clearly labelled. The AI gap plan helper lives in the licensed Hub and sends line ids only. Plan: plans/week-of-2026-11-30-checklist-gap-help-plan.md.
## 3 December 2026: the child's job list reads like the chart

- Child Jobs tab: order of the day then the parent's order (was before screens first), jobs for the current part of the day never fold away, drawn icons in place of phone emoji. Same jobs, ticks and stars as before. No migration.
## 3 December 2026: sun and moon on the big picture chart

- Before school jobs wear a small sun, before bed jobs a small moon, and each time of day has its own row colour, so a child who cannot read tells the two teeth jobs apart. New moon drawing. Picture chart only. No migration.

### 3 December 2026: four more apps get search results written to be clicked
Pinterest, YouTube, Among Us and Snapchat, the next apps by Google impressions,
get the same age-first search title and description as Roblox, Fortnite,
TikTok and Instagram. Facts from apps.ts, checked 22 November. Read all eight
against the plain titled apps on 15 December.
## 3 December 2026: the day sheet, one day at a time

- Justin, after two mock ups: "Build best option you think works the best". A third chart style, `day` (migration 428): one A4 for today, a sun, a school bag and a moon down the side, one drawing, big words and one circle a job, a screen time bar after the home from school jobs. No week grid, no stars to cut out.
- The photo reader is told about both sheets and says which it sees, so a day sheet's circles become today's ticks through the same confirm and approve path. Both apps and the passport update as before.
- Evidence is guidance, not trials, for typically developing young children, so nothing claims an outcome. PR 1893.

## 3 December 2026: jobs seen on the passport, and a bigger small passport

- Justin: "easily seen on passport that quests are being done". A "Jobs this week" strip sits under the passport picture: a happy star on each day a job was done and agreed, the count that day, the week's total, a door to Quests. Same approved quest_ticks as everywhere, so app ticks and chart photos both land. Not part of the stamp rule.
- The small flipping passport in the header is a third bigger, each page shows its name, and each Planet Friend pops up in colour on its stage colour. Stamped or not is now told by the ring and a tick, not by grey. No migration.

## 3 December 2026: bigger job pictures on the day sheet, drawn by us

- Justin asked whether Higgsfield could make a better looking chart. The account had no credits, and of the three ways on he chose "go with your pick": draw them ourselves. Nine jobs get a small scene in the Happy News hand (the tooth with its brush, shoes by the bag and coat, the bottle by the tap), in `components/quests/JobPicture.tsx`. Day sheet only; any other job keeps its small icon. Nothing generated, no migration.

## 5 December 2026: the five a day's jobs row ticks when the jobs are agreed

- Justin asked whether the child's five to do fits the daily quests, syncs across both apps and updates from a chart photo. It fitted (the jobs row is the same job list) but only the child's own open app noticed the jobs were done. The approval now ticks it (lib/kid/jobs-step.ts, run from the one step every approval path shares), so a tap or a fridge photo updates both Homes at once. Bonus jobs never hold the day up. No migration.
## 5 December 2026: owed stars are a real ledger (migration 429)

- Justin: the timer "does not seem to deduct time used". Teo's 30 gifted minutes on 3 December took no stars and the next single job cleared the debt (080's "gesture, never a ledger"). Reversed on his ask: what stars cannot cover is owed, and each approved job pays its own stars back before anything is spendable. Covers a gift, a yes without enough stars, and the new Add time on a running timer. An early stop owes only the minutes used. Plan: plans/2026-12-05-owed-stars-plan.md.
## 5 December 2026: the child's star chart is the family's star chart

- Justin: "Alma's is not using the same chart, so quests, jobs and charts need to be the same". The child's My star chart page ran the August custom builder; it now shows the same sheet the parent prints (same reader, same jobs and order, the style the parent chose, this week's agreed stars), to look at or print. Changing jobs stays with the grown up.
- Not changed: the parent's older builder at /dashboard/printables/star-chart still exists. Flagged to Justin.

## 6 December 2026: the parent tabs measure themselves back to the bottom

- Justin, with a screenshot of the Passport page after coming back from Safari: the tabs floating mid screen again. The 1 December nudge (a one pixel scroll on return) had run and the iPhone kept its stale, shorter screen. Now the keeper also rewrites the viewport tag on return and, in the installed iPhone app, measures the bar against the tallest screen height it has seen and moves it down by the gap (--gc-bar-shift). Simulated only: it cannot be proven without his phone.
## 6 December 2026: the parent pages keep the child you chose, and a child's alerts can always be turned on

- Justin: "Olga's tab on parents shows some Teo's stuff". The data is separate (checked: every job and tick sits on the right child). The links between the parent pages dropped the child, so Quests, the timer, stats and the print fell back to the first child or to everyone. They carry ?child= now, Quests opens on the child in the address, and tapping a child's tab updates the address.
- Justin: saying yes to Olga's jobs "did not alert on her android phone". No child in the family had a phone signed up for alerts. The child app only offered them after a finished day, and a phone that had said yes but lost its sign up still read as on. Now a phone with permission signs up again by itself, a Turn on alerts row is always at the foot of the child's home until alerts are on, and the parent's jobs page says when a child's alerts are off.
## 6 December 2026: today's jobs tick on the child's home, time card straight under them

- Justin: "make sure child's app has simple day tasks now on day to do and that it shows time earned and timer is there quickly". The home only named the jobs and sent a child to the jobs page to tick. Now each job due today is a simple tick row inside the five's jobs step, with its minutes. My time moves up to sit right under the day, says what was earned today, and its button reads Ask for screen time when the bank is empty. The jobs page is unchanged.
