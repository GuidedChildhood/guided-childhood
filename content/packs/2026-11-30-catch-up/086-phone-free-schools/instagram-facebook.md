# GDC 086: Instagram and Facebook, family account

30 November 2026. Written from the GDC 086 LinkedIn draft in this folder
(`linkedin.md`), which is **AWAITING JUSTIN**. Family voice ("we", Justin and
Natalia). No figure here that is not in that post or its first comment. Nothing
is approved, posted or scheduled by Claude. If the LinkedIn post changes, these
change with it.

Timing: reserve, the Wednesday of the week schools reopen in January 2027.
Format: Research Wednesday order (share line, concession, the claim they have
heard, what the research found, tonight line, question). Franchise: ONE STUDY.
PROPERLY EXPLAINED. Thesis count: a brick (proportion: the gate covers the
school day, most phone time sits outside it). Not the one in ten.

Clash note: the family account ran a SMART Schools card on Wednesday
21 October 2026 (`content/packs/2026-10-19-social-week/`). This one is a new
angle (the statutory guidance asks schools to teach as well, and the hours
outside school), but it is the same study ten weeks later. Justin may prefer
LinkedIn only for 086; if so, this file stays in reserve.

## Instagram

Send this to the parent whose school has just locked the phones away for the term.

A school phone ban might still be helping in ways nobody has measured yet. The best English study of it is one snapshot, and it didn't look at bullying, which is one reason schools give for the rule.

You've probably heard that banning phones at school makes children happier.

That study followed 1,227 pupils aged 12 to 15 in 30 English secondary schools. Where phones were banned, pupils spent about 40 minutes less on them in school. Across a whole weekday or a weekend, no less. And there was no difference in how they felt, how they slept, or how they did in class.

The hours still mattered. Pupils who spent more time on phones tended to report worse wellbeing and sleep. That's a link, not proof. But the ban moved the hours, it didn't shrink them.

Since September, every school in England should be phone free by default. The same guidance says children should be taught the risks of phones too, in school and beyond it, which is the part of all this that actually comes home with them at half past three.

Tonight, sit with a feed for five minutes, yours or theirs, and count together how many videos turned up without anyone choosing them.

What does your child's school teach about phones, alongside the rule?

## Facebook

Send this to the parent whose school has just locked the phones away for the term.

A school phone ban might still be helping in ways nobody has measured yet. The best English study of it is one snapshot, so it can't show cause either way, and it didn't look at bullying, which is one reason the government gives for the rule.

You've probably heard that banning phones at school makes children happier.

The SMART Schools study, published in The Lancet Regional Health Europe in February 2025, looked at 1,227 pupils aged 12 to 15 in 30 English secondary schools. Twenty schools banned phones and ten allowed them at some point in the day. Where phones were banned, pupils spent about 40 minutes less on them in school. Across a whole weekday or a weekend, no less. And the researchers found no difference in wellbeing, anxiety, sleep, exercise or schoolwork.

The hours still mattered. Pupils who spent more time on phones and social media tended to report worse wellbeing, sleep and schoolwork. That's a link, not proof the phone did it. But the ban moved the hours, it didn't shrink them. The Children's Commissioner says it plainly: most of the time children spend on their phones is outside school hours.

Since September, the government's phone guidance has been statutory, which means schools are expected to follow it: every school in England should be phone free by default, through lessons, breaks and lunch. The same guidance says children should be taught the risks of phones, in school and more broadly, and that parents should talk about it at home. So the ban and the teaching aren't rivals. One covers the school day. The other is the bit your child brings home.

Tonight, sit with a feed for five minutes, yours or theirs, and count together how many videos turned up without anyone choosing them.

What does your child's school teach about phones, alongside the rule?

The study, free to read: https://doi.org/10.1016/j.lanepe.2025.101211

## Visual brief

Evidence posts use the black and white editorial paper look
(`config/content-engine.json` `visual.evidencePosts`), so this reuses the
evidence carousel rendered from `content/motion/GDC-086/carousel.json`. No GDC
number or production label on any image. No character, no invented screen.

**Instagram, 1080 by 1350, five slides:** the five carousel pages as rendered
(`content/motion/GDC-086/carousel/gdc-086-slide-1.jpg` to `-5.jpg`): the hook,
the finding, what it does not show, the other side, what parents can do. Alt
text: "Five pages on crinkled paper. Where phones were banned, pupils used them
less in school but not less across the day. A study of 1,227 pupils found no
difference in wellbeing. It is one snapshot and did not measure bullying. The
guidance asks schools to teach the wider risks too. Last page: sit with a feed
for five minutes and count the videos nobody chose."

**Facebook, one tall image, 1080 by 1350:** slide 1 on its own. The argument
lives in the post text. Never the carousel on Facebook.

**Motion:** the optional 1080 by 1350 motion file from the same render can go
on Instagram as a Reel if Justin wants one; not required.

## Proof path

- "The bit your child brings home" and the five minute count: our KS2 lesson
  `content/modules/ks2-06-how-algorithms-work.json`, `parent_note.try_this`
  ("count together how many videos arrived without anyone choosing them"),
  rendered at `schools/app/lesson/[module]/page.tsx`. The family captions do
  not name the product; the count works as a tonight line without it.
- Every figure: the sources table in `linkedin.md`, read at source 30 November 2026.

## Voice review

```
VOICE REVIEW, 30 November 2026, Claude Code
Voice: family
Guard: PASS (npm run ai-tells)
Meter: Instagram mean 14.6 words, spread 52 percent; Facebook mean 15.0, spread 56 percent (his 12.8, 79); openings.mjs none on both
Changed: "has been law for schools" to "has been statutory, which means schools are expected to follow it" (statutory guidance is not an Act); Instagram line on the hours lengthened to break the even rhythm
Scenes: none
Ten checks: 1 to 10 PASS
Read aloud: PASS
Verdict: PASS
```

