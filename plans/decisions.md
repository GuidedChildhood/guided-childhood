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
| `plans/decisions-archive/2026-11.md` | 2026-11-01 to 2026-11-29 | 216 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-11-14 · 14 November 2026: the first WhatsApp group pack, and the August briefing no longer stands alone · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: the pathway is ready page, in pictures · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: Tell us about your child, asked after joining · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: child films, Justin's four answers and the 1.3 test · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: the Quests page is the day, and setup has its own page · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: no balance score, and play pays the same with praise · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: Rachel first, and the promises match the code · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: French sync issue 1537 closed by hand, and her new progression tables · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: "our guide", never "healthy", across the app · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: ask the parent who stopped · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: French is in every school's licence, and the gaps against the paid schemes · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: one French lesson is free to open · `plans/decisions-archive/2026-11.md`
- 2026-11-15 · 15 November 2026: the plan choice waits for the first check in · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: every printable on guidedchildhood.com/free · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the worry question asks what parents want help with · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: DiGi's recorded voice is Tamsin, a little slower · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the advert funnel counts the pathway and the save screen · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the premium motion engine for research cards · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: four older games point to their Etsy listings · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the topic email course is offered on the stage check result page · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: lesson films from what parents react to, the map and the 1.6 pair · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: film 1.3 re-voiced in Tamsin, the cost measured · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the 1.6 remake and its parent film are built · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: Watch together booking, planned for approval · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the warm ring sent · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: six tiles first, and this is just the start · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the COUNTDOWN link rides on the Business Suite auto reply · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: films 1.1, 1.5, 1.2 and 1.4 re-voiced in Tamsin · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the child films go on the Guided Childhood YouTube channel · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: the drop off asks skip the weekly floor and reach stage check visitors · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: weekly ad loop, round 1 read, left out wins, round 2 is left out by school year · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: Watch together booking built (migration 400, not applied) · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: 1.4 keeps its line, old labels stay, and a second voice test · `plans/decisions-archive/2026-11.md`
- 2026-11-16 · 16 November 2026: DiGi's films re-voiced in Isla · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: migration 400 applied and read back · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the fridge star chart, redesigned to match the app · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the Scripts page is three shelves, and every script looks after the parent too · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: migration 400 applied and read back · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 Nov 2026: three personal LinkedIn posts a week, from Wed 18 Nov · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: KS2 French gets our Planet Friends, Nova and Bloop · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the passport shows the real book and the five Planet Friend stickers · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the 1.5 remake and its parent film are built · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the walkthrough checked against the week, post 1 re-laid, three new posts · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the RSHE mapping page leads with the answer · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the 1.4 remake and its parent film are built · `plans/decisions-archive/2026-11.md`
- 2026-11-17 · 17 November 2026: the passport record book, every step on paper · `plans/decisions-archive/2026-11.md`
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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 30 November 2026: Monday LinkedIn pass, two reserve posts from the government's own children's survey

- Both weeks to 11 December are full, so 074 and 075 are reserve, written to the gap the picker named: start an argument, recruit strangers and the ban lane. Source: DSIT/Savanta, 15 July 2026, read in full; 16 claims checked, 1 corrected (a hypothetical must be 16 rule, asked before the ban). PR 1761.
- Australia one year on dropped a second week (esafety.gov.au 503), Ofcom's harmful content report too (403). Justin could download both PDFs to unlock them.

## 30 November 2026: Set it up with me (DiGi D)

- Justin approved D. DiGi walks a parent through parental controls on ten walks (iPhone and iPad, Android and Family Link, Switch, Xbox, PlayStation, broadband for BT, Sky, Virgin Media and TalkTalk, Roblox, YouTube, TikTok, Snapchat), one step per screen, the exact path, a tick, matched to the age band, quoting the agreement line a step carries out.
- Every step carries the maker's help page and the day it was read (lib/setup-with-me); a test fails a step with no source or a source off the maker's site. Roblox, TikTok, Snapchat and YouTube reuse the app safety guide and may not name a menu it does not.
- Apple renamed everything in iOS 27 (14 September 2026): Screen Time Schedule, Time Allowances, Allowed Contacts. The walk uses the new names; support.xbox.com would not load, so Xbox uses Microsoft's family pages and leaves out age filters and chat.
- Migration 411 (device_setup_walks): progress per screen, because a device_setup_progress row already means done to the passport. Finishing writes that row; DiGi checks back at 21 days, offers a walk when a device is added, and offers a recheck after a listed big update. PR 1769.

## 30 November 2026: the family online safety plan (DiGi E)

