# LinkedIn launch post: the Requirement checker

DRAFT. Post only after the checker is live (see launch-checklist.md). Not in
Drive, so no Post Desk entry yet. Fits Week 1 or 2 of the schools campaign plan
(5 to 15 January), as its idea 12, "Why I built a free checker for schools".

**The one sentence argument:** a head should not have to read five documents to
know what is asked of them on online safety, so I put it on one page, every line
linked to where it says so, and made it free.

**Image:** a real photo of you at a laptop with the checker open, or a cropped
screenshot of ONE checklist line (the filtering and monitoring line works well),
with no school name and no Ofsted panel in the frame. Never a school's page.

---

## The post

Five documents tell a school what it must do about online safety.

Keeping children safe in education, the RSHE guidance, the phones guidance, the DfE digital standards and the Ofsted inspection toolkit. Four come from the DfE and one from Ofsted, and every one of them changed, or came into force, at some point during 2026.

A head or a DSL who wants the whole picture has to read all five and build their own list. I have put it on one page instead. It is free.

You find your school by name or postcode and get only the lines that apply to it. A primary academy sees 38, and 28 of those are things to have in place. A secondary academy with a sixth form sees 41, with 31 to have in place. Each line tells you whether it is law, statutory guidance or something inspectors look at, and the date it applies from. Then what to have ready. Then the exact source.

Two examples. KCSIE 2026 asks for filtering and monitoring to be reviewed at least once every academic year, led by the senior leader responsible with the DSL and IT, with checks that the filtering works on every connected device in every relevant location and a record kept of what was checked. The phones guidance means phone free by default for the whole day, breaks and lunch included, with the head deciding how.

What it does not do matters as much. It does not tell you whether you are compliant: you mark each line yourself, a whole section in one tap if it is all in place, and it prints for governors with a list of what is left. Those answers stay in your browser, so we never see them. It never compares one school with another. And the under 16 social media ban is shown as what it is, announced and expected in spring 2027, not yet law.

It is a guide to the official sources, not legal advice. If a line looks wrong for your school, tell me and I will answer within two working days.

It starts with every state funded school in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire.

Link in the first comment.

If you lead safeguarding in a school, where do you keep track of all this today?

---

## First comment (post it straight away)

The free online safety checklist: schools.guidedchildhood.com/check

Free, no sign up. The five main sources, each linked from its own lines: Keeping children safe in education 2026; the RSHE statutory guidance, in effect from 1 September 2026; Mobile phones in schools, statutory from 29 June 2026; the DfE digital and technology standards; and the Ofsted school inspection toolkit, version 2.0.

---

## Every claim and where it comes from

| Line in the post | Proof |
|---|---|
| Five documents, four DfE and one Ofsted | The register's sources (data/schools-checker/requirements-register.csv): 35 of the 49 public lines come from these five |
| All five changed or came into force during 2026 | KCSIE 2026 in force 1 Sep 2026; RSHE in effect 1 Sep 2026; phones statutory 29 Jun 2026; DfE standards updated 16 Sep 2026; toolkit v2.0 from 7 Sep 2026 (verified-facts.md and the register) |
| A primary academy sees 38 with 28 to have in place; a secondary academy with a sixth form 41 with 31 | Counted from the engine (shared/schools-checker.ts, `asksStatus`) on the public register, 2 Dec 2026. A maintained school sees one fewer line (37 and 40). Recount if the held rows go public. True only once PR 1873 is merged |
| The filtering line | KCSIE-03, KCSIE 2026, "new wording for 2026" |
| The phones line | PHONE-01, Mobile phones in schools, statutory guidance |
| Answers stay in your browser and print with what is left; never compares schools | schools/app/check/[urn]/Checklist.tsx (PR 1873); spec 2.3 |
| The ban: announced, expected spring 2027, not yet law | U16-01 and verified-facts.md (GOV.UK, 15 June 2026). Never "March" |
| Answer within two working days | The promise printed on every checklist page and in the checklist email |
| Every state funded school in the five LAs | 697 schools from Ofsted's MI file as at 31 Oct 2026 (open state funded schools) |

## Before posting
- Recount 38 and 41 if any held row has gone public.
- The checker must be live and you must have done your own test (launch-checklist.md).
- Reply to the early comments yourself. If anyone names their school's grade, do not engage with the grade.

## Voice review

```
VOICE REVIEW, 1 December 2026, Claude (requirement checker session)
Voice: Justin, schools register (a head or DSL reading at work)
Guard: PASS (npm run ai-tells), post, first comment and email
Meter: post mean 14.7 words, spread 72 percent, 1 comma series, the real list of five documents (his 12.8, 79, 1.6)
Changed: "Four come from the DfE and one from Ofsted. All five changed, or came into force, during 2026." became one sentence; "and made it free" became "It is free."; the line list split into "Then what to have ready. Then the exact source."; the filtering example runs long on purpose; "simply" cut; "fix it" became "answer" to match the promise on the page
Scenes: none. The idea is strong without one, and no GREEN scene fits a head teacher's checklist
Ten checks: 1 to 10 PASS. 9: the sceptical head ("another sales funnel") is answered by free, no sign up, ticks never sent; the sceptical researcher ("rules change") by the checked date and the two day answer; the sceptical teacher ("will it say we are compliant") by "it does not tell you whether you are compliant"
Openings and endings: none like the last ten (scripts/radar/openings.mjs)
Haidt test: nothing frightens before it informs; the ban is stated calmly and not as a wall
Read aloud: PASS
Verdict: CHANGES MADE. Justin reads it aloud once before posting
```
