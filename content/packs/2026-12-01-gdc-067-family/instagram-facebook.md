# GDC 067: Instagram and Facebook, family account

**APPROVED by Justin, 1 December 2026 ("OK to all posts now").** 1 December 2026. Written from GDC 067 v2
(`content/packs/2026-11-26-backlog-authenticity-review/GDC-067-v2.md`),
approved by Justin 1 December. Family voice ("we", Justin and Natalia). No
figure here that is not in the approved post or its first comment. Nothing is
posted or scheduled by Claude.

LinkedIn slot: Fri 11 Dec 08:00. Family slot: Research Wednesday. 9 Dec is
contested by 062 and 063, so the next free Wednesday after those two (16 or
23 Dec), Justin's call. Friday on the family account is Service Friday, so
this does not run on 11 Dec there.

Format: Research Wednesday order (share line, concession, the claim, what the
poll found, tonight line, question). Franchise: THE ROAD TO 16.
Thesis count: a brick (the posted log shows no Wednesdays yet). The brick: a
law sets the date, the years before it are still family work. The ban is
background fact only; nothing here argues for or against it.

## Instagram

Send this to the parent who wants the ban and isn't sure it will work.

A poll tells you what people expect, not what will happen. Doubting a law is no evidence that it will fail, and we're not here to argue for or against it.

You'll have heard that parents are behind the ban on social media for under 16s.

They are. YouGov asked British parents of under 18s in June, a few days before the government confirmed the ban. 77 percent backed it and 14 percent were against. Asked whether it would work, 45 percent said yes and 46 percent said no. YouGov hasn't published how those two answers overlap, so nobody can say how many parents hold both views.

Side by side, it reads like parents who want the rule and expect to do some of the work anyway. The protections are due in spring 2027, and for a ten year old that still leaves six years before 16.

Tonight, ask your child what they think the ban is for. Their answer tells you where to start.

What do you want sorted at home before 16?

## Facebook

Send this to the parent who wants the ban and isn't sure it will work.

A poll tells you what people expect, not what will happen. Doubting a law is no evidence that it will fail, and we're not here to argue for or against it. If doubt is a reason to enforce it better, fair enough.

You'll have heard that parents are behind the ban on social media for under 16s.

They are. YouGov asked adults in Great Britain from 9 to 11 June 2026, including about 840 parents of under 18s, and published the figures on 15 June, the day the government confirmed the ban. Among those parents, 77 percent were in support and 14 percent against. Asked whether it would be effective, 45 percent said yes and 46 percent said no.

Two things are worth knowing before anyone shares that. The parents were asked before the announcement, so nobody was reacting to the detail. And YouGov hasn't published how the two answers overlap, or the exact wording of those two questions, so nobody can say how many parents hold both views at once. The support comes from somewhere real, too: around four in ten parents in the same research said social media had affected their own children badly.

Side by side, it reads like parents who want the law and expect to be doing some of the work anyway. The government says the protections should take effect in spring 2027. For a ten year old, that leaves six years on the far side of the rule, and a birthday at the end of it when the rule stops. The law was never meant to fill those years.

That's what we built our pathway for: ten minutes a day, parent and child together, working through what a child should be able to do before the account arrives. You can see the stages here: guidedchildhood.com/passport

Tonight, ask your child what they think the ban is for. Their answer tells you where to start.

What do you want sorted at home before 16?

The YouGov article: https://yougov.com/en-gb/articles/54969-eight-in-ten-parents-say-social-media-use-has-a-negative-impact-on-children

## Visual brief

Follow `brand/GDC_SOCIAL_VISUAL_SYSTEM.md`. Cream `#F9F8F6`, ink `#1A1A2E`,
one gold `#EDC35F` detail per card, Nunito with an IBM Plex Mono eyebrow. Real
brand assets only, no regenerated character, no invented screen, no child
faces. **No GDC number or production label on any graphic.** No flag, no
Parliament, no phone with a red cross: the ban is background, not the subject.

**Instagram carousel, 1080 by 1350, 6 slides, THE ROAD TO 16 frame.**
1. Hook: "Most parents back the ban. Fewer expect it to work." Eyebrow THE ROAD TO 16.
2. The concession: "A poll measures what people expect, not what will happen."
3. Two bars side by side: "Back the ban: 77%" and "Expect it to work: 45%". Small line beneath: "YouGov, British parents of under 18s, June 2026". The gold detail on the 45.
4. The limit: "Asked before the announcement. Overlap between the two answers not published."
5. The years: the gold pathway from 10 to 16, a small marker at spring 2027. Line: "The law sets a date. The six years before it are ours."
6. Tonight line, large: "Ask your child what they think the ban is for." Save and send ask. Logo mark small at the foot.

**Facebook, one tall image, 1080 by 1350.** Slide 3 with the line from
slide 5 beneath it: the two bars above, "The law sets a date. The years
before it are ours." below. The argument lives in the post text.

## Motion

Optional 12 second silent version of slide 3 for Reels and Stories: the 77
bar builds, holds, then the 45 bar builds beside it in gold; the limit line
fades up; end on the tonight line held for at least 5 seconds. Render through
`tools/motion-engine` (evidence carousel, `--motion`) once Justin approves the
captions; not rendered here.

## Proof path

- "Our pathway ... ten minutes a day, parent and child together": the public
  site states it at `app/(marketing)/app-safety-guide/page.tsx` line 114 and
  `app/page.tsx` line 148; the founding line is `THE-STORY.md` line 21.
- "You can see the stages here: guidedchildhood.com/passport":
  `app/(marketing)/passport/page.tsx` (live, no "coming soon" in the file;
  the same link was cleared for GDC 060 on 30 November).
- Every poll figure and date (77, 14, 45, 46; 9 to 11 June 2026; about 840
  parents; 15 June; around four in ten; spring 2027; ten year old, six years):
  GDC 067 v2 post and first comment.

## Checks

```
VOICE REVIEW, 1 December 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells on the file and on each caption)
Meter: Instagram mean 14.5 words, spread 46 percent; Facebook mean 15.1, spread 57 percent, 2 comma series both real lists (date and sample, overlap and wording) (his 12.8, 79, 1.6)
Openings: node scripts/radar/openings.mjs on each caption: openings none, endings none, house tics none
Changed: new captions written from approved v2; no new figure; the LinkedIn first person ("I think those parents are being realistic") not carried, its point kept as "it reads like"
Scenes: none
Ten checks: 1 to 10 PASS
Read aloud: PASS as Natalia at the school gate; spread below his, judged acceptable for a figures post (as 062 and 063)
Verdict: PASS, DRAFT for Justin's approval
```
