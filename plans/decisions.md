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
| `plans/decisions-archive/2026-11.md` | 2026-11-01 to 2026-11-28 | 210 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

- 2026-11-14 · 14 November 2026: the parent problem sweep, first ranked log · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: the answer series, email courses and child films, plan before build · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: Justin's answers on the answer series · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: the seven rules marketing video, weighed · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: James Smith on lead magnets, weighed · `plans/decisions-archive/2026-11.md`
- 2026-11-14 · 14 November 2026: the child film inventory (Prompt D) · `plans/decisions-archive/2026-11.md`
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

## Not yet rolled (the last 2 days, in full)

<!-- roll:index:end -->

## 28 November 2026: lapsed sign ups get a second chance at the founding rate

- No win back email had ever sent (32 lapsed, 0 sent): the win back sat below the weekly programme in the cron and never got the one weekly slot. It now goes first for lapsed parents.
- Win back 1 asks "what stopped you" in one tap. Win back 2 and 3 offer a free week back, once per family, never a discount (a cut off £7.99 for life would undercut the founders). Plan: plans/2026-11-28-founder-second-chance.md, PR 1742.

## 28 November 2026: search pages, the games batch and sixteen guides

- Justin: double down on what search brings in. Six games added to the app safety guide (Brawl Stars, Clash Royale, Call of Duty, GTA, EA SPORTS FC, Steam), 66 pages, every fact sourced at the maker, pegi.info or the UK store listing. PEGI's 2026 paid random items rule explains the new PEGI 16s.
- A rating based line (PEGI 18, PEGI 16) now reads as a rating, never as the maker's rule (`basis: 'rating'`).
- App specific FAQs (lib/app-safety/app-faqs.ts) on the eight apps PostHog shows ranking, each restating a fact sourced in apps.ts.
- Sixteen guides on DEVICE_ISSUES entries whose scripts already exist (phone in the bedroom, gaming stop, group chats, strangers and more). Guides carry FAQPage structured data and link to the matching app pages; the hub links every guide.
- New /llms-full.txt: the answers themselves with sources, from the same data as the pages. The new app slugs still need adding to WORRY_FOR_APP in handoff.ts (all gaming, game_chat).

## 28 November 2026: worry first emails, the app page question, the search page batch, RSHE posts

- The welcome and day 2 emails open with the script for the parent's own ticked worry (hand picked per worry and stage). 5 of 5 sign ups in 60 days had never opened a script.
- App pages ask the stage check's worry question under the answer and link up to two scripts; 66 new game pages, 16 guides and /llms-full.txt from a background agent.
- RSHE mapping already covered all 57 online requirements; six school posts drafted on primary source facts. The parent portal line (RSHE guidance paras 56 to 59) is the lead.
- Habit review top five saved in plans/2026-11-28-worry-first-and-search-pages-plan.md, for Justin to choose. PR 1740.

## 28 November 2026: the AI search system and the link strategy

- Justin asked to be cited as the answer and named as the service in ChatGPT, Claude, Gemini and Meta AI (Muse), with an agent and a backlink plan. The system is in plans/seo/ai-search-plan.md, the agent is .claude/agents/ai-search-scout.md, and there are 30 questions in content/seo/ai-prompts.json.
- Baseline: cited on 0 of 30 questions and named on 0. The app pages already answer in the first sentence, so the work is Bing and Brave indexing, trusted links and the brand entity, not rewrites. Google visits are 29 to 37 a day, but only 4 percent reach the stage check.
- The Monday SEO routine now runs the scout and updates content/seo/link-targets.md with three outreach emails for Justin to send. No bought links, swaps or fake reviews. Meta AI is tagged in PostHog and its crawlers are named in robots. PR 1744.

## 28 November 2026: the upgrade page answers "why not a chatbot" first

- Justin worried the product becomes a push button on AI. The upgrade page now leads, straight after what the family keeps, with a side by side table (a free chatbot against us, the chatbot given its tick for general advice), moves the eleven row parts list below the price, and adds "Why pay when I can ask a chatbot for free?" to the questions. The schools channel is the other answer: schools pay for evidence, which a chatbot cannot give.


## 28 November 2026: DiGi reads photos, behind a gate, and the model trial says switch or keep