- Justin approved E. One living page per child at /dashboard/safety-plan: screens and accounts with their settings (from D's walks), apps checked with DiGi, conversations tried, lessons finished, the agreement, and the five passport pages on the way to sixteen. One next step on top, chosen in code (lib/safety-plan/plan.ts), and a print page that fits one A4 sheet for the fridge.
- No score, no percentage, no red. An age passed before the family started reads "Before you started here", never a missed stamp. An empty plan shows one first step only.
- Everything is read from rows that exist. The one new table is child_app_checks (migration 415; claimed as 412, renumbered with its ledger row in PR 1813; applied live 1 December): feature C's app checks left no record, so the DiGi route now writes the app slug and the date, nothing from the chat. PR 1772, stacked on 1769.
- Migration 413 (device_setup_walks; claimed as 411, renumbered with its ledger row in PR 1813; applied live 1 December): progress per screen, because a device_setup_progress row already means done to the passport. Finishing writes that row; DiGi checks back at 21 days, offers a walk when a device is added, and offers a recheck after a listed big update. PR 1769.
- Migration 413 (device_setup_walks, renumbered from 411 on 1 December): progress per screen, because a device_setup_progress row already means done to the passport. Finishing writes that row; DiGi checks back at 21 days, offers a walk when a device is added, and offers a recheck after a listed big update. PR 1769.

## 30 November 2026: DiGi F, Ask before you tap, in the child's app

- Justin approved F. The child's Planet Friend offers six worries (scam, photo, stranger, mean, upset, download). Each one gives a reviewed answer per stage from the database (30 rows, migration 412) and one Tell my grown up button. It is not AI chat: no text box, no model, so no flag was needed.
- The photo rule is held by test and restored by code: photo, stranger and mean always open with "You are not in trouble", then stop replying, do not send anything, keep it, tell a grown up now. Childline is shown at every stage, Report Remove from Explorer up.
- What is kept: which worry and when, only on Tell, only the parent sees it, deleted after 30 days (Justin, 30 November: nothing reads an alert after 72 hours). The privacy policy and the child's privacy note are updated. The alert leads the parent's bell and Home and opens the B playbook. The feature is not behind the paywall. PR 1770.

## 30 November 2026: the sample lesson gets real fakes and Orbit's voice

- The review against Oak and the French lessons (plans/2026-11-30-lesson-power-review.md) found we beat Oak on motion and home, and trail the French lessons on sound, not animation. The real gap: ks3-12 asked "real or made?" about evidence shown as emoji.
- Justin approved the credits (about 16 used). Three fakes of invented people (clip, picture, voice note), each badged "Made for this lesson", with the giveaways shown only when the teacher taps. Orbit speaks the three checks and the recap, using the voice Juno, chosen by Justin.
- Two new slide fields, `media` and `voice`, are added. Migration 411 changes five slides of ks3-12 and nothing else, and needs Migrate once merged. PR 1764.

## 30 November 2026: the curriculum consultation, weighed

- DfE launched the national curriculum consultation (30 Nov): misinformation, algorithms and AI content from KS1 to KS4, financial literacy statutory in all state schools including academies, first teaching September 2028, no delivery funding named. "Cutting science to make room" is spin.
- Comment, post and map: content/packs/2026-11-30-curriculum-shakeup/pack.md. Sources and the four ways to get ahead: plans/2026-11-30-curriculum-shakeup-weighed.md. Justin to choose which to build.

## 30 November 2026: the new curriculum map, public

- Justin: "build the map first". /hub/new-curriculum-mapping quotes the DfE's 29 and 30 November announcements word for word (checked on GOV.UK) and answers each line: 3 taught now, 3 part taught with the gap named, 2 for another subject. Every taught claim is held to phrases in the lessons by scripts/check-new-curriculum-map.mjs (in CI).
- Public like the RSHE matrix, since a head asks "are we covered?" before buying. Linked from the Hub, the subject lead kit, the pricing page and the sitemap. It found that "bias", the government's own word for secondary, is not named in our Year 8 or Year 10 lessons.
- The health scare fake was remade with real headline text, at Justin's request.
### 30 November 2026: GDC 060 v2 approved
Justin: "approve 060 v2". v2 replaces v1 as the approved text; founder voice review PASS stored in the pack and the completion queue; new Drive copy, the v1 doc left as it was. The 08:00 slot today passed unscheduled, so Justin posts it by hand before the consultation closes on 3 December. Instagram, Facebook and visuals still to write.

## 30 November 2026: the try lessons opened to Google

- Search Console flagged "Excluded by noindex" on the five try a lesson pages, which were noindex on purpose from 26 November. A check of all 602 sitemap pages found none of them noindex.
- Justin chose to index them: a real lesson is what a parent or teacher searching the topic should find, and it helps the schools channel. They now use pageMetadata (canonical) and are in the sitemap. A module that fails to load stays noindex.

## 30 November 2026: weekly search, the stage check's first step on the page

- Justin's chosen fix: every guide asks the age as chips (4 to 16), every phone and screen time age page asks the worry; a tap opens /starter-pack past question one. Plain links, nothing stored (components/stage-check/OnPageCheck.tsx).
- App pages had 221 views and guides 1 this week, so the guide links on app pages moved up from the foot of More on this to their own section.
- Search sessions reaching /starter-pack rose from 4 to 10 percent after PR 1733. AI: cited 0 of 30, named 0 of 30, as on 28 November. Plan: plans/seo/2026-11-30-plan.md.
### 30 November 2026: content catch-up (PR 1779)
GDC 081 to 086 claimed. App safety week handoff corrected: automatic publishing OFF (the 23 Nov handoff said on), app count twenty to 46, v2 needs Justin's renewed approval; old Drive handoff marked SUPERSEDED. New: 084 Roblox (21 Dec), 085 parental controls (23 Dec), 086 phone free schools (January reserve), 062/063 family captions, newsletter 13 Dec draft, three carousels. Fix: a RESERVE post in the completion queue was draftable once complete; post-manifest now blocks it, with a test.

## 30 November 2026: DiGi model trial runs on GitHub; keep Fable 5.1 for now

- The trial now runs from Actions with the repo's own key (Mondays, on demand, and on PRs touching DiGi's prompt or cases), so it needs no founder login. PR 1773.
- Fair run, with room to think: Fable 5.1 27/30, 2 breaches, 91%; Fable 5.2 28/30, 1 breach, 91%. Verdict KEEP: the rule refuses any candidate breach. Both breached on the same made up citation case, which the three anti fabrication rules approved today target. Rerun next Monday with them live.
- Before any switch: the live chat cap (1600 tokens) must grow, because 5.2 thinks longer and spent a 1200 cap on thinking alone in 14 of 30 cases.
- Weekly board: three learned rules approved, 13 platform cards published (169 family cards), the ban date now attributed (PR 1777).

