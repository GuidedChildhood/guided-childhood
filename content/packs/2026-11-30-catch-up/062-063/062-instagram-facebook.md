# GDC 062: Instagram and Facebook, family account

30 November 2026. Written from GDC 062 v2
(`content/packs/2026-11-26-backlog-authenticity-review/GDC-062-v2.md`), which
is **awaiting Justin's renewed approval**. v1 (approved 23 November, in
`content/research-register/packs/pack-GDC-RR-553f7dc067.json`) stays the
approved LinkedIn text until he says yes. Figures are identical in v1 and v2,
so these captions hold under either. Family voice ("we", Justin and Natalia).
No figure here that is not in the approved post or its first comment.
**DRAFT, not approved.** Nothing is posted or scheduled by Claude.

LinkedIn slot: Mon 7 Dec 08:00. Family slot: Research Wednesday, 9 Dec, or
the next free Wednesday (063 is a Wednesday LinkedIn post that week; do not
run both research captions on the family account the same day).

Format: Research Wednesday order (share line, concession, the claim, what the
survey found, tonight line, question). Franchise: ONE STUDY. PROPERLY EXPLAINED.
Thesis count: a brick (the posted log shows no Wednesdays yet, so the one in
ten is not due). The brick: a proportion point, connection is built in calm
moments, not a scare about the platform.

v1 difference: the v1 family drafts in the pack stop at "Have we made it easy
for our child to tell us" and leave out the parent line; v2 and these captions
carry the lesson line. v1's opening, "The number that stayed with me was 18
percent", is an invented reflection (check 6) and is not used anywhere here.

## Instagram

Send this to the parent whose child still tells them everything.

Older teenagers finding their own ways to handle what they see online may well be healthy. Nobody should read this survey as teenagers giving up on their parents.

You'll have heard it said that once they hit their teens, they stop coming to you.

The European Commission asked 26,297 young people aged 13 to 18 across the 27 EU countries what they do to protect their wellbeing on social media. Among those who use it on a school day, 32 percent of 13 and 14 year olds said talking to a parent, teacher or another adult. At 15 and 16 it was 28 percent. At 17 and 18 it was 18 percent. These were three age groups asked once, in spring 2026, so the same children weren't followed over time, and the UK wasn't included at all. The older ones more often reported harmful content and took breaks.

So the open door is easier to build on an ordinary evening than after something has gone wrong.

Tonight, while nothing is wrong, try one sentence: if a screen ever gives you that uh oh feeling, you can always come to me. You will never be in trouble for telling me.

What words would make that promise sound natural in your house?

## Facebook

Send this to the parent whose child still tells them everything.

Older teenagers finding their own ways to handle what they see online may well be healthy. Nobody should read this survey as teenagers giving up on their parents, and it can't show that.

You'll have heard it said that once they hit their teens, they stop coming to you.

The European Commission asked 26,297 young people aged 13 to 18 across the 27 EU countries what they do to protect their mental wellbeing on social media. The survey ran from 30 March to 16 April 2026. Among those who use social media on a school day, 32 percent of 13 and 14 year olds said talking to a parent, teacher or another adult was one of the ways they protect themselves. At 15 and 16 it was 28 percent. At 17 and 18 it was 18 percent.

Three things matter before anyone shares that as a headline. These were three different age groups surveyed at one point, so the same children weren't followed as they grew. The answer lumped parents, teachers and other adults together. And the UK wasn't part of it. The older group more often chose reporting harmful content or accounts, and taking breaks from social media, so they may be finding other ways to manage.

The gap still matters to us. In the same survey, older teenagers more often reported seeing AI content that was hard to recognise, and unwanted sexualised content, while fewer named an adult as one of the ways they cope. That points to timing. The open door is easier to build on a calm evening than after something has gone wrong.

One of the first lessons in our app gives parents a simple line for exactly that. The research doesn't show that saying it changes what a teenager does years later. It's a promise you can make now, while it costs nothing.

Tonight, while nothing is wrong, try it: if a screen ever gives you that uh oh feeling, you can always come to me. You will never be in trouble for telling me.

What words would make that promise sound natural in your house?

The survey analysis, a preprint: https://doi.org/10.21203/rs.3.rs-11441481/v1

## Visual brief

Follow `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`. Cream `#F9F8F6`, ink `#1A1A2E`,
one gold `#EDC35F` detail per card, Nunito with an IBM Plex Mono eyebrow. Real
brand assets only, no regenerated character, no invented screen, no child
faces. **No GDC number on any graphic.**

Do not reuse the Drive LinkedIn card `GDC-062 research card.png` (FOUNDER
APPROVAL DESK) for the family account: it prints "GDC 062" in its footer.
Its figures match v2, so it can be re-rendered without the number.

**Instagram carousel, 1080 by 1350, 6 slides, ONE STUDY. PROPERLY EXPLAINED.**
1. Hook: "Do teenagers stop coming to us?" Eyebrow ONE STUDY. PROPERLY EXPLAINED.
2. Answer straight away: "This survey can't say that. Here's what it can."
3. Three age bands on the gold pathway: 13 and 14, 32%. 15 and 16, 28%. 17 and 18, 18%. Small line: "talked to a parent, teacher or another adult".
4. The limits: "Three age groups, asked once. Parents counted with teachers. EU only, not the UK."
5. "Older teens also reported harmful content and took breaks."
6. The line, large: "If a screen ever gives you that uh oh feeling, you can always come to me." Save and send ask. Logo mark small at the foot.

**Facebook, one tall image, 1080 by 1350.** Slide 3 and the line from slide 6
on one card: the three bands on the gold pathway above, the promise below. The
argument lives in the post text.

**Motion.** Optional 15 second silent version of slide 3: the three bars build
one at a time, then the limits line fades up and holds; end on the promise
held for at least 5 seconds. The Drive `GDC-062 research card.mp4` is the
LinkedIn render with the GDC number, so not for this account as is.

## Proof path

- "One of the first lessons in our app gives parents a simple line": parent
  watch together lesson 1.4, "When screens make you sad" (Stage 1, ages 4 to
  7), `supabase/migrations/050_parent_lessons_seed.sql` line 170. Served in the
  logged in app at `app/(dashboard)/dashboard/lessons/` via
  `lib/lessons/parent-lessons.ts`.
- Wording note: the seeded line ends "You will never be in trouble." v2 and
  these captions add "for telling me", which matches the lesson's own parent
  note ("If you say you will never be in trouble for telling, keep the
  promise", same file, line 55). Not a claim change.
- Every survey figure: GDC 062 v1 and v2, and the cleared figures in
  `content/research-register/handoffs/handoff-GDC-RR-553f7dc067.txt`.

## Checks

See the foot of this file for the VOICE REVIEW.

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells on the file and on each caption); openings and endings none, house tics none
Meter: Instagram mean 15.8 words, spread 44 percent; Facebook mean 14.8, spread 57 percent, triads 1 real list (his 12.8, 79, 1.6)
Changed: new captions written from v2; one Instagram sentence joined to lift the spread; no new figure
Scenes: none
Ten checks: 1 to 10 PASS (6: v1's "The number that stayed with me" not used)
Read aloud: PASS as Natalia at the school gate; spread still below his, judged acceptable for a figures post
Verdict: PASS, awaiting Justin (and his renewed approval of 062 v2)
```