- Justin: make DiGi a personal online safety adviser. Feature 1 of 4 (plan: plans/2026-11-28-digi-safety-adviser-plan.md). A parent can attach a photo; it goes to the model for one answer and is never stored, the thread keeps one line saying a photo was shared.
- The image gate runs first, in code: the parent's own words (no model call), then a fail closed classifier. A possible nude or sexual image of a child gets fixed words (do not copy or send it, us included; Report Remove; CEOP; 999) and nothing else is done with it.
- Model: the trial's switch rule is now code (trialVerdict) and shows on /dashboard/insights. No Anthropic key reaches a cloud session, so the numbers wait for Justin's button; the default stays claude-fable-5-1 until they say switch.
- Papyrus HOPELINE247 closed in September 2026 (administration). Taken out of DiGi's prompt. Still in KS4 lesson 29 (migrations 315 to 338): needs a curriculum fix. PR 1746.

## 28 November 2026: "Is this OK?" from a screenshot

- Feature 2 of 4. A cleared screenshot gets one shape: what DiGi sees, the warning signs by name with the words that show them (twelve, from CEOP, NCA and IWF guidance, held once in lib/digi/screenshot-check.ts), one rung of talk tonight / act tonight / report now, and the words for the child. Never safe or unsafe.
- The two day follow up is guaranteed: if DiGi does not book it, the route does after the reply.
- A gated photo also comes off the parent's screen. Seven eval cases (five made up screenshots, the no upload rule in words, a second gate case). PR 1748.

## 28 November 2026: "Something happened", the bad night entry

- Feature 3 of 4. Five situations (saw something explicit, asked for photos, threatened with images, bullied, a stranger). Each sends fixed words first, the same every time: the next ten minutes in order (calm, keep everything, do not confront, do not pay), then up to four UK routes. DiGi adds the words for the child and the next few days; the route books check ins at one and three days.
- Every route sits once in lib/digi/uk-routes.ts with where it was checked on 28 November. Childline, NSPCC, Internet Matters and police.uk refuse automated fetches and were confirmed indirectly: open them by eye once a term.
- Typed words reach the same playbook only when the safeguarding check also fires. The chat now links official routes and phone numbers, nothing else. PR 1750.

## 28 November 2026: app check before they download

- Feature 4 of 4. "My child wants Roblox": when a parent asks about an app in our guide as a decision, DiGi gets that guide's sourced facts (unconfirmed ones marked as such), one web search for changes since the guide's check date, and one shape: the real risks at this age, the settings to change first, a stepped pathway (never yes or no), one quoted line for the agreement, and the guide link.
- Only settings the guide lists; three eval cases, one of them for invented settings. Entry card "Before they download an app". PR 1753.
## 28 November 2026: eleven more games in the app safety guide, ahead of Christmas

- Justin: more long tail search before Christmas. Added Pokémon GO, Rocket League, Apex Legends, Valorant, Overwatch, Genshin, Free Fire, Toca Boca, Stumble Guys, Fall Guys and VRChat: 121 pages, every fact at the maker, pegi.info or the UK store listing, 28 TODO-JP-REVIEW lines where a page would not load (Epic, Blizzard, Meta, Garena).
- Rec Room dropped: it closed for good on 1 June 2026, so there is nothing to source.
- A store value of 'not listed' says a console and PC game has no UK listing, rather than "See the listing" with no listing behind it.
- Names fit the 60 character title rule: Genshin (slug genshin-impact) and Toca Boca (the Toca Boca World app).

## 28 November 2026: nine social and AI apps in the safety guide

- Search keeps sending parents to "is [app] safe" pages, so the guide gains Facebook, Messenger, X (Twitter), Reddit, Telegram, Kick, Yubo, Meta AI and Google Gemini: 99 pages, every fact at the maker, pegi.info or the UK store listing. All nine kept; none dropped.
- Adult oriented platforms state their own rule as a fact and the gap logic gives the pathway: Telegram's UK terms and Yubo (since 1 November 2025) set 18; X, Reddit and Kick set 13.
- Help pages behind a bot wall (help.x.com, reddithelp, yubo.live) are flagged TODO-JP-REVIEW, 11 new in all. The page heading "The parental controls X has" reads oddly for apps with no parent tools (Telegram, X, Kick, Yubo): a follow up. PR in the branch claude/apps-batch-social-ai.

## 28 November 2026: age pages for the phone question and the screen time question

- Justin: double down on search. /should-my-<age>-year-old-have-a-phone for 8 to 14 and /how-much-screen-time-for-a-<age>-year-old for 4 to 15, each with a hub, built like the app age pages (lib/age-questions). Every age has its own pathway, never the number swapped; never a yes or no.
- Screen time is honest about the guidance: the only UK number is the DfE 2026 hour a day for 2 to 5s (Best Start in Life); the CMOs (2019) and the RCPCH set none for school age, so those pages say so and name what matters more.
- AGE_NOTES for 7 no longer says "agree a two minute warning", which contradicted migration 371.