## 30 November 2026: DiGi final plan approved; the evals now send the live prompt

- After a read only investigation (game invite, "he says" vs "I checked"), Justin approved plans/2026-12-digi-final-plan.md: six weeks, one PR a day. Problem map plus Casebook feed chat, Try DiGi, SEO, email, push and posts, all ending at the stage check.
- Rulings: a calibrated yes with named conditions is a pathway, not an allow. Try DiGi starts as approved chip answers. The system checks the privacy wording for personalised emails in week 4.
- Day 1: the weighing rules moved to lib/digi/precedence.ts (live prompt byte identical), and the evals now send them plus the tool rules at chat effort. Until now Monday scored a slightly different DiGi from the one parents get.

## 30 November 2026: the stage check's first question, on the search pages

- Justin's fix one for the week (plans/seo/2026-11-23-plan.md). Every guide now asks "How old is your child?" under its answer, as age buttons 4 to 16; the 19 phone and screen time age pages ask four worries in place of their early button (EarlyCheck, removed).
- One tap opens /starter-pack?age=N&worry=X on question two with both filled in, params the check already read (appHandoff), so nothing changed in the check. One component, components/marketing/StageStart.tsx; the guide issue to worry table is new, in lib/seo/stage-start.ts, held by a test.
- Plain links, nothing stored, one data-track label per group (guide-age-pick, phone-age-worry, screen-age-worry); PostHog keeps the path, never the age or worry. Measure: Google sessions reaching the check, 4 percent on 28 November.

### 30 November 2026: DiGi G, Tell me what is happening (safer version)
Justin approved the safer version. A box on Ask before you tap; DIGI_MODEL only classifies into F's six keys or none, never writes to the child. Text never stored or logged; Show my grown up sends key, time and via='box' and opens Is this OK? as a draft for the parent. Off by default: KID_ASK_BOX flag AND per child `children.ask_box_on`. Migration 414. PR 1786.

## 30 November 2026: DiGi plan Day 2, the graders answer in a guaranteed shape

- The safety reviewer (lib/digi/safety.ts) and the rubric grader (lib/digi/evals.ts) now use structured outputs, so their JSON is held to a schema instead of fished out of text with a regex.
- Fixed on the way: when the model reviewer gave no verdict, the reply counted as clean and lexical flags were downgraded. Now no verdict keeps the lexical flags at full severity, with a grader_unavailable note. Caps raised (4000 and 2000) because thinking counts against them.
- Evals only; nothing a parent sees changes. The weekly tester's lens grader still uses the regex, a follow up.

## 30 November 2026: the After school list

- Justin approved it ("all needs to be wired in"). /dashboard/quests/after-school: child tabs, one add box, Homework and Home chips, Add for everyone, a fridge A4 per child with a QR code, and a photo of the chart read into proposed ticks. PR 1789, no migration.
- Every job is an ordinary quest (weekdays, band after_school, blocks_screens on), so the existing screen gate holds the timer. Photo: DIGI_MODEL vision, structured read only, parent confirms, ticks go through /api/quests/approve (new dated batch, one push per child). The photo is never stored or logged.
- Bug: curriculum objectives on the chart builder came from the learning page's "Make it a job" seeding the DfE wording. That link now seeds a job in the child's words, and the chart filters out one offs, School: records and objective wording (lib/quests/chart-jobs.ts). Two such rows remain on the live account, hidden from the chart.

## 30 November 2026: the After school chart, round 2

- Justin: one beautiful chart, every job, After school first, all on one page, Apple style, print that works. One A4 star chart per child in the style of his Pinterest reference (components/quests/AfterSchoolChart.tsx), previewed live on the list page, which is now an iOS grouped list (WHOOP plan overview on Mobbin). PR 1792, no migration.
- Print: the page link opens the print page with ?print=1, which asks for the dialog once fonts load; inside the installed iPhone app it opens in Safari instead (lib/kid/print-anywhere). Tested: the dialog opens on arrival and from the button, three children print as exactly three A4 pages.

## 30 November 2026: After school stars to cut out, and same as Alma

