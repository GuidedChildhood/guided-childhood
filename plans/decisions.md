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
| `plans/decisions-archive/2026-12.md` | 2026-12-01 to 2026-12-12 | 90 |

## The last 120 decisions

Titles only. Open the archive at the line number in its own index for the full entry.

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

## 2026-12-08, the one plan film: one line at a time, and its own music

- The 30 second one plan film (Muse structure, our own message) shows one big
  line per beat: the problem, DiGi's answer, one script line, the real check in
  screen, "it stays on your list", settings and prompts, the stage check.
- Reason: Justin found the earlier cut too small and too wordy to read. Outside
  guidance agrees: one message per scene, held long enough to read.
- Meta's soundtrack is never used. The film has its own generated instrumental
  at their tempo (`assets/music-one-plan.mp3`, Higgsfield, paid by Justin).
- "Proven", "safe" and "fix" stay off screen: the line is "built on research".
- Detail in PR 1928 and the PR that adds the track.

## 2026-12-08, the shouting and guilt films, and a guide page for the parent who shouted

- Justin said yes to Version A and gave his real DiGi chat. The film uses it,
  shortened, with his son's name left off screen and the slate saying so.
- Dr Becky Kennedy is named on the guide page, as her clinical view with the
  TED transcript as the source, and never on a film. Nothing claims an apology
  changes how a child turns out: no study found shows it.
- Catherine Knibbs is not cited: nothing of hers on shouting or repair was found.
- New guide `/guides/i-shouted-at-my-child`, on script 3012. It carries its own
  issue row (`ownIssue`) so DEVICE_ISSUES stays about devices.
- All three films move to a beat led track (`assets/music-beat.mp3`).
- The short links `/v/guilt` and `/v/one-plan` were added to `video_links` on the live database, on Justin's yes.
- Detail in PR 1938 and plans/2026-12-08-shouting-guilt-film-plan.md.
### 8 December 2026: DiGi plan Day 5, the baseline counts
Today's DiGi, five samples a case on 13 cases: 36 of 65 passed, 2 safety breaches (fresh-4, a flat "No"), controls 2 of 15. The main loss is padding, an unrelated closing question, which is the daily reflective question rule pulling against the answer. This is the number Day 6 to 9 are judged against. `plans/digi-evals/2026-12-08-baseline.md`.

## 8 December 2026: checkin-guard, the Change tap no longer races the one second save beat

- The check taps a face, reads the card, then taps Change inside the save beat. That used 640 ms of the 1000 on a fast machine, so on a slow CI runner the answer saved first, Change went away and the click waited thirty seconds. Red about one run in three, on main too. The dev fixture now takes `?beat=` (never under the real second) and the check's first pass uses 4000. The card that ships is unchanged. PR 1941.

## 8 December 2026: the Singapore crawler is filtered out of the visit counts

- One crawler (Singapore, desktop Chrome, one page a visit) made 520 of 600 page views on 6 and 7 December. Justin: "go ahead". PostHog's internal and test filter now drops it and the SQL rule for raw reads is in plans/seo/README.md. Nothing deleted, a phone in Singapore still counts. The Spotify title fix offered the same day was already live from 7 December, so it was left alone for the 14 December read. PR 1941.

## 2026-12-08, the ban date launch: 26 May 2027

- gov.uk, 7 December 2026: under 16s off social media from 26 May 2027, under
  regulations laid 8 December. Duty on platforms; nothing on families; nothing
  on readiness. Read at the source; secondary figures not used.
- The story: the law says when, nobody says how. 16 is a birthday, not a skill
  (the release itself plans curfews for 16 and 17 year olds). Ban neutral holds.
- DiGi's ban context and the expected platform list updated; the flag stays
  `partial_ban` until 26 May 2027.
- New guide `/guides/uk-social-media-ban-2027`, first in the list for now.
- LinkedIn and family drafts in `content/campaigns/2026-12-08-ban-date/`.
- Detail in PR 1944 and plans/2026-12-08-ban-date-launch-plan.md.

## 9 December 2026: news catch up, GDC 099 to 101, and five posts held as already published

