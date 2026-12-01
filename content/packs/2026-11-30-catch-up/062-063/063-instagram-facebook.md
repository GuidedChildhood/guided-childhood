# GDC 063: Instagram and Facebook, family account

30 November 2026. Written from GDC 063 v2
(`content/packs/2026-11-26-backlog-authenticity-review/GDC-063-v2.md`), which
is **awaiting Justin's renewed approval**. v1 (approved 23 November, in
`content/research-register/packs/pack-GDC-RR-540fff2c03.json`) stays the
approved LinkedIn text until he says yes. Cleared figures are identical in v1
and v2, so these captions hold under either. Family voice ("we", Justin and
Natalia). No figure here that is not in the approved post or its first
comment, and no date from the first comment (the two the pack QA would not
clear). **DRAFT, not approved.** Nothing is posted or scheduled by Claude.

LinkedIn slot: Wed 9 Dec 08:00. Family slot: Research Wednesday, 9 Dec (or 16
Dec if 062 takes 9 Dec on the family account).

Format: Research Wednesday order (share line, concession, the claim, what the
study found, tonight line, question). Franchise: ONE STUDY. PROPERLY EXPLAINED.
Thesis count: a brick (the posted log shows no Wednesdays yet). The brick:
judgement about how a feed works matters more than the list of accounts, which
keeps the platform from becoming the villain.

v1 difference: the v1 family drafts in the pack carry no product line; v2 and
these captions name the primary algorithms lesson. No figure differs.

## Instagram

Send this to the parent who checks who their child follows.

This is a small study of young adults in the Netherlands, not children here. Keep checking who they follow.

The usual advice is that if you know the accounts, you know the feed.

Researchers asked 147 young people aged 16 to 25 to donate their real TikTok histories, about 6.7 million videos between them. For the typical person, news, politics and societal issues made up 5.34 percent of the feed, about 126 videos a month. A median of 98.4 percent of that came from accounts they didn't follow. That's the middle person in a volunteer group, some saw far less, and it's a preprint that measured no effect on what anyone believes or how they feel.

It's the starting line in one of our primary lessons: you don't choose the feed, the algorithm does.

Tonight, if you're scrolling together, ask one question: why do you think it showed you that one?

Who in your house gives the best answer?

## Facebook

Send this to the parent who checks who their child follows.

This is a small study of 147 young adults in the Netherlands, average age 20.4, not children in the UK. Checking who your child follows is still worth doing. It just looks like a smaller part of the feed than most of us assume.

The usual advice is that if you know the accounts, you know the feed.

Researchers asked young people aged 16 to 25 to donate their real TikTok feed histories. Together those covered about 6.7 million public videos, mostly from October 2023 to May 2026. For the typical person, news, politics and societal issues made up 5.34 percent of the feed, or about 126 videos a month. A median of 98.4 percent of that came from accounts the person did not follow, based on who they followed when they handed over their data.

That doesn't mean 98.4 percent of every young person's feed came from strangers. It's the median for news and politics in a small volunteer group, and some participants saw much less from accounts they didn't follow. The paper is a preprint, and it doesn't show any effect on beliefs, mood, politics or wellbeing.

What it does show is a gap in the conversation most of us have at home. We ask who they follow. The feed carries another question: why did it choose to show you this?

That's worth teaching before a child has to work it out alone. In our primary curriculum, the lesson on how algorithms work gives children a simple starting point: you don't choose the feed, the algorithm does. The study doesn't prove the lesson changes what a child later sees or believes, though it's a fair reason to teach how recommendation works before the feed becomes ordinary and before anyone needs it. You can open that lesson without an account: https://www.guidedchildhood.com/try/ks2-06-how-algorithms-work

Tonight, if you're scrolling together, ask one question: why do you think it showed you that one?

Who in your house gives the best answer?

The study, a preprint: https://doi.org/10.31234/osf.io/j73bg

## Visual brief

Follow `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`. Cream `#F9F8F6`, ink `#1A1A2E`,
one gold `#EDC35F` detail per card, Nunito with an IBM Plex Mono eyebrow. The
feed is drawn as neutral text blocks, never a copied TikTok interface. No
child faces. **No GDC number on any graphic.**

Do not reuse the Drive LinkedIn card `GDC-063 research card.png` (FOUNDER
APPROVAL DESK) for the family account: it prints "GDC 063" in its footer.
Its figures match v2, so it can be re-rendered without the number.

**Instagram carousel, 1080 by 1350, 6 slides, ONE STUDY. PROPERLY EXPLAINED.**
1. Hook: "Who do they follow?" Eyebrow ONE STUDY. PROPERLY EXPLAINED.
2. "Who chose the rest?" in gold, beside a column of neutral feed blocks.
3. The finding, large: "98.4%" with the scope beneath: "median share of news and politics from accounts not followed".
4. The limits: "147 volunteers, 16 to 25, Netherlands. A preprint. No effects measured."
5. Bloop leads (stage 2, ages 8 to 10, owns "who made it", `digi-squad/README.md`; the algorithms lesson is the stage 2 lesson), approved art only, Bloop's green soft ground: "You don't choose the feed. The algorithm does."
6. The question, large: "Why do you think it showed you that one?" Save and send ask. Logo mark small at the foot.

**Facebook, one tall image, 1080 by 1350.** Slides 1 to 3 on one card: the
two questions stacked over the feed column, 98.4% and its scope line below.
The argument lives in the post text.

**Motion.** Optional 15 second silent version: neutral blocks scroll slowly,
"Who do they follow?" holds, "Who chose the rest?" fades in gold, the figure
and scope line settle, end on the tonight question held for at least 5
seconds. The Drive `GDC-063 research card.mp4` is the LinkedIn render with the
GDC number, so not for this account as is.

## Proof path

- "One of our primary lessons ... you don't choose the feed, the algorithm
  does": KS2 module 6, `ks2-06-how-algorithms-work` (Years 3 to 6),
  `supabase/migrations/033_full_curriculum.sql` (glossary line "You do not
  choose it, the algorithm does").
- "Open that lesson without an account": the public route
  `app/(marketing)/try/[module]/page.tsx`, with `ks2-06-how-algorithms-work`
  listed in `lib/content/try-lessons.ts` (TRY_LESSONS stage 2). The page calls
  `notFound()` for any module not on that list; this one is on it.
- Every study figure: GDC 063 v1 and v2 and their first comment.

## Checks

See the foot of this file for the VOICE REVIEW.

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells on the file and on each caption); openings and endings none, house tics none
Meter: Instagram mean 15.5 words, spread 42 percent; Facebook mean 15.6, spread 46 percent, triads 1 real list (his 12.8, 79, 1.6)
Changed: new captions written from v2; three sentences rejoined or shortened to lift the spread; no new figure
Scenes: none
Ten checks: 1 to 10 PASS
Read aloud: PASS as Natalia at the school gate; spread still below his, judged acceptable for a figures post
Verdict: PASS, awaiting Justin (and his renewed approval of 063 v2)
```