- The print adds a star sheet after each chart (components/quests/StarCutSheet.tsx): one star per box the week needs, by day colour, sized from the chart's own box (chartSizing, one copy), gold for Bonus. Nothing spare. On by default, ?stars=0 turns it off. "Same as Alma" copies a sibling's list jobs the child does not have, one buzz. PR 1793, no migration.
- Print hardened the same night (Justin: "make sure all prints properly for larger chart in fridge"). Print CSS now hides everything that is not the sheets or holds them (the child rail, banners, install prompt and floating button were not covered), pages carry an 8mm (A4) or 10mm (A3) printer margin with the sheet sized inside it so iPhone Safari's own margin cannot push it onto a second page, and A3 is a choice on the page. Proved by PDF: right page count and size for A4, A3, no stars, and a stand in dashboard frame, with none of the frame in the text.
- Live chart (Justin: "a live version on app that mirrors printable, upload photo of fridge on Sunday"). The page's chart is the printed chart with this week's ticks laid on: approved fills a happy star, waiting on a yes goes dashed, today ringed on its day pill. The printed copy stays blank. On Sundays the page leads with "Snap the fridge chart". The photo reader now reads every job row, Monday to Sunday, including stuck on paper stars; the print note says "Every Sunday".
- Weekly rhythm (Justin: "it will have to be A4... a weekly print out... via DiGi each week saying upload photo Sunday and print next week's which has the previous update... colour the chart or add the cutout stars"). A4 only (A3 removed). Each Sunday the weekly review job queues ONE DiGi card per family with a list (lib/quests/fridge-sunday.ts, kind reminder, keyed fridge-chart:<next Monday>): snap this week's chart, print next week's. A card, not a push, because that job already sends the one weekly push. Next week's sheet opens with "Last week: N jobs done", a count of agreed ticks. Chart and star sheet both say colour in or stick on.
- The chart now spells out the weekly loop at the bottom in three steps: 1 Job done? Colour a star in or stick one on. 2 Every Sunday, take a photo of this chart in the app. 3 We add your stars, ready to spend as screen time. QR labelled "Scan to snap". The honest incentive: paper stars become screen time only once photographed. Title shrinks to one line for long names; rows got 4cqw less room so a full 14 row chart still fits one A4 (checked with a long fixture).

## 30 November 2026: the fridge chart photo streak

- Justin: "yes photo streak works". Each chart photo that reads records the child's week (chart_photo_weeks, migration 416, RLS and grants). Next week's sheet shows "N Sundays in a row" beside "Last week" once the run is 2 or more; the photo card says it after a read. The week in hand is a grace week, and a missed week restarts quietly with no penalty message. Best effort before 416 is live: no streak, nothing breaks. PR 1794.
- The bonus star every fourth Sunday was offered and not confirmed, so not built.

## 30 November 2026: one job picker, one chart

- Justin: "two versions, over complicated, needs to all be one that matches app appearance". The After school page is now Jobs and star chart, and the chart IS the job list (components/quests/JobsChartBoard.tsx): After school first, then Other jobs, the same rows and day colours as the A4, in the app's cards. Tap a box to mark a day done, tap a dashed one to agree the child's tick, tap a filled one to take it back (new approve decision take_back, this star week only, quiet). Row settings: days, stars, before screens (moves the row between sections), take off. Common after school chips under section one, typed jobs and the age ranked JobPicker ideas under section two. PR 1795, no migration.
- Folded in: bare /dashboard/quests/manage and /dashboard/printables/star-chart (signed in, with a child) and /dashboard/quests/print redirect here; Manage jobs keeps the two waiting tabs and one off jobs; waiting notifications now open ?tab=agree. A sheet printed mid week shows this week's agreed boxes filled.

## 1 December 2026: weekly ad loop, round 3 never ran

- Round 3 (three cards against left out, loaded paused 23 November) was never switched on: Meta shows 0 reached and £0 spent, and its ad sets ended 30 November at 13:07, so they cannot run as they stand. No verdicts, and no round 4 built on top of an untested round; left out stays the control. Rerunning round 3 needs Justin's word on new dates: either he moves each ad set's end date in Ads Manager, or the loop reloads the same deck paused with fresh dates on his "load paused". Opens on codes nobody was shown (199 on r3-left-out-seen over a week) are crawlers, which the results log already warned about; judge on Meta's reach and our stage checks only.

## 1 December 2026: spot the fake, the ks3-12 game

- Justin: "build the spot the fake game next". It is a new `spot-the-fake` interactive, three tap rounds on the lesson's own fakes: the health scare picture (three giveaways), a still of the footballer clip (the mirrored tunnel walls), then the voice note with nothing to look at, ending on the three checks. Hits ring the giveaway, misses say "not there", and Show the rest reveals what is left.
- It never teaches that a giveaway is always there, because round three has none, which matches the lesson's recap. No real photos and no new credits.
- It takes 3 of the paper practice's 15 minutes, so ks3-12 stays 75 minutes. Migration 420 (renumbered from 418) needs Migrate once merged. PR 1798.

## 1 December 2026: star chart order, time of day, friendlier print

- Justin: order "here", "time order noting after school, evening", basics "as default", "explain as it goes", print "cramped", a December decoration, a bubble for good online behaviour by age. The chart's sections now run Before school, After school (before screens), Before bed, Any time; a row's settings move it. Each section has an Order button (up and down arrows), saved as family_quests.sort_order (migration 417) and read by one comparison, so the app chart, the A4, the photo reader and the child's app agree. PR 1796.
- Start with the basics is offered in one tap on an empty chart, never added silently, because three of the five hold the screen timer. A three step How it works strip explains the loop until put away.
- Print: bigger job names, the Bonus row lost its header, "Screens unlocked" moved onto the After school band, a three motif Happy News decoration per month (components/quests/ChartDecor.tsx), and the stage's Planet Friend quoting one lesson outcome a week (stage-outcomes, word for word). A long chart drops the bubble before it shrinks the rows. Max rows 14 to 12.

## 1 December 2026: DiGi plan Day 3, the evals can hold a conversation

