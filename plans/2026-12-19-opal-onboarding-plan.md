# Opal style onboarding: the plan, weighed before building

Justin, 19 December 2026: review Opal, offer a transformation (less screen
trouble, a safer child, proved), with onboarding like Opal's. Plan it, ask
questions, say whether it is a good idea and which way to go. The source was a
growth video comparing Cal AI, Yuka and Opal, so it went through the feedback
filter first. Nothing here is built yet.

## What Opal actually does (Mobbin, three onboarding flows, 9 to 23 screens)

1. One question the user can answer in a second: how many hours a day on your phone (a slider, with "I don't know").
2. Who it is for: on my own, with my family or kids, with friends. Then age.
3. A pause screen: "Some not so good news, and some great news."
4. The felt cost: hours a day turned into years of life. Arithmetic on their own answer.
5. "Preparing report", then a personal report, then privacy reassurance.
6. Account, then the paywall. They pay to get the years back.

The pattern: my own number, the cost made felt, the good news, a report with my name on it, then the ask.

## Verdict: good idea, in our shape

Opal is the closest of the three. Our problem is painful and nightly, and the
result is one a parent can feel. But three things do not carry over.

| Point from the video | Verdict | Why |
| --- | --- | --- |
| Make them feel the problem in onboarding, from their own number | Adopt | Brings parents through the stage check; the number is theirs, so it passes evidence or silence |
| "Years of your life wasted" | Adapt | Our parent is already guilty (54 percent regret the phone). Lead with the fight, the thing they said themselves, and follow at once with the good news. Fear with no way out breaks commitment 3 |
| Promise: less screen time | Adapt | Hours are not our measure. We measure the worry the parent named, on five faces, against the first check in. The promise we can keep is fewer screen fights and a child who is ready |
| "A proven way" | Park the word | We hold no outcome data yet (37 accounts, none since 30 November). Until our own families show it, the claim is "see your own before and after in 14 days", which the product can prove per family |
| Hard paywall before any value | Decline for now | Breaks the hook used everywhere ("three questions, no sign up") and the 15 November decision. Opal itself went softer later. Revisit when the funnel has numbers |
| Ask for payment straight after the report | Adopt | The video's real point: charge early to learn if they will pay. Our ask currently waits for the first check in |
| Paid ads on an eight day payback sum | Park | Needs a funnel that converts and saves. Ours saves nothing today |
| Run many small tests on the funnel | Adopt, small | PostHog experiments, one change at a time, once the funnel works |
| Yuka: a free moment people show friends | Already built | The stage result is that moment. Keep it free and make it easy to share |

So the shape is Yuka at the front door (the free stage check), Opal in the
middle (feel it, the report, the ask), and our own measure as the proof.

## The blocker that comes first

The stage check has saved nothing since 30 November. In the week of
13 December, 298 people answered question 2, 6 reached the last question, 0
accounts. An Opal style flow on top of that changes nothing. Step 0 is to find
and fix that, and it is the same piece of work.

## The flow proposed (about nine screens, still no sign up to the result)

1. Age (as now).
2. What would you like help with (as now).
3. NEW, the one number: how many nights a week does a screen end in an argument? (0 to 7, with "not sure").
4. Ten minutes question (as now).
5. NEW, the pause: "Some hard news, and some good news."
6. NEW, the felt cost, from their answer: "At four nights a week that is about 200 arguments a year, and about 1,400 before Ava is 16." Arithmetic only, shown as arithmetic.
7. NEW, the good news: what changes, the first script for the worry they picked, ten minutes at a time.
8. The report: the stage, the plan, and "your before and after": tonight is the baseline, day 14 is the comparison (the five faces check in, already built).
9. Save it (account), then the two doors, moved up to here.

## How we prove it, honestly

1. Per family, from day one: the baseline check in against day 14. Already built; it needs showing.
2. Across families: once 30 families have 14 days of check ins, publish the real movement, whatever it is.
3. The method: the research already opened (trust framework, star system evidence pack). Cited, never stretched.

The word "proven" goes on a page only after step 2.

## Build order

0. Reproduce and fix the stage check drop and the failed save. Show it working.
1. Screens 3, 5, 6, 7 and the before and after block on the result. Mobbin first, our tokens, voice check.
2. Move the two doors to after the report, behind a PostHog flag so old and new can be compared.
3. Day 14 before and after shown to the parent, and counted for the proof.

Sizes: 0 small to medium, 1 medium, 2 small, 3 medium.

## Questions for Justin

1. The promise: fewer screen fights (recommended), less screen time, or ready for the first phone.
2. The felt number: arguments before 16 (recommended), years on screens by 18, both, or none.
3. The ask for payment: straight after the report (recommended), as now after the first check in, or a hard paywall.
4. Order: fix the broken stage check first (recommended), or rebuild it as the new flow in one go.

## Decided, 19 December 2026 (Justin)

1. The promise is fewer screen fights.
2. The felt number is arguments before 16, plus a year view of what that much arguing costs the child, the parent and the family. The year view ships only with sources we have opened and verified (citation verifier first). No source, no line.
3. The payment ask moves to straight after the report, the same two doors as now (founder with a card and four days free, or the free trial with no card), behind a flag so it can be compared with today.
4. Fix the broken stage check first.

## Built, 19 December 2026 (step 1)

- The felt cost flow is in the stage check behind `FELT_FLOW_SHARE` in lib/starter/felt-flow.ts, set to 0.5 on Justin's say the same evening (half of new visits). Preview with /starter-pack?flow=felt.
- It stays three questions: nights a week takes the place of the time question and the plan starts at ten minutes.
- The year view of what arguing costs did not pass. Six sources were opened: none measures a yearly count, one small study is about screens, all are correlation. Only the LSE survey line (2,032 UK parents, screen time among the three biggest causes of conflict) is on the screen.
- Still to build: the payment ask after the report (step 2) and the day 14 comparison (step 3).

## Built, 22 December 2026 (steps 2 and 3, for every new parent, no share)

- The offer now follows the first five minutes: words, one tap, two doors (lib/setup/first-five.ts, components/setup/FirstFive.tsx). Not split in halves: too few families sign up to read a split, and the old path showed the offer to nobody.
- The before and after moved from day 14 to day 4 and shows on the trial card (lib/working/first-days.ts). Trial stays four days.
