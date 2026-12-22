# The script service: plan and evidence

Twelve agents, 22 December 2026: matching, learning, app references, evidence, mechanism, two challengers, three designs, one judge.

BUILD PLAN: THE SCRIPT SERVICE, 22 Dec 2026

BOTTOM LINE
Build **Ten seconds**. Add Proof's cost and evidence block for calm reading, and Habit's four answers and "different words next". Fix one safety gap first: a typed blackmail or naked picture worry is sent to an AI model before any human help.

SCORES (out of 5, my judgement)
| | Ten seconds | Proof | Habit |
|---|---|---|---|
| Right words in ten seconds | 5 | 3 | 3 |
| Honesty | 4 | 5 | 5 |
| Wow in the first minute | 4 | 4 | 2 |
| Reason to return | 3 | 2 | 5 |
| Build size for one person | 4 | 3 | 2 |
| Total | 20 | 17 | 17 |

Ten seconds wins because its door is already on the dashboard layout. The other two improve what happens after the words.

VERIFIED TODAY (code read, SELECT only)
1. **Safety gap.** Right Now's typed box checks only hasCrisisLanguage before calling the model (app/api/rightnow/custom/route.ts). hasSafeguardingLanguage already lists "naked picture", "blackmail" and "sextortion" (lib/digi/safety.ts:102 to 111), but this route never imports it.
2. That box needs the model. The decisions log says the Anthropic limit was reached on 20 December, with access back on 1 January. Typed worries probably fail until then (inferred).
3. **"Something online" cannot be a normal tile yet.** Strangers online, grooming signs, sexting, image abuse, and "Added to a group by someone they do not know" all have edits waiting for a clinician or safeguarding lead (plans/script-review-2026-12-22/for-specialists.md).
4. **Trial gaps in the 95 starter scripts,** judged from titles:
   - no homework refusal script at any age
   - no sibling script at shaper or independent
   - no stopping script at explorer
   - 20 of the 95 have no push back line
5. 25 scripts are marked free but are not in the starter set, so trials cannot open them. They include 9650 and 9671, two of our best ending scripts.
6. /say/[id] already shows Say this and Not this to anyone with the link. That is a ready safe destination for emails.
7. Script 103 needs no rewrite. Its own first two sentences fit: "I can see you are really into what you're doing. Time is still up."
8. The push back field mixes coaching with speech ("Stay steady and warm: ..."). It cannot simply be shown as one big line.
9. The check in saves "Not yet" as worked = no. It also shows success if the server returns an error, because rateWords never checks the response (ConcernCheckIn.tsx:291 to 302).
10. 38 profiles: 1 member, 1 live trial.
11. The 130 everyday edits are recorded as live (migration 436). Script 9673 still says "her" and "sleep is worse with it there even on silent".

THE EXPERIENCE
Moment button, tile, the line, their push back, done. Later, when calm: why it may help, what often happens without a plan, and how sure we are. Next day: did you say it, then how did it go. Next time: the same words, or different ones.

THE FIVE PULL REQUESTS