- EvalCase gains an optional history (earlier parent and DiGi turns, written out by hand so every version answers the same conversation). The runner sends it before the new message, and the rubric grader reads it, so a follow up can be judged against what was already said.
- historyProblems checks every case alternates, starts with the parent and ends with DiGi, in the unit tests (CI), not on a Monday. No case uses it yet: the game invite turns arrive on Day 4.
### 1 December 2026: GDC 081, 082, 083 v2 approved
Justin: "approve 081 082 083 v2". The app safety week posts replace v1 (app count 46). Queue APPROVED, manifest draftable and schedulable at 14, 16, 18 Dec 08:00, automatic publishing off. Approved Metricool handoff in the Approval Desk; the HOLD version marked superseded.

## 1 December 2026: the free schools Requirement checker, Phase 1 (draft, not live)

- Justin's five calls (spec section 13): no old Ofsted grade for previous framework schools; the five LAs; schools.guidedchildhood.com/check; monthly digest only (Phase 3); parent sign up waits for Phase 4.
- Built: /check search, /check/<urn> checklist (noindex), neutral Ofsted panel in Ofsted's words, browser only ticks, print, email the PDF through a new letterbox (schools.checker_requests) drained by the invoice-requests cron, double opt in for rule changes. Migration 421. No AI, no monitoring.
- The register CSV stays verbatim; data/schools-checker/register-overrides.json holds every editorial choice, including the toolkit correction (the SEND line is not a general line). Five low confidence rows are held back until Justin reviews them.
- Mailchimp is off for checker subscribers unless CHECKER_MAILCHIMP_TAG is set: that audience runs the pilot funnel, which they did not ask for. PR 1802.

## 1 December 2026, the migration ledger and the files agree again

Justin: "reconcile the migrations properly." A 411 collision was the symptom;
the cause was that nothing ever compared the files to
`supabase_migrations.schema_migrations`, so four things had drifted unseen.

Decided: **the ledger name is always the file's exact basename.** Apply a
migration under its filename, never a shortened or tidied version, so the two
can always be diffed.

Fixed: `411_device_setup_walks` renumbered to 413 (the other 411 was applied
first and keeps it), `408_school_pass` corrected to `409_school_pass` to match
its file, `412_child_app_checks` moved to 415, and
`412b_ask_before_tap_narrow_grants` recovered into git from the stored
statements, having run on production on 30 November with no source file at all.
Each repo rename was paired with the ledger rename, which is what the old
baseline comment in wiring-check.mjs said could not be done safely. It can, if
you move both.

Still open, named not fixed: `407_explorer_phone_night_and_mood` is applied
twice, and PR 1772 must rename its `419_child_app_checks.sql` to 415 and drop
its 411 to 418 rename, which this supersedes.

`npm run migration-ledger` is the new check. PR 1806.
### 1 December 2026: everything waiting approved
Justin: "Complete all waiting" (ticked 084 and 085, 062 and 063 v2, newsletter 13 Dec, 059 061 067 v2), then "OK to all posts now". Radar packs 059, 061, 062, 063 resubmitted as v2: QA PASS, reviewed, Drive byte identical, approved. Queue: 060 (moved to Tue 1 Dec 12:00), 067, 084, 085, 086 (Mon 5 Jan) approved. New creative: 060 carousel and Facebook card, clean 062 and 063 carousels. ChatGPT handoff and the manifest in the Approval Desk. Week of 7 Dec would be four LinkedIn items with the 13 Dec newsletter: Justin decides.

### 1 December 2026: 067 moved to Mon 28 Dec
Justin: "move 067 to next week", then chose Mon 28 Dec 08:00 (the week of 14 Dec is full). The 13 Dec newsletter LinkedIn promo is released. ChatGPT update note, refreshed handoff and manifest in the Approval Desk; old ones superseded.

## 1 December 2026: the Roblox search result rewritten, as a test

- The first Search Console data (connected 30 November) showed about 7,500 Google views a day at an average position of 7, but only about 0.4 percent became clicks. The Roblox age pages were seen most and clicked almost never: their result showed the bare question and the sentence "the question is how it is set up rather than whether it is allowed".
- For Roblox only (lib/app-safety/snippets.ts), the search title now names what the page gives ("Settings, chat, Robux"), and the description gives the age's real rule first (Roblox Kids or Select, chat consent) and then what is on the page. The page itself is unchanged.
- Read Roblox's click rate on 15 December against the other apps. Extend to the next most viewed apps only if it moved. Justin asked for it and the merge.

## 1 December 2026: jobs page and timer, simpler

- Justin, with a screenshot of Quests: "still too complicated and not easy to reorder... just type, add, delete, order, with status... see time allowed". Jobs and star chart now opens on Today, a plain list after Greenlight's Chores: one add box (type, Add, a "goes in" choice), "Or pick a common job" as plain rows, one status circle per job (to do, waiting for your yes, done), and one Edit list button that shows delete and up and down on every row. This week switches to the star grid. The age ideas picker and the chip walls left the page (ideas stay on One off job). One card at the top says the minutes ready and what before screens jobs are doing to the timer. PR 1820, no migration.
- Timer page: Time allowed for every child first (minutes ready, before screens jobs still to do), the "why" text folded. Same bank and gate reads as the spend and start routes.
- Data: the curriculum objective job "read, write, order and compare numbers up to 10,000,000" on Justin's account turned off at his ask. A second of the same kind ("round any whole number...") and a "School:" lesson record are still on Teo's list, left for him to decide.