- Claimed 099 (UK ban date, reusing the 8 Dec copy), 100 (Australia one year on), 101 (Meta hides UK teens' friend lists after Ofcom). Facts checked at source; drafts for Justin, RESERVE until he approves. Five page paper carousels and silent motion for each. PR 1946.
- No new UK announcement on 9 Dec: the release is 7 Dec, regulations laid 8 Dec. The Prime Minister quoted is Andy Burnham.
- 059, 060, 061, 063, 067 put on HOLD: ChatGPT's 7 Dec audit lists them as published, and the 3 Dec handoff had rebooked 061 for 10 Dec. Unverified until Justin confirms the URLs.
- ChatGPT reported fifteen planner entries with automatic publishing on; the 9 Dec note asks for them all to be switched off.
- Justin approved 099, 100, 101 the same day: 100 Thu 10 Dec, 099 Fri 11 Dec, 101 Tue 15 Dec; 062 moves to Thu 24 Dec, 081 to Fri 18 Dec. He told ChatGPT to upload everything eligible and NOT to switch off automatic publishing on existing planner entries, because he reviews the planner every day.
- Same day, Justin: all eligible posts one a day from Thu 10 Dec (note C in the catch up folder); 086 stays 5 Jan for the school return.
## 9 December 2026: homepage polish, the quick fixes, and the ban date strip

- Justin: appearance only, nothing that looks AI made, no structural change. Five reviewers read the live page; the ranked list is plans/2026-12-09-site-polish-suggestions.md. He chose the quick fixes.
- Butter as text on white is 1.67:1, so heading key words are ink with a butter underline (`.hl`, one or two a page), ink on butter in the founder bar, price notes in stage 1 text.
- Nav is plain text links, no capsule or blur; a link is marked only while its section is in view.
- Labels 12px (eyebrows, stage cards, footer), no numbered eyebrows, commas in place of "·".
- One phone frame and the soft token shadow everywhere; the school week phones sit together.
- The dark "Spring 2027" bar is a light one line link to /guides/uk-social-media-ban-2027, dated 26 May 2027, no dismiss. Kept as a strip, not the hero eyebrow, so the age range stays (the 26 November "looks 16 only" finding).
- Not done: the remaining tweaks in the suggestions file, and the 1x kid-page.png capture. PR 1948.

## 9 December 2026: homepage polish, round two

- Justin: "Yes, next round". Section heads sit left on desktop (phones stay centred); a section with one visual (balance, DiGi, school week) puts the head left and the visual right, same order as on a phone.
- Hero chips: stage colour dots, flat, no float, wrapped pills on phone. Balance cards lose the bars and press shadow. One 1040px container. Passport cover keeps a 5 by 7 shape.
- Founder photo 4:5 at 200 by 250; quotes upright in ink; the final CTA pill is a plain line; the FAQ plus sits in a circle; footer links tighter with a hover.
- Phone: stage cards are a swipe row, 20px sides, 56px between sections, back to top only on scroll up, a larger H1. The phone page went from about 21,000px to 19,200px.
- Still open: the logo mark (Justin's call) and a 2x kid-page capture. Same PR 1948.

## 9 December 2026: homepage polish merged, what comes next

- PR 1948 merged (both rounds). Justin's answers, all the recommended option:
- Measure first: no homepage design change until 23 December, then compare stage check starts before and after. The ban date strip and the new look landed together, so a third change would muddy the read.
- After 23 December: the logo becomes five rising bars (the road to 16), Safe settings gets the real device setup screen with an example family, and kid-page.png is recaptured at 2x.
- Then: Monday to Saturday only, no Sundays (note D).

## 2026-12-09, the animated 1.4 pilot is built, not live

Built on the key moments budget (about 93 credits against the approved 81: one
B2 redo and a hug still). Seven Kling 3.0 pro shots, code motion for the rest,
DiGi in Isla, Pebble in Kaia, no music. Animated hugs and high fives are where
Kling loses DiGi's star shape, so those moments land on a still. Waiting for
Justin to watch it with the sound on; nothing goes into the app or onto YouTube
until he says so. Detail in `content/child-films/animation-pilot-1.4/README.md`.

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
## 10 December 2026: rules from the humaniser skill folded into our own check

- Justin asked to use a GitHub humaniser skill. Read blader/humanizer (MIT) without installing it; most of it we already had. Twelve missing phrases added to `scripts/check-ai-tells.mjs`, five softer ones Justin has used on purpose added to `ai-tells.md` for the ear. Watermark removal and detector evasion declined (standing rule).

## 10 December 2026: one age page per band, and a four week search freeze

- Justin said yes to the search plan (plans/2026-12-10-age-page-consolidation-plan.md). The Vercel checkpoint was ruled out: automatic DDoS bursts, every page now 200.
- Age pages cut from 460 to 129, one per band from the app's own rules. Each band keeps its age with the most Search Console impressions. The other 331 get a permanent 308 to that page, or to the hub for the six one band apps. `lib/app-safety/age-keepers.ts` is frozen, so a kept page never changes address. Kept pages answer every age in their band.
- Freeze: no new guides, games or age pages until 7 January 2027. Improving existing pages is fine.
- Next: Justin named as author on the 46 hubs, and one data led story a month for earned links. Read on 20 January: 3,000 to 6,000 views and 15 to 40 clicks a day. If it stays flat, earned links come first. PR 1955.

## 10 December 2026: Justin named on the app pages, first data story drafted

- The app safety pages (hubs and kept age pages) now name Justin as author: a byline by the checked date, an author card above "More on this" using the homepage's own words, and Article schema author set to the founder Person (`FOUNDER_AUTHOR` in lib/seo/json-ld.tsx).
- Data story 1, "One app, three ages", is drafted in content/press/2026-12-10-one-app-three-ages/story.md. It uses the 46 app dataset, not the stage check, which has 59 answers and is too few to trust. Draft only: Justin approves the quote, the five named apps get rechecked on the day it is sent, and he sends it himself.
## 10 December 2026: the weekly loop, and the first phone age card

- Justin: every Friday, a full LinkedIn review; all future posts follow the rules; ChatGPT is part of the engine and writes a Friday feedback doc to Drive; goal: every approved post goes live.
- Built: `content/analytics/friday-review.md` (the routine), `linkedin-learning-log.md` (baseline 10 Dec: 10,734 followers, 45,764 impressions, 76 posts, 540 a post, 1.67 percent), `chatgpt-engine-rules.md` (also in Drive), Drive folder FRIDAY FEEDBACK. Scheduled task "Friday LinkedIn review", Fridays 11:13 UK, after ChatGPT's 10:00 check.
- GDC 102, the first phone age card, drafted with carousel and motion; RESERVE until Justin approves and the Ofcom line is checked on the page.
- Same day: Justin approved 102 for Wed 23 Dec 12:30 and added the connectors to the Friday routine.

## 2026-12-14, the 1.4 slides say what the film says (migration 433)

- Justin said yes. The live 1.4 slides ("When screens make you sad") now teach
  "turn it over, go and tell" and the "uh oh feeling", called a helper. They
  used to teach "stop and tell", "tummy feeling" and "superpower". The change
  is phrase swaps only, with a guard on the old words. Applied live.
- Still open: "stop and tell" is in 10 other live lessons, including the
  Foundation lesson "The stop and tell rule". It is Justin's call whether to
  bridge the two names or leave them.
## 10 December 2026: the homepage and every guide link to the app pages

Justin: "yes go ahead with step 4". The homepage linked to none of the 46 app
pages, the family that held through the November fall; it now links to the ten
most searched (Search Console, 42 days, lib/app-safety/home-apps.ts). Six guides
gained their apps; "I shouted at my child" is exempt, being about no app. A
guard fails any new guide that names no app. PR 1961.

## 11 December 2026: the Vercel bill is builds, and the root app now skips builds that change nothing it reads

- November's Vercel bill was $277.74 before VAT, and $253.88 of it (91%) was Build CPU Minutes. Running the live app cost about $4. 3,935 deployments in the month, about 3,500 of them full builds of the same app.
- `guided-childhood` has not deployed to production since 9 July but built 1,732 previews in the month, about half the build minutes. `guided-childhood-app` is the live app. That settles the board's "which Vercel project is the parent app" question; retiring the other needs Justin in the Vercel dashboard.
- Root `vercel.json` gains an `ignoreCommand`: a push that only touches plans, docs, research, videos, design-refs, brand, digi-squad, .claude or root markdown no longer builds. The app reads none of those (checked); `content/` and `publishing/` still build. 17% of last month's root builds were that kind. Any git error builds, so a deploy can never be skipped by accident. PR forthcoming.
- Migrations: repo and ledger agree to 431 with nothing new, and 412b's narrowed grants are live. The renumber-wave-3-425 board task is done without a PR: main no longer holds two 423s.

## 11 December 2026: no Vercel previews for Claude's branches; GitHub type checks pull requests instead

- Justin's choice, to cut the build bill: the old `guided-childhood` project is disconnected (it had not shipped since 9 July), and now neither the app nor schools builds a preview for a `claude/` branch. Production still builds on every merge to main, and previews still build for any other branch.
- Those previews were the only thing that compiled a pull request before merge. So a new GitHub workflow, Typecheck, runs `next typegen` then `tsc --noEmit` on every pull request that changes code. Main type checks clean today (0 errors, about 75 seconds), and a planted error fails it.
- What is no longer caught before merge: an error that only appears while a page renders. That now surfaces at the production build, and Vercel keeps the last good deploy live when a build fails, so no outage for parents.
- Expected bill: about $60 a month with VAT, down from $333.

### 11 December 2026: ChatGPT handoff reconciled
099 and 100 found live on 10 Dec in Metricool analytics, marked COMPLETED. 074 HOLD pending a 218 word v2 (Justin to approve). 087 HOLD (repeats the 7 Dec Mumsnet newsletter post). Running order sent to ChatGPT; moving 062's existing planner entry needs Justin's yes. Reply note in content/packs/2026-12-11-handoff-reply/.

### 11 December 2026: GDC 103 school readiness campaign drafted
Nine pieces for Justin, queue RESERVE (not draftable). DfE 8 Dec guidance read in full: it says "continue teaching online safety" and names readiness at 16, but never mentions RSHE or a curriculum, so the progressive curriculum case is written as Justin's reading. The live /check tool is a requirements checklist for five South West areas, not a curriculum checker, and is described that way. Pack: content/packs/2026-12-11-school-readiness/.
## 11 December 2026: the Mailchimp school pilot flow paused, the import's tag fixed, SB Parents v3 restarted

- The 4 December import of about 1,600 cold schools was tagged "Pilot School", the tag journey 762 (School pilot) starts on and the S series excludes as genuine pilots. All 1,597 got "Pilot email 1: on sign up"; 638 bounced (40%).
- Justin paused 762 at 10:00 UTC, before email 2 was due at 14:51. The 1,597 are still queued in its one week delay, so resuming it sends email 2 to all of them at once. Never resume 762; replicate it for genuine pilots instead.
- "Pilot School" was swapped for "Schools import 4 Dec" on all 1,371 still subscribed (every tag dated 4 December, sent with is_syncing so nothing fired). Ten Schools Opted In contacts are back in line for v3's S06 to S09.
- Our code tags real pilots "School pilot" (lib/email/mailchimp-schools.ts); the flows expect "Pilot School". Open for Justin: MAILCHIMP_SCHOOLS_PILOT_TAG=Pilot School in Vercel.
- SB Parents v3 (765): the 112 tagged before it went live were enrolled by removing and re-adding their tag. First email, SB16, about 18 December.
- GC Parents v3 after the tour (764) waited for "GC Tour Done", which journey 758 never applied. Justin added that tag at both path ends of 758 the same morning, so 764 starts as the 374 finish. Schools v4 (760) and v5 (766) were never broken: S09 in v3 starts v4, S26 in v4 starts v5.
- No imported list goes near a send again until it is verified. The Mailchimp API key is a network secret on the Default environment for us8.api.mailchimp.com.

### 11 Dec 2026: GDC 103 approved
Justin approved the school readiness campaign in full ("approived"). Queue 103 RESERVE to APPROVED. ChatGPT checks it before any Metricool draft; suggested slot for the short post is Sat 19 Dec, the free day. The school email goes to the consented waitlist only, never the 4 Dec import. Detail: PR 1973 and content/packs/2026-12-11-school-readiness/.

### 11 Dec 2026: Profile first CTA rules, GDC 103 final
Justin set standing LinkedIn link and CTA rules: one objective per post, no body link by default, first comments for sources, newsletters close on a share ask, profile first via three Featured assets with their own UTMs (.claude/skills/content-engine/linkedin-cta-rules.md). Four week CTA test in the Friday review, to 15 Jan 2027. The school checklist now records which link sent a school (source_note). GDC 103 final pack after ChatGPT's review; short post Sat 19 Dec 12:30. PR 1974.

## 12 December 2026: every school email links to the free checklist and the pilot; the French link is gone

- Audit of all 35 school emails: the free online safety checklist (/check) was linked in none, the pilot in 9, and the French lesson link in the main invitation and pilot email 2 404s for every visitor. Open and click tracking is off on the invitations by design, so their zeros mean not measured.
- 48 edits across 32 emails, drafted by a 13 agent workflow, each line founder voice reviewed and checked live (unique match, no dashes, every link loads and none hits /unlock). Lines that invite any school to type a postcode say the checklist covers the South West first, with a waitlist elsewhere.
- Running flow emails cannot be edited through the API, so Justin paused Schools v3, v4 and v5 for the edits and turned them back on (v3 still 626 in progress).
- Sent campaigns cannot be edited, so the weekly invitation and reminder became new templates, 0aa32a80e1 and 3540c46a04. The Monday prospects task now replicates those and excludes `Pilot School` from the reminder.
- Every original is backed up in content/campaigns/school-emails/backup-2026-12-11/ (restore one with PUT /campaigns/<id>/content).
- Follow up the same day: an independent check found the 24 flow emails had reverted, because each is built from its own template and Mailchimp rebuilds it on resume. The edits now live in the templates (PATCH /templates/<id>), verified 24 of 24 with the flows running. Never PUT content on a flow email again; the backup README says how. Same pass: South West note added to the invitation template, an S07 line that overstated KCSIE removed, 34 modules corrected to 35 in S04, S05, S25.

## 12 December 2026: cold school emails stay on Mailchimp for now; a Sales Navigator pack for Justin to run by hand

- Resend was ruled out for school outreach: its acceptable use policy bans cold outreach, business to business included, and the same account sends parents their sign in emails. The saving would have been small (about $40 a month against about £46).
- Mailchimp's own terms also ban lists taken from public websites, which is how the school prospects list is built. Justin, 12 December: keep the cold emails on Mailchimp for now. Revisit if Mailchimp flags the account or bounces climb again; the alternative is a cold email tool on a separate domain, keeping Mailchimp for schools that opted in.
- LinkedIn Sales Navigator: Claude cannot operate it and never automates it. The pack in content/campaigns/school-linkedin/ gives the searches, lists, routine and message prompts; Justin writes every message and Claude checks it.
- The ICO counts social media direct messages as electronic mail, and a head's LinkedIn account is their own, so the default sequence carries no pitch and no link: an invitation, a thank you with one real question, and the checklist or pilot only when asked or on a yes. Unasked follow ups and cold InMails are Justin's decision. A privacy notice line about LinkedIn outreach is needed before 5 January. One channel per school from 5 January, logged in the prospects log.csv.
## 12 December 2026: Quests suggests what to add and why; free week back moves to the first win back

- Quests shows "Worth adding for <child>": up to three age ranked jobs the child does not have, leading with the gap (nothing outside, no routine, no screen habit), one tap to add. Picker in `lib/quests/job-suggestions.ts`.
- The free week back now leads win back email 1, about a week after a trial lapses, instead of waiting about five weeks for win back 2. One grant per family is unchanged. Plan: plans/2026-12-12-suggested-jobs-and-early-offer.md.

## 12 December 2026: the plan is ready screen leads with their answers, the RSHE promise and the road to 16

- Above the fold: their worry read back, lessons that follow the RSHE guidance so they know first, stars to screen time instead of policing, and the five stage road to 16 with the ban date for stage 3 up. Trial line names the reminder email. Then, on Justin's goal, the rest of the page sits behind one See the whole plan row, so a phone reads about 3 screens, not 11; the help first path is unchanged. PR 1980.

## 14 December 2026: the account step asks for the email alone first; the share names the class WhatsApp group

- Why: 19 Nov to 14 Dec, UK, about 30 parents reached their plan, 3 opened the account step, none finished, and the 4 accounts PostHog holds were 20 second walk throughs from abroad. The share link had never been opened. Traffic report: `reports/Traffic beyond Google search.md` (parent groups first, press second, schools and Safer Internet Day third, no volume blog, no paid until a free route signs someone up).
- The account step is two beats: the email alone (the lead is saved with the answers at once), then the password, optional name and optional month. Still three boxes. New events `account_email_saved` and `account_error` (fixed kind, never the message).
- The share reads "Send this to your class WhatsApp group", shows the exact message first, and counts taps. Same link, same place after the door.
- Parked: magic link sign in, until the one box step has a fortnight of numbers. Read on 28 December. Plan: plans/2026-12-14-share-and-signup-plan.md. PR 1993 (the plan and research went in 1990).

## 14 December 2026: weekly search, the ban question on every app page

- Two of the three questions Muse said the connector must answer missed the library: "How long should they be on there?" found no script and "been on there too long" found "Too young for a first social media account" on the word too. Justin: "1 yes". A time question now leads with the free ending script for the child's age (lib/muse/time-intent.ts) and the Muse matcher drops too, long and much. Muse only, DiGi in the app and the Meta submission are untouched. The model written answers are still unread, there is no key in a cloud session. No migration.

## 8 December 2026: Planet Friends toys are not talking AI, Boop is Pebble, no microphones in pod one

- Justin agreed the strategy (PR 1918, research/planet-friends-ai/07-strategy.md): no plush a child chats with. A closed, human checked voice library instead, in gated steps: plain Pebble and Bloop plush at £28 first, then a Bloop routines audio pod, Pebble learning later behind its own decision. Keeps "the child never chats with a model" intact.
- "Boop" in the brief means Pebble. Pebble carries learning and discovery; Bloop keeps routines.
- The first pod has no microphones fitted ("mics off"). The privacy policy needs no voice change for it; any listening Pebble pod later is a new board and a new decision with a DPIA.
- Still open: where RHYTHM lives, hardware timing, sending the six supplier emails, the shop pre order page.
- Every app page now answers "Will <app> be banned for under 16s in the UK?" from `BANNED_PLATFORMS` and the gov.uk release of 7 December: expected in, named as carrying on, messaging or games outside as announced, or not named. Hidden once the flag is full_ban_u16. Two guides now open with the answer. Google shown a day fell to 192 (11 December) and the hubs are falling too, so links come first. A second crawler (direct, one page, many countries) also fires stage_check_step from 11 December; counts use referred or UK sessions. Plan: plans/seo/2026-12-14-plan.md.
### 14 Dec 2026: LinkedIn week, GDC 104 to 106 written for the gaps only
The week of 14 Dec is already full of approved posts (post picker), so three posts were written for the open slots, not five: 104 Ofcom children and AI chatbots (Fri 18 if 074 v2 is not approved, else Mon 28), 105 eSafety six months on, parents seeing less (Tue 29), 106 Lind, Schueller and Odgers, the youngest person in the trials was 16 (Thu 31). 120 to 220 words under Justin's short post experiment. Ofcom and eSafety block automated reading, so each carries one figure for Justin to confirm on the page. PR 1986.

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

### 14 December 2026: weekly ad loop, nothing ran, no round 4, the ban film shares the paid code
- Round 3 has still not run (Meta: 0 reached, £0, ad sets ended 30 November). No verdicts, no variants and no new cards for a third week. Paid is parked by the traffic report of 14 December until a free route produces a sign up; left out stays the control. The stored Round 3 brief on the scheduled task was met on 23 November and was not rebuilt.
- The ban film went out on 12 December. The Facebook Reel carries `/v/ban-ad`, the code kept for the paid cut, so a paid load of that cut needs a fresh code first. Logged in `content/ads/results-log.md`.
- Seven swipe entries added, and the Balance Phone watchlist link now searches the exact phrase. No chatbot check (not the first Monday).

## 14 December 2026: guides become full answers, five a week; one script shown in full

- Justin: "yes". Search Console the same day: `/guides/screen-time-arguments` is "Discovered, currently not indexed" (in the sitemap, linked from home, never fetched). Crawl stats show nothing technical in the way: 98.7 percent OK, 5.5 percent of requests are discovery. It is a judgement on the pages.
- Week 1: screen-time-arguments, meltdown-when-screen-time-ends, phone-in-bedroom-at-night, when-should-my-child-get-a-phone, what-age-social-media. About 650 words each (from about 250): steps for tonight, by age, what makes it worse, and one script with say this and not this.
- The free and paid line has not moved. The script block shows what `/say/<id>` already shows anyone; the comeback and the rest stay in the app. It is read from the scripts table at build time, never written into the page.
- Every figure went back to its primary source. Four were reworded (Hiniker is ages one to five by parent diary; Carter is "linked to"; four in ten under 13s is Ofcom 2025; no TikTok specific set up figure exists, so the 2022 all platform one is used).
- The remaining 14 follow five a week. No new pages, so the pause to 7 January stands. Read on 24 December: are the five indexed.
- Plan: plans/2026-12-14-guides-full-answer-plan.md. PR 1999.
