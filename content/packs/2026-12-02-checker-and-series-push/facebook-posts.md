# Facebook posts for the Guided Childhood page

Three posts written for parents, the page's readers. Facts are the ones already
checked for GDC 077 and 079 (`2026-11-30-schools-ofsted-series/facts-checked.md`).
Facebook carries the link in the body, so there is no first comment.

Drafts in Metricool, not scheduled. Each needs your read.

---

## FB 1. The online safety checklist, for passing on

**Gate:** only after PR 1873 is merged, and only if a search on
schools.guidedchildhood.com/check finds a school that morning.

If you're a school governor, or you know your child's headteacher, this one is for passing on.

Schools are asked a lot on online safety, and it sits in five different documents: the safeguarding guidance, the RSHE guidance, the phones guidance, the DfE's digital standards and what Ofsted inspectors look at.

I've put it on one free page: an online safety checklist for each school.

A school finds itself by name or postcode and sees only the lines that apply to it. Each line has its date, what to have ready and a link to the official source. They can mark where they stand, a whole section in one tap, and print it for governors with a list of what's left.

Their answers stay in their own browser. We never see them.

For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It's a guide to the official sources, not legal advice.

schools.guidedchildhood.com/check

Know someone who'd use it? Send it their way.

---

## FB 2. Phones: the part of the rule that is ours

Your child's school is probably phone free now.

Government guidance says all schools should be mobile phone free by default, and schools have followed it since 1 September.

Most of us heard that part. Two lines further down got less attention. Schools should teach pupils the risks of phones, so they understand the decision. And parents should be encouraged to back the policy up and talk about it at home.

That second line is ours.

The main English study so far looked at 1,227 pupils aged 12 to 15 in 30 secondary schools. In schools with stricter policies, pupils reported about 40 minutes less phone time during the school day, and no less across a whole weekday.

The study has real limits, and it isn't an argument against the rule. A phone free school may well be right for how a school runs.

It does show where the rest of the work is. The phone is still there at four o'clock.

One thing to try this week. Ask your child what the phone rule is at school, and why they think it's there. You'll learn a lot from the answer.

What does your child's school do with phones?

---

## FB 3. Currently 13

**Gate:** on the morning, check whether the under 16 regulations have been laid.
If they have, the second paragraph changes to say so, with the date.

Primary schools now teach that there's a minimum age for joining social media. The guidance gives the number in brackets: currently 13.

That "currently" is honest. In June the government said it expects to stop social media platforms offering services to under 16s. The regulations aren't made yet. A minister told MPs on 2 November they'd be made in December and come into effect in late spring 2027. Messaging services like WhatsApp aren't meant to be included.

So a Year 6 child taught "13" this autumn could be living under a different number before they leave primary school.

Whatever the number ends up being, the conversation at home is the same one. Why is there an age at all? What is a feed, and who chooses what's in it? What do you do when a stranger messages you, or a picture isn't real?

One to try at tea tonight: "Why do you think apps have an age on them?"

What did yours say?

---

## Claims and sources

| Line | Source |
|---|---|
| Five documents | The checker register's sources, as in the launch post's claims table |
| Lines that apply, date, what to have ready, source; mark and print | The checker as rebuilt in PR 1873. Before the merge, "tick what you already have and print it" is the true line |
| Answers stay in the browser | `schools/app/check/[urn]/Checklist.tsx`: one localStorage entry, nothing sent |
| Five areas, state funded, not legal advice | facts-checked.md G5, the landing page's own words |
| Phone free by default, followed since 1 September | facts-checked.md, the phones section, as used in GDC 077 |
| Taught the risks "to ensure they understand the decision"; parents encouraged to reinforce and discuss | As quoted in GDC 077 |
| 1,227 pupils, 30 schools, about 40 minutes less in the school day, no less across a weekday | SMART Schools, as used in GDC 077, with the same limits |
| "Currently 13"; the June announcement; the minister on 2 November; WhatsApp | As used in GDC 079 |

## Voice review

```
VOICE REVIEW, 2 December 2026, Claude (series session)
Voice: Justin, parent register (the Facebook page)
Guard: PASS (node scripts/check-ai-tells.mjs on this file)
Changed: school leader questions swapped for one thing a parent can try; the study's limits kept in one plain line; no price, no product pitch in FB 2 and FB 3
Scenes: none
Hidden thread: FB 2 carries one brick (a rule changes the school day, the teaching and the talk at home change the rest). No thesis stated.
Verdict: DRAFT. Justin reads each aloud once before scheduling
```