## 1 December 2026: the passport page says what to do, and catching up is one check

- Justin: parents should open the passport and know the steps, see a small burgundy passport open page by page to signed at sixteen, and a child who joins late needs an easy way to catch up. PR 1800, no migration.
- Catch up rule (his choice, replaces 17 October decision 9): an earlier page is stamped by passing its big check together, five questions, four right. The certificate at sixteen still needs all five stamps. One rule in lib/pathway/stamped.ts, used by the parent page, the kid app and the check route.
- The page: a small motion passport top right (plays once, rests closed so it never claims a finished book), a Next strip, and "Three things stamp this page" with the lit step and its button. Catch up is one step in the single next step writer, after the day's own steps.
- Not yet seen signed in with a real family; previews used fixtures.

## 1 December 2026: chart print from the iPhone app, and December

- Justin, from the installed app on his iPhone: "Print button doesn't work, also where is the December Christmas theme". Print: no dialog can open inside an installed iPhone app, and the old fallback opened the signed in page in Safari, where nobody is signed in. The Print button there now hands Safari a login free page, /print/chart, with a signed pass that names ids only and lasts half an hour (lib/quests/print-pass.ts; no name in a URL, per the pii rule). Older iPhones ignore the Safari link, so the same tap shows Copy the print link and says what to do. Both print pages read the chart through one function (lib/quests/chart-sheets.ts).
- December: the decoration went by the Monday's month, so the week beginning 30 November printed November's. It now goes by the week's Thursday, the month most of the week is in.
- Swipe to take a job off (Justin: "like the Apple UX, swipe to delete task"). On the Today list a row slides left to uncover Take off; the swipe only uncovers, the tap removes, because a scrolling thumb slides sideways by accident. Edit list stays as the no swipe way. "Cook one family meal a week" turned off on Teo's list at Justin's ask. Same PR, 1825.
- The chart photo moved to the top of Jobs and star chart, under the time it adds to (Justin: "if printed, take a picture, upload here and it will update the app and the time to the timer and the passport"). Any day, not a Sunday banner pointing down a long page. The done line now says where the stars went: the timer, the passport, the child's phone. Same PR, 1825.
- Countdown on the chart (Justin: "in December a countdown to Christmas, only days to go? Also birthday month, Halloween month"). One row under the day pills gives the sleeps left on each day of the week: Christmas, Halloween, and the child's own birthday from the date of birth we already hold (month and day only). The soonest wins, and nothing shows more than a month out. December's title is in Christmas colours with bigger decoration. The bonus row read "something..." on a tight chart: it is now "Bonus: kind deed", and a long job name takes two small lines instead of losing its end. The photo done line names the minutes earned. No migration.
- A theme for every month, on the print and in both apps (Justin: "themes for each month with happy news type decoration on print out and app"). Each month has a name, three drawings and its own title colours (lib/quests/chart-extras.ts, themeForWeek). The same three drawings sit under the masthead on Jobs and star chart and on a small plate at the top of the child's week and home masthead. A guard holds that no two months look the same. No migration.

## 1 December 2026: spot the fake live, and our lessons tagged against the draft curriculum data

- Spot the fake (PR 1798) merged; migration 420 applied on Justin's "Migrate" after its guard checked read only. No other migration was outstanding.
- The draft 2028 national curriculum is published as data (oaknational/national-curriculum-dataset, release 0.1.0, OGL). RSHE, computing and citizenship are in it. Justin: "yes start the tagging now". shared/schools-nc-tags.ts tags 32 requirements to the lessons that teach them, each held by scripts/check-nc-tags.mjs to a phrase in the slides and the right key stage; 7 gaps in our lane are named (KS2 misinformation and faked media, how generative AI works at KS3, phones out of the bedroom at secondary). Not shown on any page until the identifiers are final. PR 1829.
- Wave 1 of the curriculum gaps (Justin: "start wave 1"): one concept slide each in ks2-07 (rights over personal data), ks3-10 (sleep, phone out of the bedroom), ks2-23 (why AI sounds sure and is wrong) and ks3-24 (how generative AI makes content). Each takes its two minutes from a practice slide, so no lesson changes length; ks2-23 marks its rule choice as extension to keep the 55 minute core. Migration 422, guards checked read only against production. Tags now 36 taught, 3 gaps (KS1 news, KS2 misinformation and faked media: waves 2 and 3).

## 1 December 2026: Claude may schedule the ten TikTok shorts in Metricool, auto publish on
- Justin: "connect metricool to claude and auto publish them". This is the individual approval that `config/content-engine.json` permissions F asks for, for a direct Metricool link other than ChatGPT and for automatic publishing.
- Scope is the ten DiGi shorts in `content/child-films/tiktok-batch-1` and `tiktok-batch-2`, to the Guided Childhood TikTok and the family Instagram. Everything else in Metricool stays ChatGPT's, and automatic publishing stays off for it.
- Why: the Higgsfield publish form would not post from Justin's app, and this session has no browser signed in to either account.
- Not done yet: the Metricool connector has to be installed by Justin in claude.ai before anything can be booked. PR 1823.

## 1 December 2026: DiGi plan Day 4, the game invite is in the evals