**PR 1. Safe before clever** (small, no migration)
- Files:
  - app/api/rightnow/custom/route.ts: safeguarding check before the model, returning fixed help (CEOP, 999, the school's safeguarding lead, keep the messages)
  - lib/scripts/nudge-server.ts: skip only_on_signal scripts, and send only what the parent can open
  - app/api/email/cron/route.ts and lib/email/worry-script.ts: link to /say/[id] when the script is not in the starter set
  - new scripts/check-script-safety.mjs, added to wiring.yml
- Accept when:
  - 12 typed phrases on naked pictures, blackmail, grooming and self harm return help with the model switched off
  - every email and nudge link opens as member, trial and lapsed
- Risk: word lists miss phrasings. Keep a visible "Need urgent help?" link on the sheet as well.

**PR 2. The front door** (medium, no migration)
- Files:
  - new lib/scripts/moment-picks.ts: tile, stage, one to three script numbers, never the words
  - app/api/rightnow/route.ts: use the picks and return the push back; drop keyword scoring for listed tiles
  - components/rightnow/RightNowButton.tsx: tiles, line, push back; Share and Print move under "More"
  - ConcernCheckIn.tsx and checkin/page.tsx: "Did you get to say it?" Only a yes leads to "How did it go?" "Not yet" saves no rating. Check the save worked.
  - new scripts/check-moment-picks.mjs
- Show whole opening sentences up to about 90 characters, then "More words". Show the push back at body size, as written.
- "Something online" opens PR 1's fixed help, not a script, until a specialist signs off.
- No match at that age: "Written for a slightly younger child. The words may still help."
- Accept when:
  - every tile and stage gives an openable pick or that honest label, as member and trial
  - no pick is waiting for a specialist
  - the first line is visible without scrolling at 390 by 844 and 320 wide, including larger text
  - no model call on tile taps
- Risks:
  - trial gaps force neighbouring ages unless Justin opens more scripts
  - logging an open can use one of a school pass family's ten scripts (api/completions), so a crisis tap should not count

**PR 3. Proof, on three scripts** (medium, one migration)
- Start with 9673 (phones at night, 11 to 13), 9650 (endings, 4 to 7) and 9671 (agreeing the stopping point, 8 to 10).
- Files:
  - migration: first_line, cost_line, gain_line, sure_line, sources, evidence_checked_at on scripts
  - new components/scripts/FirstWords.tsx
  - app/(marketing)/scripts/page.tsx: words, one push back, proof, then sign up
  - components/scripts/ScriptDetailView.tsx: push back directly under the words; cut the duplicate buttons
- Draft for 9673, for Justin:
  - What often happens: "Across 20 studies, children with a device within reach at night were more likely to be short of sleep, even when they were not using it."
  - What to try: "One agreed place for every phone, yours included."
  - How sure: "Fairly sure there is a link. Less sure how much is the phone itself. We have not tested our own scripts in a trial."
- Accept when:
  - every number has an opened source, age and limit beside it
  - an empty field shows nothing, never filler
  - every script shown publicly opens in a trial
- Risk: the 9650 and 9671 study covered 28 families with children aged 1 to 5. At 8 to 10, say plainly that we have no good study.

**PR 4. The loop** (largest, one migration)
- Files:
  - migration: script_tries (child, script, wording version, said, how it went, source, date) and digi_reminders.script_sort_order, with row security
  - new lib/scripts/next-words.ts, with tests
  - lib/pathway/recommend.ts: "used" no longer retires a script
  - app/api/scripts/when/route.ts and app/api/cron/digi-reminders/route.ts: send the line itself and open the exact script
  - the "how did it go" replies in ConcernCheckIn.tsx
- Rules, for this child only:
  - It helped: keep it first
  - Sort of: open on the push back
  - Not this time: rest it 14 days and show the next
  - Not yet: change nothing
- "Not the right words" shows the second pick straight away and logs tile, stage and script only.
- Mark the 21 existing ratings as mixed and leave them out.
- Accept when: tests cover all four answers, two siblings never share an answer, and a reminder opens its own script.
- Risk: it touches Home's recommender. Limit it to turning off and bedtime first.

**PR 5. Learning and new research** (medium, one migration)
- Files:
  - migration: script_versions
  - script-refresh and knowledge-refresh cron routes: log the stop reason, and warn when real demand gives zero drafts
  - script-candidates approval route: editing, a push back line, starter set choice
  - insights board: old and new wording side by side, source, one tap restore
- A reviewed radar study becomes a proposal naming the script, the finding and its limits. Nothing goes live without Justin.
- Accept when: a truncated reply shows as a failure, an approval saves a version, and restore returns the exact earlier wording.
- Risk: noisy proposals. Cap at three a week.

EVERY PARENT
Test PR 2 with five parents, including one with a child with additional needs, one who shares care, and one who finds reading hard. My proposed bar: four of five say the first line within ten seconds of opening the app. Then repeat the review before widening.

DO NOT BUILD
- more scripts, beyond gaps the picks check proves
- a new screen, tab or script chatbot
- points, streaks or scores for parenting
- public ratings, "proven", or ranking across families
- predicted outcomes or frightening costs
- embeddings, offline mode, tone choice or home screen widgets yet
- a trial study yet: there are too few families
- changes to the new day one flow or the four day trial while its first 20 parents are being judged

JUSTIN DECIDES
1. Raise the Anthropic limit now, or wait until 1 January.
2. Name the clinician or safeguarding lead for the 97 waiting edits, and approve PR 1's help wording.
3. Which scripts to open to trials: 9650, 9671 and 9673, plus homework, sibling and explorer stopping picks.
4. The tile names and the full picks list, read in one sitting.
5. The PR 3 evidence copy, and both edits to 9673.
6. Whether a crisis tap should be free for school pass families. I recommend yes.
7. The 14 day rest, which is judgement, not research.
8. Who rewrites "ask families to wait" before the under 16 social media ban, reported for 26 May 2027. I did not recheck the date.
9. The claim: "Built on methods tested in trials. We have not yet tested our own scripts in a trial."

INFERRED OR NOT CHECKED
- Ten seconds is not timed, and I viewed no live screens.
- Research figures come from the evidence audits; I did not reopen the papers.
- Trial gaps come from titles, so reading the scripts may fill one or two.

START WITH
PR 1, then PR 2. Stop and watch five parents before PR 3.

Nothing was written, sent or changed.

---

# Appendix

## Challenge to the audits

BOTTOM LINE
Both audits are mostly sound. Seven claims need correcting, and the biggest omission is scale: one member and one live trial today. I re-ran the repo's own functions on the 343 live scripts and re-queried the database, SELECT only. Nothing was changed.

VERIFIED: HOLDS (matching audit)
- Route: concern to one of eight categories, 100 + 10 per flag, daily rotation of ties (recommend.ts, recommend-pick.ts).
- All 12 "Today's pick" results match mine for 22 December.
- 44 of 47 children have tied top concerns.
- Email: 75 worry and stage pairs, 35 off stage, 47 pointing to a non-starter script. The email cron has no starter filter (route.ts:145).
- Fix of the week: 49 of 87 first scripts are off stage, including the first fix at 16+.
- No moment tile: 86 (33, 28, 25). The three misfiled timer scripts are real. "game-chat" resolves to gaming.
- 95 starter scripts, 248 hidden from trials by row security. The script page calls notFound().
- 230 have no recorded showing, opening or completion. 0 of 343 have embeddings.
- 15 of 21 reminders went to 3 free accounts whose trial had ended before sending.

VERIFIED: HOLDS (learning audit)
- Every count I re-ran matches: 57 completions, 21 ratings (13, 7, 1), 9 accounts, 19 scripts, one account with 10 of 13 yes, 0 pins, 0 reminder answers, 0 candidates.
- script-refresh: 13 logged runs, none produced a draft; the last failed on the usage limit. knowledge-refresh: 6 logged runs, 0 drafts, no candidate rows.
- digi-word hit the limit on 18 December and still recorded ok.
- Unparseable replies become an empty list. Approval omits the push back line. There is no scripts version table or updated_at.
- "Proven" uses the model's own estimate (wisdom.ts:202, 299). Script wins count rows, not families.

WRONG OR OVERSTATED
1. "The app never uses it." True of WORRY_SCRIPTS only. The app has a second hand-picked map in device-issues.ts, used by Tonight and fix of the week. Fix: merge the two, not add a third.
2. "Tonight: no stage sort." Partly wrong. worryScriptTitles puts issues matching the child's age band first, and a first phone goes to the phone plan. It does not sort by script stage.
3. "DiGi's model can choose among three candidates." Understated. DiGi also gets the matched issue's scripts (digi/route.ts:651 onwards) and the recommended next step. The 3 of 12 score tests the matcher, not DiGi.
4. "Timer push: first turning-off script." It rotates: pinned first, then never sent or longest ago (nudge.ts). The query has no order, so the starting point is arbitrary.
5. "The timer route could send a sensitive script." Not today. None of the 12 flagged scripts classifies as turning-off, and none has been sent. The weekly fallback could, but only when the recommender returns nothing. Still add the check.
6. "A 'no' changes nothing, and worked is read only by DiGi, wisdom and insights." Incomplete. The recommender ignores it, but the revisit shelf brings back "no" and "somewhat" for that family (shelves.ts:93). word.ts, weekly-review.ts and management-review.ts read it too.
7. "Filling embeddings makes meaning count." Not alone. match_scripts exists in the database, but no app code calls it. It needs wiring into search and DiGi.

SMALLER CORRECTIONS
- Off-stage fixes with an on-stage alternative: I get 27, not 25.
- The latest check in shift covers the week of 30 August but was written on 6 September.
- Not filtering research on active has no effect today: all 154 rows are active.
- Search results depend heavily on wording. For "found naked pictures on his phone", the sexting script was not in my top six at all. "Secret iphone from grandma" returned nothing. The safety finding is therefore worse than reported, but "3 of 12" is not a stable score.
- "1 of 12" is one day's rotation. The other days were not tested.
- Trial gaps are wider. No starter script is recommendable for:
  - shaper: staying safe, school and AI, routines
  - explorer: school and AI, routines
  - independent: school and AI, social media

IMPORTANT, MISSED BY BOTH
1. Scale. 38 profiles: 1 active, 1 live trial, 4 created in 30 days. Ranking by outcome cannot work yet. Judge matching on a fixed test set.
2. The day 3 email already asks whether the words helped (templates.ts, triedTheWordsEmail). It links to the same script, so a trial parent sent a non-starter script cannot see it. It also says the answer shapes what DiGi suggests, though the recommender never reads it.
3. The access list and row security disagree. hasFullAccess lets listed test and founder logins in, but the scripts policies do not know that list. A listed account with a lapsed trial would see no scripts, so test accounts can mislead.
4. Reminders check access without the email address (script-week, nudge-server), while middleware includes it. A listed account is treated as unpaid by one and paid by the other.
5. New scripts from either founder route are not placed in the starter set, so trial parents would not see them.
6. Nothing refreshes script embeddings after an edit: the table has no trigger. Any backfill would go stale.

INFERRED
- Zero drafts probably means truncation: 3,000 tokens for up to five full scripts, and a missing closing bracket gives an empty list. The stop reason is not logged, so this is unproven.
- DiGi chat uses the same key variable as the failed jobs, so it is probably affected until 1 January 2027. I did not test it.
- Some of the 15 reminders may have gone to Justin's own accounts. I did not check, as that means reading emails.

NOT RE-CHECKED
- Audit 1's exact search wordings
- "44 routine scripts have no signup tile": the count of 44 is right, the full tile path was not traced

REVISED ORDER
1. Raise the limit, then log the stop reason and warn on zero drafts.
2. Never send a script the parent cannot open: email, day 3 and reminders.
3. Lead naked pictures, blackmail, self harm and grooming straight to the right words and help, on every plan.
4. Merge the two hand-picked maps into one, by worry and stage, used everywhere.
5. Turn the 12 problems into a build check, with several wordings each, as member and trial.
6. Then versions, ratings and research proposals.

## Challenge to the evidence

VERDICT
Most figures hold. The weak points are age mismatch, one misread trial, missed 2026 evidence, and the coming UK ban.
PM:n = https://pubmed.ncbi.nlm.nih.gov/n/. I read abstracts, not full papers, unless stated.

VERIFIED: YOUNGER
HOLDS: Orben 0.4% (adolescents, cross sectional); Schmidt-Persson; Przybylski 2019 and 2014; Pickard; Avery; Dallacker; Radesky 2023 and 2024; Tuning in to Kids; Madigan; Mallawaarachchi; Norway guide; Sun; Barzilay; Orben windows; Hiniker (university page, ages 1 to 5).

CORRECT TO
- Falbe: grades 4 and 7, roughly 9 to 13. Do not use for a 5 year old.
- Garrison: home visit plus six months of calls; effect tended to fade (P=.07).
- Preschool g=0.16 is less screen time, not better child outcomes.
- Fitzpatrick: interval 0.01 to 0.44, Covid years. Fragile.
- Kovess: "high use" meant only over 5 hours a week.
- Hong Kong: 163 v 199, not 162.
- Dallacker: outcome is diet or BMI, not "better eating".

DROP FOR PARENTS
- EDEN 3.2 IQ points: observational, interval nearly reaches zero (0.3 to 6.0), frightening.
- Vasconcellos gaming 0.32 and 0.44. Newer Teague 2026 (153 longitudinal studies, PM:41801211) gives r 0.16 to 0.17 for aggression and behaviour, and better attention at 0.10.

ADD
- Beijing, 1,618 children aged 9 to 11, six months: parents supervising bedtime screens went with fewer late weekday bedtimes (RR 0.71) and less daytime sleepiness (0.81). Observational. PM:41513557

VERIFIED: OLDER
HOLDS: Carter; SCAMP; family media plan null; warmth r -0.17; New Zealand cameras; secrecy, disclosure and snooping studies; TikTok 60%/46%; Internet Matters 35%/12%; loot box figures; Zendle; Commissioner 27%/59%; 43.6% told a parent; AI review.

CORRECT TO
- Phone stop trial: ages 14 to 18, 17% male, no comparison group.
- UK pilots: self selected, self reported; the report says it cannot establish cause.
- Detox: published, PM:42572187, ages 13 to 18.
- Warmth: restriction went with more problem use in older teenagers.
- SWGfL 78%: only the small group with experience of harm.
- AI homework: one trial in Turkey. A November 2026 preprint meta analysis of school maths agrees that direct answers harmed closed exam scores (g -0.205), but found AI overall made no difference (-0.010). Hints prevented harm without adding gain. https://doi.org/10.21203/rs.3.rs-11766988/v1

DROP
- Fassi r 0.08 until someone reads its correction, titled "Error in Effect Size" (PM:42406374; text not available to me). Use Teague: social media and depression r 0.09.
- AI companion preprint. The team's August version found no symptom predicted companionship; December's says loneliness did. https://doi.org/10.31234/osf.io/uw2k5
- Unread correction also exists for the AI homework paper (PM:40833419). Read before launch.

MISSED ENTIRELY: THE LAW
Regulations laid 8 December 2026. The under 16 social media ban takes effect 26 May 2027, with Ofcom's service list due by 7 May. https://learning.nspcc.org.uk/news/2026/december/social-media-ban
"Ask families to wait" needs rewriting for under 16s before then. I did not check the regulations themselves.

VERIFIED: MECHANISM
HOLDS: Kaminski 77 studies, 0.34; Dekkers; online review figures, all high risk of bias; both Triple P trials; EMPOWER 0.61, 61% lost; 93.8% drop off; ASA wording.

CORRECT TO
- **Praise chatbot: "knowing is not using" is a misreading.** 78% is recall straight afterwards among 59 finishers. Parents' own rating of their praising knowledge did not improve either. Delete the line. (PMC9895389)
- Sheeran 0.27 to 0.66: search extract only. Better fit: 42 studies in children, g 0.31. PM:41784001
- READY4K: involvement 0.15 to 0.29 SD, literacy about 0.11. https://www.nber.org/papers/w20659
- HeartSteps: 66% at first, fading. "Day 28" not confirmed.
- Trial size: 97 per arm assumes baseline and follow up scores correlate at 0.5. Without that it is 129 per arm, so about 430 recruits, not 324. Step 1 needs 138 per arm.

NOT CONFIRMED, do not publish: Kaminski weights 0.375, 0.234, 0.437; Sprenger; Bieleke; three texts beat five.

REPO CORRECTIONS
- Two minute warning script says 28 families. The "55 families" complaint is wrong.
- Research wording: a looser keyword search hit its 40 row limit, so "only 13" is an undercount.
- Pushback lines: 156, not 155. Completions, ratings and nudge counts match.
- Overclaims confirmed: digi/04-stages.md, digi/07-trust-framework.md, and the second account script.
- New overclaims: "Late night device use" says research is "unambiguous". The pornography script adds "on someone else's phone, in a group chat"; I did not find that in the passages I checked.

SHORTLIST FOR PARENTS

COST
1. 9 to 13: "In one American study, children who slept near a phone or tablet got about twenty minutes less sleep. That is a link, not proof." PM:25560435
2. 11 to 14: "When researchers filmed 79 young people at home, it was screens used in bed that went with less sleep." PM:39226046
3. 11 to 13: "Children with a phone at twelve were more likely to be short of sleep. Another study found no clear link." PM:41324306, PM:36056573
4. 11 to 15: "Across many studies the average link between social media and low mood is small, so watch your own child more than the clock." PM:41801211
5. 3 to 5: "In one study, using a device often to calm upset went with bigger reactions months later, mainly in boys and very active children." PM:36508199
6. Secondary: "In one trial, pupils who practised maths with a chatbot did worse in the exam without it than pupils who never had it." PM:40560616
7. 11 to 17: "In one UK school survey, nearly half had spent on loot boxes, random rewards or the currency for them in the past year." https://www.gov.uk/government/publications/understanding-player-experiences-of-loot-box-protections/understanding-player-experiences-of-loot-box-protections-report

SOLUTION
8. 1 to 5: "In one small study, screens went off more easily when it was part of the routine or came at a natural end." https://www.washington.edu/news/2016/05/05/two-minute-warnings-make-kids-screen-time-tantrums-worse/
9. 9 to 11: "Children whose parents kept an eye on bedtime screens had fewer late nights six months on." PM:41513557
10. 14 to 18: "In one small study, teenagers asked to stop using phones an hour before bed slept about twenty minutes longer that week." PM:29313721
11. 4 to 5: "Parents who learned to name and talk through feelings reported fewer behaviour problems. That was a six session course, not a script." PM:20735794
12. Under 6: "Watching together goes with slightly stronger thinking skills." PM:39102255
13. 10 to 18: "Parents learn most from what children choose to tell them, and warmth helps that happen." PM:31713769
14. Secondary: "Try it yourself first, then ask for a hint. In the same trial, a chatbot built to protect learning largely avoided the harm." PM:40560616

No safe effect statement exists for stopping gaming, secret accounts, first phone timing, chatbot friends or frightening content. Say so on those screens.

INFERRED
- Show age, country and "how sure" beside every statement.
- Lead with sleep and homework.
- The service line may be "built on methods tested in trials". Add: "We have not yet tested our own scripts in a trial."
- Retest the shortlist every quarter. This pass found one correction with "effect size" in its title, a new meta analysis and a law change.

No files written; database SELECTs only, no family text read.

## Matching

RIGHT SCRIPT, RIGHT PARENT: trace and test, 22 Dec 2026

BOTTOM LINE
The hand-picked worry list used in emails is the best router, and the app never uses it. Home, Scripts and the weekly push choose by category, then rotate daily among ties. Trial parents can also be emailed scripts they cannot open.

VERIFIED: THE ROUTE
1. The setup tile becomes a concern slug (lib/concerns/worry-map.ts:27).
2. The slug becomes one of eight categories (lib/content/signal-map.ts:21, 204).
3. recommend.ts scores every script in that category the same: 100 + 10 per flag (line 289 area). recommend-pick.ts:119 then rotates ties by day.
4. That pick feeds the road, the Scripts lead card, DiGi's next step and the Sunday push.
5. Other routes work separately:
 - Moments: regex, child's stage only.
 - Search: words only. ScriptFinder.tsx calls matchScripts without the stage.
 - DiGi: the same matcher with stage, plus inferIssue.
 - Fix of the week: titles, no stage check.
 - Tonight: titles by concern, no stage sort (tonight.ts:173).
 - Timer push: first "turning-off" script.
 - Emails: WORRY_SCRIPTS (lib/email/worry-script.ts).

VERIFIED: TEST OF 12 PROBLEMS
I ran the repo's own functions on the live 343 scripts, for a member with one concern flagged once and no history. Slugs and "right" are my judgement. "Search" means the top result. Some problems adapt the research paraphrases.

Age, problem | Today's pick | Search | Email
5 meltdown, tablet off | Bored is where it starts | right | builder script
6 morning TV | Bored is where it starts | right | right
7 husband disagrees | Bored is where it starts | shaper script | miss
9 one more game | Aggressive behaviour after gaming | shaper phone script | right
10 whole class has a phone | Rudeness and answering back | right (Year 6 phone plan) | foundation script
10 secret iPhone from grandma | Rudeness and answering back | explorer script | right
12 meltdown at 11.30pm | right (Where the phone sleeps tonight) | shaper script | right
13 constant battle | Light Under the Door at Midnight | explorer homework | right
13 naked pictures found | Messaging Someone Unknown | The Car Journey Phone Bubble | Anxiety triggered by online news
14 far worse since the phone | Comparing to influencers | foundation script | right
14 got round controls | A friendship ended by a post | builder script | near miss
16 on phone at 1am | run out of rules | explorer script | right

Right first time: recommender 1 of 12, search 3, DiGi's matcher 3, email 7. DiGi's model can choose among three candidates, so its real result may be better.

The worst case is the naked pictures. Search ranks "Sexting or pressure to share images" fifth. A trial parent gets "Asking for their own phone" first.

VERIFIED: FAULTS
- Ties: 44 of 47 children with open concerns have two or more tied for most flagged.
- Wrong stage: fix of the week's first script is off-stage in 49 of 87 age and issue pairs. In 25 of those, a listed alternative does match the stage. At 16+, the very first fix opens an explorer script.
- Email is off-stage in 35 of 75 worry and stage pairs.
- Wrong moment: the timer pool includes "Gambling mechanics in games", "Serious esports ambitions" and "Your online footprint and your future", because gaming falls back to turning-off (moments.ts:52).
- "Who they talk to in games" resolves to gaming, not staying safe. Its slug is missing from signal-map.ts.
- The household disagreement script exists only at explorer (1009).

VERIFIED: UNREACHABLE
- 248 of 343 are invisible to trial parents. Row security shows only the 95 starter scripts.
- 86 have no moment tile: family rules 33, routines 28, school and AI 25.
- 44 routine scripts have no signup tile leading to them.
- 12 heavy scripts are never recommended, which is right, but they depend on search.
- 230 have no recorded showing or opening.

VERIFIED: PAYWALL AND DEAD ENDS
- hasFullAccess treats trial parents as paid, but the database hides non-starter scripts, and the page calls notFound() (scripts/[id]/page.tsx).
- 47 of 75 email worry and stage pairs link to a non-starter script. The email cron has no starter filter.
- The Sunday and timer pushes read as admin, so they carry the same risk.
- 15 of 21 reminders went to free accounts with expired trials. Middleware sends those taps to the upgrade page.
- Trial shaper parents have no recommendable staying safe or school and AI script.

VERIFIED: LEARNING IS NOT HAPPENING
- script-refresh has run 13 times and drafted 0 scripts, even with 31 questions available. script_candidates is empty.
- The 20 December run failed on the Anthropic usage limit, with access back on 1 January 2027. digi-wisdom and digi-word hit it too.
- 0 of 21 reminders answered, 0 pins, 1 script request.
- The recommender never reads "worked" from completions or reminders.
- All 343 script embeddings are empty.
- check-script-match.mjs tests 7 phrases on a 73-script snapshot, with no stage and no trial view.

INFERRED
- DiGi chat uses the same key variable, so it may be down until 1 January. Check today.
- Zero drafts probably means truncated or unparseable JSON at max_tokens 3000, swallowed by the catch.
- Trial email links probably land on "not found". I did not click one.

SIX CHANGES, RANKED
1. One shared worry-to-script map (slug, stage, ordered scripts), built from WORRY_SCRIPTS and device-issues. An exact match beats category, and rotation applies only within the list. Files: new lib/scripts/worry-map.ts, recommend.ts, recommend-pick.ts, tonight.ts, issue-of-week.ts, worry-script.ts.
2. Never send a script the parent cannot open. Either open each trial parent's own worry scripts, or filter to the starter set. Stop words pushes to lapsed families, or show the line on the landing page. Files: worry-script.ts, email/cron/route.ts, nudge-server.ts, script-week/route.ts, access.ts, one migration.
3. Put urgent safety first in search and DiGi: naked pictures, blackmail, self harm, grooming. A small synonym table should lead straight to the right script and help, open on every plan. Files: script-match.ts, ScriptFinder.tsx, digi/route.ts.
4. Make stage count everywhere. Pass stage to search, sort titles by stage distance, label a neighbouring age, and fill the embeddings so meaning counts as well as words. Files: ScriptFinder.tsx, issue-of-week.ts, tonight.ts, script-match.ts.
5. Close the learning loop. Feed "worked" and "not this time" into ranking, log searches with weak results, fix the drafting job, and alert on zero drafts or a usage limit. Files: recommend.ts, api/scripts/nudges, script-refresh/route.ts, ScriptFinder.tsx.
6. Store moments and concern slugs on each script instead of guessing by regex. That gives the 86 a tile and cleans the timer pool. Then make this 12-problem test a build check on a full snapshot, as member and trial. Files: moments.ts, one migration, check-script-match.mjs.

Write next: a partner disagreement script for foundation and builder, and a secret phone script for builder.

Nothing was written, sent or changed.


## Learning

VERDICT
The script service records feedback but does not learn. Within one family it adapts to concerns, opens and statuses. A parent's rating never changes which script the next family sees. The machine meant to write new scripts from demand logged no drafts in 60 days, and reported success.

VERIFIED: signals (SQL, 22 Dec)

script_completions
- 57 rows, latest 20 Dec. 21 carry a rating (13 yes, 7 somewhat, 1 no), from 9 accounts across 19 scripts.
- No script has more than 2 ratings. One account gave 10 of the 13 yes ratings.
- worked is not read by the recommender: lib/pathway/recommend.ts:104 selects only sort order, status and return date. A "no" does not lower a script, even for that family.
- worked is read by DiGi chat for that family (app/api/digi/route.ts:315), by the wisdom rebuild (wins only, wisdom.ts:81), and by the insight report.
- worked_line has 0 rows ever, though rehearsal reads it (rehearse/route.ts:193).

script_lines_used
- 11 rows, 3 accounts, latest 14 Oct. Handed back to the same parent only.

script_pins
- 0 rows. Reader works, nothing to read.

script_nudges
- 21 sent (20 weekly to 4 accounts, 1 from the timer). 0 answered. 1 was followed by an open of that script within 4 days.
- "Not this time" would only be remembered for 30 days (nudge-server.ts:22), though nudges/route.ts:5 says never sent again.

script_requests
- 1 row, 18 July, still "new". The writer looks back 30 days (script-refresh:45), so it can no longer see it.

script_candidates
- 0 rows. Postgres counters also show 0 inserts (counters can be reset).

digi_outcomes and digi_followups
- 9 outcomes: 1 worked, 1 no, 7 unanswered. 10 follow ups, 2 answered. Not read by the recommender.

checkin_shifts (rating-loop.ts)
- 3 rows, 1 account, newest 30 Aug. All 9 recent runs saw 0 families.

What does work: concerns (216 rows, 31 accounts, latest 19 Dec) drive the recommender, with surface_events (194 shown, 31 opened).

VERIFIED: crons, last 60 days
- script-refresh: 9 runs. 8 ok, each drafted 0 and inserted 0, even with 21 questions in hand on 25 Oct. 20 Dec failed on the usage limit.
- knowledge-refresh: 4 runs, all ok, all drafted 0.
- digi-wisdom: 7 of 9 ok. 22 Nov failed on broken JSON, 20 Dec on the limit. Signals sat at 57 or 58 throughout.
- script-week: 5 of 5 ok, 4 sent each time.
- digi-insights: ok daily, but 0 questions lately. No DiGi question logged since 6 Dec.
- The limit was already hit on 18 Dec: digi-word logged the same error yet recorded ok. Access returns 1 January 2027 unless the limit is raised.

VERIFIED: broken links
1. Silent drafting failure. Unreadable replies become an empty list (script-refresh and knowledge-refresh, both `catch { parsed = [] }`). Nothing saves the raw reply or stop reason.
2. The script writer reads the first 60 research rows in no set order, without filtering on active. New research is not favoured.
3. The research radar is alive (401 studies on file) but stays in content/research-register. I found no code taking it into expert_knowledge, whose newest row is 8 Oct. 54 of its 154 rows have no link.
4. Wisdom has been live unchanged since 2 Aug. A set from 13 Dec awaits approval.
5. Approval inserts a script with no "if they push back" line (script-candidates/route.ts), and no edit step.
6. No script version table and no updated_at on scripts, so ratings cannot be tied to wording and there is no rollback.
7. Safety gap: nudge-server.ts:41 does not check only_on_signal, which protects 12 sensitive scripts. None has been sent, but the timer route and the weekly fallback could.

VERIFIED: where few ratings mislead
- wisdom.ts:299 calls a pattern "proven" at evidence_count 2, meant as "more than one family". That number is the model's own estimate (prompt: "roughly how many signals"). Live values run 3 to 8.
- Script wins enter as "a family" per row, so 10 yes ratings from one account read as ten families.
- The prompt never says how many scripts failed.
- "Failing script" needs 3 ratings (insights.ts:141) but counts rows, not families. None qualifies.
- The November decisions log says all but a handful of accounts were Justin's test addresses.

INFERRED
- Likely cause of zero drafts: reasoning using up the 3,000 and 2,500 token limits, or malformed JSON. Needs one logged run to confirm.
- With this volume, any ranking by rating would be noise. Learn from demand and research first.

SMALLEST HONEST CLOSED LOOP

1. Signal. One question after a real moment: Worked, Sort of, Not this time. Put it in the daily check in, where the code records 15 of 40 answered against 0 of 6 on its own card (ConcernCheckIn.tsx comment). Store script version, child age band and source. Exclude founder and test accounts.

2. Minimum sample (my proposed thresholds, not from research). Count distinct families, one vote each.
- 1 family: change only that family's picks. "Not this time" rests it for them, "worked" keeps it to hand.
- 5 families: show the founder raw counts.
- 10 families, 3 or more saying not this time: rewrite flag.
- 20 families per version: allow a small tie break between equally relevant scripts, never above a live concern.
- Below 20, no public claim.

3. Action. Weekly, at most 3 proposals: new, rewrite or rest. Each shows demand, counts, source link, and old and new wording side by side.

4. Founder approval. Approve, edit or reject. Nothing goes live without it. Sensitive scripts never enter automatic ranking.

5. Newest research in. A reviewed radar study that affects a script creates a proposal naming the script, the finding, its limits and a link. Contradicting evidence flags the script too.

6. Version history. script_versions: script, version, full wording, reason, source, approver, date. Edits add a row.

7. Rollback. One tap restores the previous version. If a new version meets the rewrite flag, alert the founder rather than switching automatically.

8. Privacy. Reports show age band and counts only, nothing under 5 families, never notes or names.

ORDER OF WORK
First: raise the Anthropic limit (Justin), log the stop reason and mark zero drafts from real demand as a warning, add the only_on_signal check to nudges, make "proven" use counted families. Second: versions and rollback. Third: ratings into each family's own picks. Fourth: radar to proposals.

Suggested parent line: "Did these words help tonight? Your answer shapes what we show you next." Use it only once step 2's first rule is live.

## What the best apps do

BOTTOM LINE
Exact words for parents are no longer unique. At least seven apps sell them. Nobody I opened shows the whole loop: words, rehearsal against a pushing back child, the next morning answer, then a better pick. We have built most of that loop, but almost nobody uses it. Fix the loop and the front door before writing more scripts.

OUR STATE (VERIFIED: aggregate queries, code)
- 343 scripts, 97 free. All have Not this and Why it works; only 155 have If they push back.
- Say this averages 179 characters, and 213 of 343 run over 150. That is a paragraph, not one big line.
- 57 completions by 12 users. Worked answers: 13 yes, 7 somewhat, 1 no.
- 0 pins. 21 reminders sent (20 weekly, 1 at timer end), 0 answered.
- The app already has moment tiles, a swipe stack and five pins (components/scripts/ScriptMoments.tsx:38,135), plus a separate Right Now sheet that reorders by time of day (components/rightnow/RightNowButton.tsx).
- Moment stacks run in fixed library order (dashboard/scripts/page.tsx:56), not by what worked.
- "How did it go?" sits on the scripts page, from 6 hours to 4 days after a reminder (same file, 225 to 235).
- Rehearsal is locked for free accounts (RehearseWithDigi.tsx:263).
- Public /scripts opens with one full script, then steps and stages. It does not use the moment tiles.

PATTERNS (VERIFIED: Mobbin screens viewed)

1. Words in under 10 seconds
- Calm: "How are you feeling?", six tiles. https://mobbin.com/screens/c7380669-fc6d-4d0e-80ec-31ded05c48ae
- Take: few tiles, one question. Leave: the extra Continue tap, and its 12 tile version.
- For us: merge Right Now and the moment tiles into one list and one door.

2. One big line
- Headspace: "Let's take three breaths together", alone on screen. https://mobbin.com/screens/1200518e-08b3-4edf-9059-c704b01e9481
- Take: one sentence, nothing competing. Leave: making a parent breathe before they get the words.
- For us: add a short first line to every script, about 12 words, with the rest behind a tap.

3. Cost and gain, honestly
- Opal shows your own week: "about 4% of your waking hours". https://mobbin.com/screens/62769965-9c74-417e-ae28-deb6c2aba10e
- Take: the parent's own numbers, in plain units.
- Leave: Opal's before and after paywall, "Gain 2+ Hours Back". https://mobbin.com/screens/f874f93b-8ef4-408a-bd23-101d703c2ae1
- Leave: Noom's "We predict you'll be 57 kg by 15 Oct". https://mobbin.com/screens/b581dfaf-98d3-417e-a7c0-8233f4994997
- Half take: Noom puts a named study under its chart, but the curve is drawn for effect. https://mobbin.com/screens/f1b987b2-5724-4e00-9280-1a44525bda32
- For us: two columns, "What often happens without a plan" and "What this gives you to try", each with one source and its limits. Later, add the family's own answers. Draft: "You have used these words three times. You said they helped twice."

4. Rehearsal
- Duolingo: a character speaks, you answer by voice. https://mobbin.com/screens/acde00b8-a896-4401-bd73-b3ccbe57c187 Hint words sit above the keyboard. https://mobbin.com/screens/1997ee41-34f3-4698-ab50-d6219d057794
- Take: one line, one reply, voice first. Leave: points for parenting.
- For us: give everyone one free turn.

5. Saving
- Ahead ends an exercise with "Pick a mantra that you can remember when emotions bubble up". https://mobbin.com/screens/066118f3-f72b-44a6-ba60-54278f5ec5cb
- Take: ask for the save at the end, as choosing "my line". A quiet star has earned 0 pins.

6. Coming back next day
- Fabulous: "are you going to Drink Water tomorrow?", with "Yes, I Will!" or "No, I Am Not Yet Ready". https://mobbin.com/screens/6baa4e0e-3257-45ad-81d1-a5f1f32f1ae2
- Take: let the parent choose the moment. Leave: its fear of death contract. https://mobbin.com/screens/c29c1849-cc8f-4e11-86eb-e1007942003d
- Tempo: three plain answers and Skip. https://mobbin.com/screens/ff3fdce0-bb55-496a-9733-826c7b7df193
- For us: put the three answers on Home and in the message itself.

7. First run
- Duolingo celebrates the first lesson https://mobbin.com/screens/a5edfc91-474c-4ff6-b1b2-e418bfe5a383 and asks for a profile to keep progress, with Later. https://mobbin.com/screens/7cfdef0b-d4ba-4e0a-add7-44bbfc2b7c51
- Take: value first, account second. Leave: "Don't lose your progress!"

Weaker or missing
- How We Feel promises "strategies in the moment", but I saw only the promise. https://mobbin.com/screens/5afd3179-aa46-43f2-911a-b44a0474ed04
- Finch: useful breathing timer; its health claims show no source. https://mobbin.com/screens/3e0d0b14-5daf-4e15-aef9-f5e2d48f600e
- GoHenry gives parents articles, not words. https://mobbin.com/screens/4e116615-86df-4b60-850a-35f7adfdc41d
- Greenlight lets parents try the child's lessons; worth copying. https://mobbin.com/screens/c7930268-5663-4943-b06c-867b37a7cd01
- My searches found no Good Inside or Headspace SOS screens on Mobbin.

WHO ALREADY GIVES EXACT WORDS (VERIFIED: listings opened; claims are the makers' own)
- Good Inside: 4.9 from 14K ratings, $279 a year. Scripts, saving, reminders, community, and a chatbot that now remembers editable family facts. https://apps.apple.com/us/app/good-inside-parenting/id6463803046
  Beats us on: trust, a famous face, reviews, live experts, reach.
  Gaps: its 8 to 18 page names screens but gives no phone guidance or cited studies. https://www.goodinside.com/lp/teen-parenting/ A teardown shows 12 onboarding steps, sign up, then a hard paywall with no trial. https://screensdesign.com/showcase/good-inside-parenting
- Steady: "Help me now" button, long press shortcuts from the phone's home screen, voice, no account needed, crisis lines, no push. 9 ratings. https://apps.apple.com/app/id6768068627
  Beats us on: speed from a locked phone, no account.
- ParentPhrase: one tap Right Now, full screen, works offline, ages 0 to 12. https://apps.apple.com/mx/app/parent-guide-parentphrase/id6757167772
  Beats us on: offline.
- RootWise: 36 scenarios with free scripts, plus a line to calm the parent. https://apps.apple.com/app/id6751473328
  Beats us on: free words.
- Parent Script Lab: writes to your age, tone and neurodivergence, with co parent sharing. https://apps.apple.com/us/app/parent-script-lab/id6788226484
  Beats us on: choosing a tone.
- Parently: 80 situations, no account, $19.99 a year. https://apps.apple.com/app/id6757110775
  Beats us on: price.
- Daily Parent Grow: home screen widget, plus "Backfire Alert" and "Repair". https://apps.apple.com/app/id6773884632
Apart from Good Inside, these have a handful of ratings or none.

INFERRED
- Our open ground: phones and online life from 4 to 16, sourced limits, and words tied to a real timer ending.
- No listing I opened mentions rehearsing against a pretend child. That is absence from listings, not proof.
- 0 answers from 21 reminders suggests the question is in the wrong place, but I did not check delivery or taps.

DO NEXT, IN ORDER
1. Public "What is happening right now?" with no account: pick an age, tap a moment, read one big line, see one push back, practise once. Then: "Keep these words for tonight."
2. Write the short first line and the missing 188 push back lines, starting with the starter set.
3. Move Worked, Sort of, Not this time to Home and the message.
4. Order each stack by age, moment, this family's answers, then all families once there are enough. 21 answers is far too few to call learning.
5. Add offline pinned scripts and a phone home screen shortcut.
6. Offer a tone choice: softer or firmer.

MEASURE: seconds from open to first line; share who practise; share who answer next day; share who return within seven days. Library size is not a target.


## Mechanism

ANSWER
Build on one mechanism: **plan the moment, practise the line, say it to your own child, tell us how it went.** We may say "built on methods tested in trials". We may not say "proven".

VERIFIED: EVIDENCE

(PDF, page = opened. Abstract = Europe PMC abstract. Snippet = search extract only.)

**1. Practice**
- Kaminski 2008: 77 evaluations (45 RCTs), children 0 to 7, overall effect 0.34 (CI 0.29 to 0.39).
- Practising with your own child in sessions predicted larger effects: regression weight 0.375 for parents, 0.234 for child behaviour.
- Emotional communication 0.437 (parents); consistent responding 0.333 (child).
- These are associations across studies, not a test of practice alone. The reviewers call reliability "unclear". (scispace.com CRD summary PDF)
- Explaining alone looks weak. Sprenger 2025 (79 studies, 14,877 people): g 0.28 parenting, 0.25 child; interventions stressing consequences did worse. (snippet)
- Dekkers 2022 (29 studies, N 2,345, ADHD): more psychoeducation went with worse parent outcomes. (snippet)

**2. If/then plans**
- Sheeran 2024, 642 tests: d 0.27 to 0.66. A secondary summary says effects are larger with if/then format, motivation and rehearsal; full text blocked. (snippet)
- Everyday health habits sit lower: physical activity 0.24 to 0.25, smoking 0.29. (Bieleke 2021 PDF, Table 7)
- I found no parenting specific pooled effect.

**3. Digital programmes**
- 2024 review, 14 trials, N 2,040: child behaviour g 0.42, parent confidence 0.37, parent anger 0.50, relationship 0.07 (not significant). All rated high risk of bias. Completion 58 to 100%. (PMC11222219)
- Triple P Online, N 116: better child behaviour, parenting, confidence and anger; mostly held at 6 months. (abstract)
- **Triple P Online Brief, N 200, our closest match:** parenting and confidence improved at 8 weeks and held at 9 months. Reported child behaviour improved only at 9 months. Observed behaviour did not change. Effects small to medium. (abstract)
- ParentCorps (10 schools, 1,050 children): achievement up 5.65 points, but this is 13 group sessions of two hours, so not our comparator. (snippet)

**4. Single session**
- Project EMPOWER, N 301, 20 to 30 minutes with a personal action plan: accommodation of anxiety d 0.61 at 2 weeks. 66% finished; 61% were lost by follow up; child outcomes untested. (PMC8292931)
- A 15 minute praise chatbot, N 170: parents recalled 78% of the skills, yet nothing changed on any outcome at 24 hours. **Knowing the words is not using them.** (PMC9895389)

**5. Texts and prompts**
- READY4K: parent involvement +0.14, child literacy +0.11. (evidenceforessa.org)
- Three texts a week (fact, tip, encouragement) beat one and beat five. (annenberg.brown.edu)
- HeartSteps, 37 analysed adults: a prompt raised steps 66% at the start and was undetectable by day 28. (PMC6401341)
- I found no completed trial showing just in time prompts improve parenting. Pilots only.

**6. Drop off**
- Parenting for Lifelong Health chatbot, 3 countries, N 1,293: median use two days; 93.8% did under a quarter of the content. (npj Digital Public Health 2026 PDF)
- ParentText effect trial results: not found.
- Across 22 online studies, effects fell by 7 to 24 months. (PMC10920439)

VERIFIED: OUR APP (aggregates, 22 December)
- 343 scripts; 155 have "if they push back".
- 57 completion rows from 12 parents; 21 rated: 13 yes, 7 somewhat, 1 no.
- 21 nudges sent, **0 answered**. 4 parents have push. 0 pins.
- One parent checked in during each of October, November and December. One has ever checked in across 14 days or more.
- `app/api/scripts/when/route.ts:49` sends the script title, though `SayItWhen.tsx:47` promises "with these words ready".
- `SayItWhen.tsx` offers three clock slots, not a real cue, and its comment cites only the 2006 effect.
- `lib/scripts/nudge.ts:29` drops a script from nudges for good after one "not this time".

INFERRED: WHAT TO BUILD
1. **Plan.** Tie the line to a cue: "When the timer goes, I will say..."
2. **Practise.** Say it aloud once, then meet one pushback. Rehearse with DiGi exists, but Kaminski's evidence is for practice with the real child, so add a calm try with them first.
3. **Say it.** The reminder carries the line itself.
4. **Tell us.** One tap next day: said it, or not yet; then how it went.
5. **Return.** After "not this time", offer the pushback line and one more try before retiring it.

Rotate prompts, expect them to fade by week four, and keep to two a week or fewer. Write the missing 188 pushback lines first.

CLAIMS
- **Use now:** "Built on methods tested in trials with other families: plan the moment, practise the words, try them with your child. We have not yet tested our own scripts in a trial."
- **Avoid:** proven, clinically proven, guaranteed, or any trial's number as if it were ours.
- ASA guidance says self reported consumer data "will not be sufficient" for objective claims (asa.org.uk/advice-online/substantiation.html). So 13 of 21 "yes" taps is not a claim.

MEASUREMENT (sample sizes are my calculations: 80% power, 5% two sided)

**Step 1: does practice cause use?**
- Randomise parents to "read it" or "plan and practise it".
- Measure: said it to their child within 72 hours, yes or no; no reply counts as no.
- To detect 20% versus 35%: 137 per arm, **274 parents**. One week each.

**Step 2: does the service help?**
- Randomise to the service now or in 8 weeks. Preregister, get ethics review and consent, never delay safety scripts.
- **Primary measure:** Brief Parental Self Efficacy Scale at 0 and 8 weeks. Five items, scored 5 to 25, alpha 0.75, SD 3.29. Its sensitivity to change is not established, and permission to use it needs checking (PMC12095401).
- **Secondary:** ineffective parenting on a validated scale; hard screen moments in the past 7 days; the parent's named worry.
- To detect d 0.35 (about 1.15 points): 97 per arm analysed. Allowing 40% loss, **recruit 324**.
- At 27 recruits a week: 12 weeks to recruit plus 8 to follow, about **5 months**, then a 6 month check. Child change may only show later.
- A win supports: "In our trial, parents using the scripts reported more confidence than parents still waiting." Nothing stronger.

With 12 script users so far, neither can run yet. Log "said it" now and fix the reminder text first. Even that log is a before and after picture, not proof.