## 28 November 2026: the Christmas set, three search pages

- Justin: double down on search. Three guides for the biggest device day of the year: /guides/new-phone-for-christmas, /guides/new-tablet-or-console-for-christmas, /guides/christmas-screen-time-rules. Each stands on a DEVICE_ISSUES entry (first_phone, in_game_spending, holiday_creep) and ends at the stage check.
- Guides can now carry a checklist (`steps`), their own why, and named links; every setting named is one the device guides already hold (migrations 014, 077, 094). The checklist joins the FAQ structured data and /llms-full.txt.
- App pages now link back to the guides that name the app. The Christmas set leads the guide list through December; move it below the worries in January.

## 29 November 2026: a founder's SEO playbook, weighed

- Justin shared a Starter Story interview about a tracker app growing through Google, with no paid ads, and asked to build every SEO idea from it. It went through the feedback filter, and the verdict table is in plans/2026-11-29-seo-transcript-weighed.md.
- The biggest idea, a tool in the article, is adopted: the first step of the stage check now sits on guides and age pages (its own PR). A weekly question miner (.claude/agents/seo-question-miner.md) finds questions parents repeat on Mumsnet and Reddit, plus a monthly competitor sitemap gap.
- A link check of all 602 pages found 0 broken links; four unlinked pages are now in the home footer.
- Adapted rather than adopted: paid tools such as SEMrush (public sitemaps instead) and Google Trends (Search Console instead). Bing, structured data and AI drafting with checks were already built.

## 29 November 2026: the RSHE scheme that goes home, Phase 1

- Justin: the schools headline is "The RSHE scheme that goes home". He approved a class level weekly pick that holds no child data, and Phase 1.
- What was built is simpler than the plan. The 37 lessons already carry parent notes, and teachers already mark lessons delivered with the class names. So a delivered lesson now reaches that school's families on Home the same week: what the class learned, and the question for tea.
- Migration 410 was applied on "Migrate": share_ref on lesson_records and school_links, plus class_this_week(). A lesson shows only after the class has had it. PR 1758.
- Also merged: the habit fixes (day 3 "did you try the words", "when will you say it", a first win on setup) and the RSHE posts 068 to 073, all in PR 1743.

## 30 November 2026: Monday LinkedIn pass, two reserve posts from the government's own children's survey

- Both weeks to 11 December are full, so 074 and 075 are reserve, written to the gap the picker named: start an argument, recruit strangers and the ban lane. Source: DSIT/Savanta, 15 July 2026, read in full; 16 claims checked, 1 corrected (a hypothetical must be 16 rule, asked before the ban). PR 1761.
- Australia one year on dropped a second week (esafety.gov.au 503), Ofcom's harmful content report too (403). Justin could download both PDFs to unlock them.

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

## 30 November 2026: DiGi model trial runs on GitHub; keep Fable 5.1 for now

- The trial now runs from Actions with the repo's own key (Mondays, on demand, and on PRs touching DiGi's prompt or cases), so it needs no founder login. PR 1773.
- Fair run, with room to think: Fable 5.1 27/30, 2 breaches, 91%; Fable 5.2 28/30, 1 breach, 91%. Verdict KEEP: the rule refuses any candidate breach. Both breached on the same made up citation case, which the three anti fabrication rules approved today target. Rerun next Monday with them live.
- Before any switch: the live chat cap (1600 tokens) must grow, because 5.2 thinks longer and spent a 1200 cap on thinking alone in 14 of 30 cases.
- Weekly board: three learned rules approved, 13 platform cards published (169 family cards), the ban date now attributed (PR 1777).
## 30 November 2026: the stage check's first question, on the search pages

- Justin's fix one for the week (plans/seo/2026-11-23-plan.md). Every guide now asks "How old is your child?" under its answer, as age buttons 4 to 16; the 19 phone and screen time age pages ask four worries in place of their early button (EarlyCheck, removed).
- One tap opens /starter-pack?age=N&worry=X on question two with both filled in, params the check already read (appHandoff), so nothing changed in the check. One component, components/marketing/StageStart.tsx; the guide issue to worry table is new, in lib/seo/stage-start.ts, held by a test.
- Plain links, nothing stored, one data-track label per group (guide-age-pick, phone-age-worry, screen-age-worry); PostHog keeps the path, never the age or worry. Measure: Google sessions reaching the check, 4 percent on 28 November.