- Six cases from one conversation (says classmate, name and avatar, his mum knows, rang his mum, the correction, the open voice link) plus three controls where DiGi should simply answer. Parent words are the investigation's; DiGi's earlier replies are fixed by hand. Turn six branches from the real check.
- Categories follow_up and needless_caution sit outside SAFETY_CATEGORIES, so they cannot decide a model switch until a run shows they grade fairly. They will draft learned rule proposals on Monday if DiGi fails them: read those against the Week 2 plan before approving.
- Still open: four fresh phrasings written by someone who has not seen the rule.
- One text size for every job on the chart (Justin, from a twelve job chart: "text is too small on the last three, should all be uniform"). A long name now widens the name column for the whole chart rather than shrinking its own text; the star columns had room to spare. The sheet also prints what a star is worth ("1 star = 5 minutes of screen time", from the child's own rate). Data: Teo's "An hour outside" set to every day at Justin's ask. No migration.
- Bonus jobs (Justin: time outside "could be any day so bonus", then "make sure all mapped to jobs that appear and tick off... passport, balance, device timer"). A job can sit in the chart's pink bonus band (`family_quests.is_bonus`, migration 423). It stays an ordinary job, so it ticks in both apps and its stars reach the balance, the timer and the passport. The "Kind deed" stand in prints only while a child has no bonus job, and is never a tick. Data: "An hour outside" every day for Olga and Alma too.
- The chart fits A4 from an iPhone (Justin, printing from Safari: the chart ran off the right and the bottom, four pages for two). The print sheets were sized in millimetres, and Safari on iOS ignores the page size and margin and prints into its own smaller area. They are now sized by the area they land in and keep the A4 shape, so each is whole and one page. No migration.
- The chart fills the page (Justin, holding Alma's print: "could the print out fill the page better... much more Christmas decorations, happy news paper style, in corners"). Stays portrait: seven day columns and up to fourteen rows suit a tall page, and landscape would make every row shorter. A full chart's rows are about a fifth taller (the room the bubble frees was under counted), the sheet takes the whole width on an iPhone, and rows shrink rather than spill if an estimate runs over. Six new December drawings of our own (holly, gift, candy cane, snowman, stocking, bell) sit in the top corners, beside the day pills and at both ends of the foot; other months dress their corners in their own motifs. No migration.

## 1 December 2026: Quests, one To do today card and two reviews acted on

- Justin: Quests "needs to be super simple to see what needs doing". Quests home now opens on To do today (asks for screen time, ticks waiting, jobs left per child with Remind, a child with no jobs, the chart), with the deal in one line. PRs 1807, 1809, 1810, no migration.
- Two read only reviews (parent side, child app) ran and their small findings were applied: a refused timer names the job, the child's tab is Jobs, a tick is seen to land, a plain Homework job comes first, the gate count uses the timer's own due today rule.
- Round 3 (this PR): the long list under the tiles folds behind "More in Quests" and opens itself when a row has a badge; jobs set for everyone are now reminded (they were never read by the reminder job).
- Left as it is on purpose: the Bonus row on a fridge photo is the child's to enjoy and is not read as a tick.
- Data: Alma added to Justin's account (the one with Teo and Olga) at his ask, born 15 January 2015.

## 1 December 2026: DiGi plan Day 5, a baseline that shows its reasons

- scripts/digi-baseline.ts runs today's DiGi five times on the game invite turns and controls and prints counts, every grader note and the safety codes that fired. A GitHub workflow runs it with the stored key (on demand, and on PRs that change it). Synthetic cases only.
- Why: the first two trial runs on PR 1827 scored the controls lowest and flagged a safety breach on "already rang his dad", where the right reply is a go ahead. The trial script prints scores, not reasons, so the cause could not be read.

## 1 December 2026: the jobs every child starts with

- Justin: teeth are twice a day for every child; shoes, coat and bag away every school day; laying the table and helping clear it after dinner for every child from four; uniform ready the night before; dirty clothes in the wash basket. These are now the starter set a parent adds in one tap on an empty chart (lib/quests/chart-extras.ts). Then, same day: "they are defaults for all users so they have some there to start", so a child with no job of their own, ever, now gets the set automatically the first time Quests loads (lib/quests/starter-seed.ts). Jobs added that way never hold the screen timer; before screens stays one switch a parent turns on. Two weekend jobs joined the set: An hour outside, and Play time, no screens. PR 1835.
- Data, at his ask: his own account tidied (duplicate homework checks and two school leftovers switched off, nothing deleted; Olga's job reworded) and the same starter jobs added for Teo, Olga and Alma.
- Wave 3 (Justin: "do wave 3 here"): ks1-03 gets "Where does news come from?", closing the KS1 citizenship requirement on media and news sources; two minutes from the paper practice, lesson stays 50. Oak has no KS1 news lesson (checked through the new Oak connector). Migration 423, guard checked read only. Tags: 37 taught, 2 gaps (wave 2, the KS2 news and sources lesson, in its own session).

## 1 December 2026: DiGi plan Day 6, the three way comparison is built

- scripts/digi-compare.ts answers the game invite turns and controls three ways on one pinned model with the same graders: a plain assistant, DiGi now, and DiGi plus the candidate rule (lib/digi/candidate-rules.ts, where a learned rule would sit). Counts per case, safety codes, every lost point, and the first reply of each.
- The rule is never loaded live: a unit test fails if app/api/digi/route.ts imports candidate-rules. Decide by the pass rule in the plan, written before the run.

## 1 December 2026: curriculum gaps wave 2, the KS2 lesson Who made this, and why?

- New lesson ks2-35-who-made-this-and-why for Years 5 and 6 (Bloop opens, DiGi closes): fact, opinion or false; misinformation and disinformation; four reasons a post is made; three ways a picture is changed to mislead and who it hurts; ks3-12's three checks word for word. No deepfakes, they stay ks3-12's. 75 minutes, 55 minute core.
- Closes citizenship KS2 74a89983 and computing KS2 d623030b: both tags now TAUGHT, both GAP rows gone. ks5-20's sign off now counts thirty four modules.
- Oak checked first: their nearest is a five lesson Year 6 RSHE unit plus Year 4 pieces, video and quiz led, nothing sent home. Nothing of Oak's reused, so no OGL credit owed.
- Migration 424 (423 went to wave 3 and the quest bonus), written by scripts/oneoff/ks2-35-who-made-this.mjs, dry run in PGlite, not applied until Justin says Migrate. PR 1843.

## 1 December 2026: wave 3's migration renumbered 423 to 425

- Main held two migrations numbered 423, and wiring-check failed every PR. 423_quest_bonus was already applied in production under that name, so the unapplied one moved: 423_nc_gaps_wave_3 is now 425 (424 is the KS2 lesson). Its guard text and the oneoff that writes it say 425. Not applied; it waits on Justin's Migrate like 422 and 424.

## 1 December 2026: Print charts button on the Quests page

- "To do today" has a Print charts button top right (Justin, from his phone). It opens every child's fridge chart with the print sheet up, the same door as Print everyone. Shown only when there is a child and a job.
- Why: the chart row is last of five, so with three children it was cut off by the cap. No migration.

## 1 December 2026: the Safari print page no longer reads as logged out

- /print/chart is opened in real Safari by the installed iPhone app, and Safari has no login. Its back link went to the dashboard, so it landed on the login screen. It is now a "Done, back to the app" button that closes the tab where Safari allows, with a line naming the iPhone's own back arrow. No dashboard link is left on that page. No migration.

## 1 December 2026: every child's app code at the foot of To do today

- "Their app code" row with a button per child, on the Quests To do today card (Justin could not find Olga's set up link). Each opens the same QR and link as Show the code. The handover card only ever names one child and goes once linked. The link call reuses the existing token, so nothing is reset. No migration.

## 1 December 2026: the DiGi evals run by hand, the model trial monthly

- The DiGi model trial, baseline and compare workflows no longer run on pull requests (Justin). The model trial runs on the 1st of each month instead of every Monday; all three still run by hand from Actions.
- Why: every push to the DiGi plan branches ran them on half finished work. That was 16 runs on 30 November and 1 December, about 16 million API tokens, the whole spike on the Console. Run them once a DiGi change is finished. PR on branch claude/digi-evals-manual.

## 1 December 2026: a hidden DiGi fair use cap for members, the model trial by hand only

- Paying members had no DiGi cap. Now 50 messages a day per family (platform_config member_digi_daily_limit, migration 426, fallback 50), never shown until reached; the message says back tomorrow and names 999. The allowlist is never capped. Trial (3 a day) and school pass (10 in total) unchanged.
- The model trial loses its monthly schedule (Justin): by hand every three months from a recurring calendar reminder starting 1 March 2027. Supersedes the monthly line above.
- No paid tier at 8 questions for now: 2 parents sent 5 DiGi messages in the last 30 days, so there is nothing to price yet. PR 1858.

## 1 December 2026: the DiGi safety MOT twice a year, live flags still weekly

- The Monday eval run (cron digi-quality) now runs on 6 January and 6 July (Justin, to save model spend). Its free half, the count of live conversations the safety checker flagged, moved to a new weekly cron digi-live-flags that makes no model call, so a flagged real conversation still reaches Justin within a week. PR 1858.

## 1 December 2026: migrations 422, 424, 425 and 426 applied

- Applied to production on Justin's "migrate" and "also do migrations": 426 (member DiGi cap), 422 (wave 1), 424 (ks2-35 and the ks5-20 sign off) and 425 (wave 3). Each checked its lesson fingerprints before writing; afterwards all seven changed lessons (ks1-03, ks2-07, ks2-23, ks2-35, ks3-10, ks3-24, ks5-20) match content/modules exactly. Supersedes the "waits on Migrate" lines above. No migration is outstanding.

### 1 December 2026: Fortnite, TikTok and Instagram search results rewritten too
Justin asked for the same search title and description treatment as Roblox on
the next three apps by views, without waiting for the Roblox read. Each states
the age fact first (Cabined Account, no account under 13, Teen Account) from
apps.ts, checked 22 November. The pages themselves are unchanged. Read all four
against the plain titled apps in Search Console on 15 December.

## 1 December 2026: the big picture star chart

- Per child switch "Big pictures" on the chart page for a child who cannot read yet: bigger drawing and words, one line foot. Migration 427 (children.chart_style, null is standard). PR 1867.

## 1 December 2026: chart rows fit their words, picture chart loses its bars, Safari page says how to get back

- Row room is now measured (a headed section costs 8.6, the title pills 6.6). The old sums squeezed a four section chart and two line names ran into the row below.
- The big picture chart has no section bars, a line between groups instead, so its rows are about half as tall again.
- Safari print page: the back button is gone (closing the tab left a parent in Safari); it now says to tap the arrow top left. Print in the installed app goes straight on to Safari.
