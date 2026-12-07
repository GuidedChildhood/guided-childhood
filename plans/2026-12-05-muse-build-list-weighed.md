# 5 December 2026: Muse's build list, weighed

Justin pasted a four part build list written by Muse (Meta's assistant, signing
as Hedy Lamarr) and asked for a review, questions and recommendations. Run
through `.claude/skills/feedback-filter`. Nothing here is built.

**What Muse could see.** The conversation with Justin. Not the repo, not the
decisions log, not the live app. So most of parts 1 and 2 describe things that
shipped between July and December, and three of its facts are out of date.

**The goal test, once, for the whole list.** 24 November: no real sign ups,
building pauses until ten parents who are not friends or family have answered.
Nothing on this list brings a parent to the stage check. That alone parks the
large items.

## 1. Linked system: fridge chart, app, Muse

| Point | Their words | Verdict | Why | Size |
| --- | --- | --- | --- | --- |
| One child record | "name, age, daily allowance, minutes used, minutes earned, stars" | Already built | The children record, the star bank, the daily core and the per child rate (THE-STORY section 3, commitment 4) | none |
| Star rate | "1 star = 10 minutes" | Decline | Ours is a per child rate, 5 by default, with a weekly cap and protected time no star can buy. One fixed rate for all ages is a step back | none |
| What earns a star | "a 5 minute Digi lesson, offline play, or a parent approved chore" | Already built | Jobs, quests the child can pitch, five a day. Family jobs sit outside on purpose | none |
| Timer | "count down... At 5 minutes left, warn them. At 0... stop the session" | Already built, one check | Timer, time allowed card, the end push with the turning it off words. Not verified today: a five minute warning. A web page cannot stop a device, so "stop" is a push and the agreed words | small |
| Fridge chart mirror and QR | "mirrors the app exactly... A QR code on the chart" | Already built | 30 November and 1 December: A4 chart per child with a QR, the photo read into ticks, the live chart, the Sunday loop, the photo streak (PRs 1789, 1794, 1825, open 1898). Paper cannot update itself, so the photo is the sync | none |
| Guidance tool | "get_guidance(topic, age)" | Already built | `askDigi` on `/api/muse/ask` takes a question and an optional age | none |
| Three age bands | "under 13, 13-15, 16+" | Decline | Our stage model runs 4 to 16 in finer steps and is ban neutral. "Should my child be on Instagram?" gets a pathway, never yes or no (non negotiable 1) | none |
| Child tools in Muse | "get_child_status, award_star, start_timer" | Decline | It would pass a named child's data through Meta. Today's promise is that nothing about a child goes near Muse, and the privacy policy says so. It also needs account linking, and the connector is still in review | large |
| Paywall rule | "1 to 2 general questions free... Muse is the shop window" | Already built, adapt | Decided 20 October: free scripts only, a daily cap, every answer ends at the stage check. The ending stays the stage check, not "open the app", because a Muse user has no account yet | none |

## 2. A real app

| Point | Their words | Verdict | Why | Size |
| --- | --- | --- | --- | --- |
| PWA | "manifest, icons, install prompt, push" | Already built | `public/manifest.json`, `public/sw.js`, the offline page, web push, `components/PwaRegister.tsx` | none |
| Android | "wrap... for Android" | Already built, not Capacitor | A Trusted Web Activity package since 6 November (`app-stores/`). Waiting on the consumption only follow up before the first closed test | small |
| iOS wrap | "Capacitor for iOS" | Park | Planned since 12 July (`plans/mobile-app-plan.md`): Capacitor, native push, a home screen widget, in its own repo. Waits for the ten parents and the Apple enrolment (£79 here, not $99) | large |
| In app purchase | "must use Apple In-App Purchase / Google Play Billing... RevenueCat" | Decline for now | Researched 6 November (`app-stores/play-billing.md`): a consumption only app is allowed, subscribers sign in and use what they bought on the web. No store cut, no second billing system. One access record already exists (`lib/access.ts`). The Apple side of that rule needs checking before any iOS build | none |

## 3. Device linking

| Point | Their words | Verdict | Why | Size |
| --- | --- | --- | --- | --- |
| Screen Time API and Family Link | "shield/block the app when time is up" | Decline as written, one question for Justin | Commitment 2: connection is the protection, and we say plainly we are not parental controls. The filter's own example of a declined idea is a block switch. It also needs our app on the child's device with a child account, where today the child side is a link with no account, by design. Very large: native Swift extensions, an Apple entitlement, a second code base | very large |
| What we do instead | | Already built | `/dashboard/devices`: setup guides for the controls each device already has. The gap worth a look: a guide that sets Apple Screen Time or Family Link to today's earned minutes | small |

## 4. Why people will pay

| Point | Their words | Verdict | Why | Size |
| --- | --- | --- | --- | --- |
| Muse cannot know your child | "It cannot know your child, their age, their stars, their chart" | Already built | `components/upgrade/ChatbotCompare.tsx`, the choose screen, the upgrade page. Open task: it left the home page on 25 November (`home-faq-why-not-a-chatbot`) | small |
| The timer claim | "the timer that actually stops screen time" | Decline | No proof path. Our timer does not stop a device and the copy must not say it does | none |
| End every free answer on the next step | "always end with the next step" | Already built | The stage check line closes every Muse answer | none |

## Worth doing from this, all small

1. Run Muse's three example questions through `/api/muse/ask` as eval cases and
   read the answers: Instagram, how long, been on too long.
2. Check the timer for a five minute warning, and add it if it is missing.
3. Put "what a chatbot cannot do" back on the home page (already a board task).

## Questions for Justin

1. Is locking a child's apps at zero ever something we do? Recommended: no.
2. Are the ten parents' answers in, or is the building pause still on?
3. Has Meta approved the connector, and has the Play closed test gone up?
4. A named child's stars and time through Muse: recommended never. Agreed?
