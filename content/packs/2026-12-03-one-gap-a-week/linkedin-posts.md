# One gap a week: eight LinkedIn posts, GDC 090 to 097

For Justin's personal LinkedIn. Readers: heads, DSLs, PSHE and RSHE leads,
governors and school business managers. Each post takes ONE line of the free
online safety checklist for schools and says four things: what the rule asks,
what to have ready, who in school owns it, and the official source.

**Status: DRAFTS, 3 December 2026. Not posted, not scheduled, not in Drive, not in Metricool. Justin approves each one before anything goes out.**

The honesty is the series. Three of the eight are lines we teach or help with,
and the post says exactly which part. Five are lines Guided Childhood does not
do, and those posts sell nothing: they give the free official route. The one ask
is in 092 (the free pilot), on a line we cover.

The only link of ours is schools.guidedchildhood.com/check, in the first comment,
plus schools.guidedchildhood.com/pilot in 092. Never a school's own page, never a
school's name. No post says a school is or is not compliant.

Facts come from four places only: the requirements register
(`data/schools-checker/requirements-register.csv`), the checklist help file
(`shared/schools-checker-help.ts`), the free resources table
(`plans/research/2026-12-02-online-safety-providers.md` section 5) and the Ofsted
series fact file (`content/packs/2026-11-30-schools-ofsted-series/facts-checked.md`).
Anything else was read at the primary source on 3 December and is marked in the
claims table with its URL.

**The checklist gate, every post.** On the morning it goes out, search
schools.guidedchildhood.com/check for a local school and open its page. If the
search finds none, hold the post.

---

## GDC 090. The yearly filtering review, and the record

Checklist line: KCSIE-03. On the checklist: Not something we do. Format: text. Proposed slot: Tue 19 January 2027.

Sells nothing. The free official routes only.

### The post

Keeping Children Safe in Education 2026 asks every school to review how well its filtering and monitoring works at least once every academic year, and to keep a record of the checks.

The detail on who does it is new this year. The review is led by the member of the senior leadership team responsible for filtering and monitoring, with the DSL and IT support. It includes checks that filtering works on all internet connected devices, in all relevant locations.

So the owner is a senior leader. Your IT provider can run the checks, but the guidance puts a named leader in charge of the review.

What to have ready: a dated review, a log of the filtering checks by device and location, the names of the senior lead and the governor, and the actions you took afterwards.

Ofsted's question, under safeguarding, is whether the school's information systems safeguard pupils effectively from online harm.

Guided Childhood doesn't do any of this. We make lessons, and a lesson can't test a filter.

The DfE's Plan technology for your school is a self assessment, open to anyone with a DfE Sign in account for the school. SWGfL's TestFiltering runs a free basic test of what your filter blocks.

The same guidance warns against over blocking. So it's worth asking what's wrongly blocked as well as what gets through.

This is one gap a week: one line at a time from our free online safety checklist for schools. The link is in the first comment.

If you're the senior lead for filtering: where is last year's record, and who else could find it?

Word count: 270.

### First comment, post immediately

Sources.

The rule: Keeping children safe in education 2026, paragraph 173. Annex C lists the wording on who leads the review, the checks on all devices and locations, and the record as new this year. Over blocking is paragraph 163. https://assets.publishing.service.gov.uk/media/6afb3830ba92e447920a6559/Keeping_children_safe_in_education_2026.pdf

Plan technology for your school (DfE). You need a DfE Sign in account: https://www.gov.uk/guidance/plan-technology-for-your-school

TestFiltering (SWGfL). The basic test is free and Test Filtering+ is paid: https://testfiltering.com/

Appropriate filtering and monitoring (UK Safer Internet Centre): https://saferinternet.org.uk/guide-and-resource/teachers-and-school-staff/appropriate-filtering-and-monitoring

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 1085 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 13.5 words, spread 56 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: the UK Safer Internet Centre guide moved to the first comment for length; Plan technology is not called free, because the DfE page does not say so; the over blocking line is offered as a question to ask, not as what the guidance requires of the review
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical head ("a lesson company telling me about filters") reads in the body that we do none of it; the IT lead reads that the checks are still theirs to run
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Review at least once every academic year, record of the checks kept; led by the SLT member responsible, with the DSL and IT support; all internet connected devices in all relevant locations | `data/schools-checker/requirements-register.csv` KCSIE-03, requirement (KCSIE 2026 para 173) |
| The wording on who reviews, the checks and the record is new in 2026 | `data/schools-checker/requirements-register.csv` KCSIE-03, notes (Annex C) |
| What to have ready: dated review, log by device and location, named SLT lead and governor, actions taken | `data/schools-checker/requirements-register.csv` KCSIE-03, evidence_to_show |
| Ofsted: whether the school's information systems safeguard pupils effectively from online harm | `data/schools-checker/requirements-register.csv` KCSIE-03, ofsted_looks_at |
| Owner is the senior lead, with the DSL and IT; the IT provider does the technical work | `shared/schools-checker-help.ts` KCSIE-03 (theirs, owner filtering_lead) and DFE-FM-02 |
| Guided Childhood does none of this | `shared/schools-checker-help.ts` KCSIE-03, kind theirs |
| Plan technology for your school: a self assessment, open to anyone with a DfE Sign in account for the school | `plans/research/2026-12-02-online-safety-providers.md` section 5; https://www.gov.uk/guidance/plan-technology-for-your-school read 3 December 2026 ("Anyone who has a DfE Sign-in account for your school or trust can use this service") |
| TestFiltering: basic test free, Test Filtering+ paid | `plans/research/2026-12-02-online-safety-providers.md` section 5; `shared/schools-checker-help.ts` TEST_FILTERING |
| UK Safer Internet Centre guide (first comment) | `plans/research/2026-12-02-online-safety-providers.md` section 5; `shared/schools-checker-help.ts` UKSIC_FILTERING |
| The guidance warns against over blocking | `data/schools-checker/requirements-register.csv` KCSIE-03, notes (para 163) |
| The checklist and its five areas | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` G5; https://schools.guidedchildhood.com/check read 3 December 2026 |

---

## GDC 091. What parents should be told about online safety

Checklist line: KCSIE-09. On the checklist: Guided Childhood helps with part. Format: text. Proposed slot: Tue 26 January 2027.

No ask. Says what we cover and what stays with the school. Overlaps GDC 073 (same KCSIE paragraph, not posted yet): keep them at least two weeks apart, or drop 073.

### The post

Keeping Children Safe in Education 2026 says a school's regular contact with parents should be used to reinforce the importance of children being safe online.

Then it gets specific. Explain what systems the school uses to filter and monitor. Tell parents what their children are asked to do online, and who from school they'll interact with.

A caution before anyone quotes me. This is paragraph 172. It's a should, and it sits under the heading on remote education, so read it yourself before you lean on my summary.

What to have ready: a newsletter, letter or web page that explains your filtering and monitoring and your online learning, any parent sessions you've run, and a record of what was sent and when.

On our checklist this line sits with the DSL. Ofsted's interest is parental engagement, under leadership and governance, and an open culture with parents, under safeguarding.

We sell lessons to schools, so the split matters. Guided Childhood helps with part of this. There's a parent note after every lesson, so families hear what their child learned and what to ask at home, and a linked parents app.

What stays with the school is the rest. Telling parents what filtering and monitoring you use, and which sites pupils will be asked to use, can only come from you.

For families who want more, the DfE runs a free site for parents called Kids Online Safety.

This is one gap a week: one line at a time from our free online safety checklist for schools. The sources and the link are in the first comment.

Word count: 265.

### First comment, post immediately

Sources.

The rule: Keeping children safe in education 2026, paragraph 172, which says these communications "should be used" to reinforce online safety. It sits under the remote education heading, so we hold our reading of it at medium confidence. The parental support links in Annex A now include screen time guidance. https://assets.publishing.service.gov.uk/media/6afb3830ba92e447920a6559/Keeping_children_safe_in_education_2026.pdf

Kids Online Safety, for parents (DfE): https://kidsonlinesafety.campaign.gov.uk/

What Guided Childhood does here: a parent note after every lesson and a linked parents app. What we don't: tell parents which filter you use or which sites your pupils use. That part is the school's.

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 1043 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 13.2 words, spread 59 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: the remote education caveat is in the body; "which sites pupils use" is given only as what stays with the school, in the help file's words; "I'll be exact about the split" cut as announced honesty
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical DSL ("is this really a rule") gets the paragraph number, the should and the heading it sits under; the sceptical parent gets a free DfE site and no product
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Regular contact with parents should be used to reinforce online safety; explain the filtering and monitoring systems; tell parents what children are asked to do online and who from school they will interact with | `data/schools-checker/requirements-register.csv` KCSIE-09, requirement |
| Paragraph 172, "should be used", sits under the remote education heading; confidence medium | `data/schools-checker/requirements-register.csv` KCSIE-09, notes and confidence |
| What to have ready: newsletters, letters or web page; parent sessions; records of what was sent and when | `data/schools-checker/requirements-register.csv` KCSIE-09, evidence_to_show |
| Ofsted: parental engagement (leadership and governance); open culture with parents (safeguarding) | `data/schools-checker/requirements-register.csv` KCSIE-09, ofsted_looks_at |
| Sits with the DSL on the checklist | `shared/schools-checker-help.ts` KCSIE-09, owner dsl |
| We cover: a parent note after every lesson, what to ask at home, the linked parents app | `shared/schools-checker-help.ts` KCSIE-09, kind part, text |
| Stays with the school: what filtering and monitoring you use, which sites pupils will be asked to use | `shared/schools-checker-help.ts` KCSIE-09, stays |
| Kids Online Safety, a DfE site for parents, free | `shared/schools-checker-help.ts` KIDS_ONLINE; `plans/research/2026-12-02-online-safety-providers.md` section 5 |
| Annex A parental support links now include screen time guidance (first comment) | `data/schools-checker/requirements-register.csv` KCSIE-09, notes |

---

## GDC 092. AI chatbots and fake intimacy: a line we teach

Checklist line: RSHE-07. On the checklist: Guided Childhood covers this. Format: text. Proposed slot: Tue 2 February 2027.

**The one ask in the series: the free pilot.** Gate: re-read schools.guidedchildhood.com/pilot on the morning. On 3 December it said five places, 4 of 5 left, two kept for local schools this spring; the post never states places left. Same guidance line as GDC 069 (not posted yet): run one or the other, or keep them a month apart. **22 December 2026: all five places are now for West Country schools, so the words below say five (PR 2106).**

### The post

The revised RSHE guidance, in effect since 1 September, asks secondary schools to teach that AI chatbots can pose risks by creating fake intimacy or offering harmful advice.

The same line asks that pupils learn how to think critically about new technology.

The wording is careful. Chatbots can pose risks. Nothing in that line tells a school to treat every chatbot as a danger, and thinking critically about new technology will still be useful when this term's app has been replaced.

It's a teaching line, so it sits with your RSHE lead and the teachers who take the lesson.

What to have ready: the lesson plan and resources that cover AI chatbots, and pupil voice. Schools must have regard to this guidance, and need good reasons to depart from a should.

This is a line we teach. At Key Stage 3 there's a lesson called When an AI acts like a friend, and a second on whether it's doing my thinking for me. The guidance wording sits beside them on our RSHE mapping page, open with no login, so you can judge the match yourself.

One limit. A lesson being taught doesn't tell anyone what pupils do afterwards, and I won't claim it does.

If you'd like to see it in a classroom, we're running a free one term pilot for five West Country schools this spring, as one group. Two lessons matched to your phase. No card, no contract, no pupil data.

This is one gap a week: one line at a time from our free online safety checklist for schools. The pilot and the checklist are in the first comment.

Word count: 268.

### First comment, post immediately

Sources.

The rule: Relationships education, RSE and health education statutory guidance, in effect from 1 September 2026. Secondary RSE, online safety and awareness, point 15. https://assets.publishing.service.gov.uk/media/6970e7e67e827090d02d42e0/Relationships_education_relationships_and_sex_education__RSE__and_health_education__for_intro_1_September_2026_.pdf

The free pilot, five West Country schools this spring: schools.guidedchildhood.com/pilot

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

If you teach this already with another scheme or your own lesson, that meets the line just as well. The checklist only asks whether it's taught, and by what.

Character count: 930 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 13.4 words, spread 64 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: "zero prep" not used (softened in the Ofsted series); no claim about what pupils do after the lesson; the mapping page is named but not linked, because the brief allows only the checklist and pilot links (Justin decides, README)
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical researcher ("does the lesson work") gets the limit in its own paragraph; the sceptical head ("so I must buy this") reads in the first comment that any scheme or their own lesson meets the line
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Secondary pupils learn that AI chatbots can pose risks by creating fake intimacy or offering harmful advice, and how to think critically about new technology | `data/schools-checker/requirements-register.csv` RSHE-07, requirement (secondary RSE, online safety and awareness, point 15) |
| In effect since 1 September | `data/schools-checker/requirements-register.csv` RSHE-07, effective_date; `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` E1 |
| Schools must have regard; good reasons to depart from a should | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` E2 |
| What to have ready: lesson plan and resources covering AI chatbots; pupil voice | `data/schools-checker/requirements-register.csv` RSHE-07, evidence_to_show |
| Sits with the RSHE lead and teachers | Inference from applies_to "All secondary schools (RSE)"; the help file gives no owner for lines we cover. Marked as ours, not as an official allocation |
| We teach it; two Key Stage 3 lessons named | `shared/schools-checker-help.ts` RSHE-07, kind ours, item RSHE-S-OSA-15; `shared/schools-rshe-2026.ts` verdict FULL, modules ks3-22-when-an-ai-acts-like-a-friend and ks3-24-is-it-doing-my-thinking |
| Mapping page open with no login | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` G3 |
| Free one term pilot, two local schools this spring, two lessons matched to phase, no card, no contract, no pupil data | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` G1 and "Pilot offer, decided"; https://schools.guidedchildhood.com/pilot read 3 December 2026 |

---

## GDC 093. Governor training, including online

Checklist line: KCSIE-07. On the checklist: Not something we do. Format: text. Proposed slot: Tue 9 February 2027.

Sells nothing. The first comment says there is nothing of ours to link.

### The post

Every governor and trustee receives safeguarding and child protection training, including online, at induction. That's what Keeping Children Safe in Education 2026 asks of a board.

It also asks for a senior board level lead for safeguarding.

Who owns this one is in the name. Governor and trustee training is arranged by the board. Guided Childhood doesn't provide it, and a classroom scheme can't stand in for it.

What to have ready: governor training records with dates, and the name of your safeguarding governor or trustee.

Ofsted's interest is leadership and governance, and the school's safeguarding culture.

There's a free place to start on the online part. The UK Council for Internet Safety publishes Online safety in schools and colleges: questions from the governing board. It's written to help governors and trustees support school leaders to keep children safe online, and KCSIE points boards to it.

Two notes on it. It was last updated in October 2022, so it's older than this year's KCSIE and needs reading beside it. And working through a set of questions doesn't count as the training. What it does is show a board where its gaps are, which is a fair thing to know before you book any.

One way to use them: put the questions on one agenda, and minute the answers next to the training dates.

This is one gap a week: one line at a time from our free online safety checklist for schools. The link is in the first comment.

If you're a governor or trustee: did your induction training cover online safety, and is the date written down anywhere?

Word count: 269.

### First comment, post immediately

Sources.

The rule: Keeping children safe in education 2026, paragraphs 86 and 87. Paragraph 182 points to the UKCIS questions. https://assets.publishing.service.gov.uk/media/6afb3830ba92e447920a6559/Keeping_children_safe_in_education_2026.pdf

Online safety in schools and colleges: questions from the governing board (UK Council for Internet Safety, published 2 November 2016, last updated 6 October 2022, read 3 December): https://www.gov.uk/government/publications/online-safety-in-schools-and-colleges-questions-from-the-governing-board

This is a line Guided Childhood doesn't cover, so there's nothing of ours to link for it.

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 957 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 11.2 words, spread 44 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: a line on what governors approve was cut (no source); "many boards have not seen it" cut (no source); the 2022 date of the UKCIS document is in the body; "Two honest notes" became "Two notes"
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical governor ("we did safeguarding training") is asked whether it covered online and whether the date is written down; the sceptical DSL reads that questions are not training
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| All governors and trustees receive safeguarding and child protection training, including online, at induction; a senior board level lead for safeguarding | `data/schools-checker/requirements-register.csv` KCSIE-07, requirement (paras 86 and 87) |
| What to have ready: governor training records with dates; named safeguarding governor or trustee | `data/schools-checker/requirements-register.csv` KCSIE-07, evidence_to_show |
| Ofsted: leadership and governance; safeguarding culture | `data/schools-checker/requirements-register.csv` KCSIE-07, ofsted_looks_at |
| Arranged by the board; we do not provide it | `shared/schools-checker-help.ts` KCSIE-07, kind theirs, owner governors |
| UKCIS, Online safety in schools and colleges: questions from the governing board; for governors and trustees, to help them support school leaders to keep children safe online; free | `shared/schools-checker-help.ts` UKCIS_GOVERNORS; `plans/research/2026-12-02-online-safety-providers.md` section 5; https://www.gov.uk/government/publications/online-safety-in-schools-and-colleges-questions-from-the-governing-board read 3 December 2026 |
| Last updated October 2022 | Same gov.uk page, read 3 December 2026: published 2 November 2016, last updated 6 October 2022 |
| KCSIE points boards to it | `plans/research/2026-12-02-online-safety-providers.md` section 5 (KCSIE para 182). Not re-read in the PDF by this session |

---

## GDC 094. Can I show a parent everything?

Checklist line: RSHE-03. On the checklist: Guided Childhood helps with part. Format: text. Proposed slot: Tue 16 February 2027.

No ask. Same guidance paragraphs as GDC 068 (the parent portal, not posted yet). This one is about the contract clause and what stays with the school; keep the two at least two weeks apart. Check the local half term before using this date.

### The post

A parent can ask to view every RSHE material your school uses. The revised RSHE guidance asks schools to show parents a representative sample of resources, and to let them view all curriculum materials on request.

The next part is aimed at companies like mine. Schools should not sign contracts with external providers that stop materials being shown to parents. Paragraph 58 goes further and says clauses that try to stop a school sharing material with parents are void and unenforceable.

So there's a small job here for the head, or whoever signs for RSHE resources. Find the sharing clause in each provider agreement you hold. Then ask every provider, us included, one plain question. Can I show a parent everything?

What to have ready: a parent portal or a presentation of sample resources, a process for when a parent asks to view materials, and provider contracts with no clause that blocks sharing. The guidance describes a parent portal as best practice. Copyright must still be respected.

Ofsted's interest is engagement with parents, under leadership and governance.

Guided Childhood helps with part of this. Our licence lets a school show parents every lesson, and nothing in it stops you. Every lesson prints a parent note saying what was taught, and there's a parent pack that explains the whole programme.

What stays with the school is how parents see the materials, at the office or online. That's your call and your process, and we can't make it for you.

This is one gap a week: one line at a time from our free online safety checklist for schools. The source and the link are in the first comment.

Word count: 277.

### First comment, post immediately

Sources.

The rule: Relationships education, RSE and health education statutory guidance, in effect from 1 September 2026, paragraphs 56 to 59. Paragraph 58 is the one on contract clauses. https://assets.publishing.service.gov.uk/media/6970e7e67e827090d02d42e0/Relationships_education_relationships_and_sex_education__RSE__and_health_education__for_intro_1_September_2026_.pdf

What Guided Childhood does here: the licence lets you show parents every lesson, each lesson has a parent note, and there's a parent pack. What we don't: decide how your parents see the materials. That part is the school's.

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 926 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 12.6 words, spread 49 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: an explanation of what copyright allows was cut (our reading, not the guidance); the licence claim is in the help file's own words
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical head ("you would say that") is told to ask us the same question as every other provider; the sceptical parent learns they can ask to view the materials
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Show parents a representative sample of RSHE resources and let them view all curriculum materials on request; do not sign contracts with external providers that stop materials being shown to parents | `data/schools-checker/requirements-register.csv` RSHE-03, requirement (paras 56 to 59) |
| Such clauses are void and unenforceable (para 58); copyright must still be respected; a parent portal is described as best practice | `data/schools-checker/requirements-register.csv` RSHE-03, notes |
| What to have ready: parent portal or presentation of sample resources; process for parent requests; contracts with no blocking clauses | `data/schools-checker/requirements-register.csv` RSHE-03, evidence_to_show |
| Ofsted: leadership and governance, engagement with parents | `data/schools-checker/requirements-register.csv` RSHE-03, ofsted_looks_at |
| A job for the head | `shared/schools-checker-help.ts` RSHE-03, owner head. "Or whoever signs for RSHE resources" is ours |
| We cover: the licence lets you show parents every lesson and nothing in it stops you; every lesson prints a parent note; the parent pack | `shared/schools-checker-help.ts` RSHE-03, kind part, text |
| Stays with the school: how parents see the materials, at the office or online | `shared/schools-checker-help.ts` RSHE-03, stays |

---

## GDC 095. The phone policy: published, and then repeated

Checklist line: PHONE-02 (with PHONE-03). On the checklist: Not something we do. Format: text. Proposed slot: Tue 23 February 2027.

Sells nothing. GDC 077 and 086 are about what a phone free rule does; this one is only the publishing and reminding line.

### The post

The DfE's mobile phones guidance, statutory since 29 June and followed in schools since 1 September, says schools should publish details of their policy on prohibiting the use of mobile phones.

Publishing is the start. Leaders should make sure all staff, pupils and parents are familiar with the policy, how it's implemented and any sanctions for breaching it. Pupils are reminded at the start of each school year, and regularly after that. Parents who need to reach their child during the day are directed to the school office. Staff shouldn't use their own phone for personal reasons in front of pupils.

The word I'd check this half term is regularly. September's reminder was a while ago.

This one belongs to the head and the school office. It isn't something Guided Childhood does.

What to have ready: the policy on your website, the letters or briefings to parents, the start of year reminder to pupils, and the line on personal phones in your staff code of conduct.

Ofsted's toolkit has leaders working with pupils and parents "to communicate expectations about behaviour, including in relation to the use of mobile phones". In July the government said "Ofsted will check school mobile phone policy on every inspection". That sentence is the government's. The toolkit is Ofsted's own wording.

The DfE publishes a guide to communicating the policy to parents, with school case studies, alongside the guidance.

This is one gap a week: one line at a time from our free online safety checklist for schools. The link is in the first comment.

If you're a head: when did the last reminder go to parents, and what did it say?

Word count: 276.

### First comment, post immediately

Sources.

The rule: Mobile phones in schools, DfE statutory guidance (statutory 29 June 2026, followed from 1 September), read again 3 December. The DfE's "Communicating your policy for prohibiting the use of mobile phones in schools to parents" and the case studies are on the same collection page: https://www.gov.uk/government/publications/mobile-phones-in-schools/mobile-phones-in-schools

The "every inspection" line: Growing up in the online world, government response, July 2026 (CP 1643). It is a government statement, and the toolkit is Ofsted's own text: https://assets.publishing.service.gov.uk/media/6a57d7ce31fb6daf31413797/NCP_Government_response_A.pdf

The toolkit, v2.0, used from 7 September 2026: https://assets.publishing.service.gov.uk/media/6a915d1c01bbff0bf8f97b51/Schools_inspection_toolkit.pdf

The free online safety checklist: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 1076 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 12.5 words, spread 64 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: the "every inspection" sentence is given as the government's, with the toolkit as Ofsted's own wording; nothing on whether phone bans work (077 and 086 carry that)
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical head ("Ofsted will check") sees which sentence is the government's and which is Ofsted's; the sceptical teacher gets the staff phone line stated plainly
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Statutory 29 June 2026, followed from 1 September | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` D1; gov.uk page read again 3 December 2026 |
| Schools should publish details of the policy; staff, pupils and parents familiar with it, how it is implemented and the sanctions; pupils reminded at the start of each year and regularly; parents directed to the school office; staff not to use personal phones for personal reasons in front of pupils | `data/schools-checker/requirements-register.csv` PHONE-02, requirement; wording checked at https://www.gov.uk/government/publications/mobile-phones-in-schools/mobile-phones-in-schools on 3 December 2026 |
| What to have ready: policy on the website; letters or briefings to parents; start of year reminders; staff code of conduct | `data/schools-checker/requirements-register.csv` PHONE-02, evidence_to_show |
| Head and school office; not something we do | `shared/schools-checker-help.ts` PHONE-02, kind theirs, owner head |
| Toolkit: "to communicate expectations about behaviour, including in relation to the use of mobile phones" | `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md` C5; `data/schools-checker/requirements-register.csv` PHONE-02, ofsted_looks_at |
| "Ofsted will check school mobile phone policy on every inspection", a government statement of 15 July 2026, not Ofsted's wording | `data/schools-checker/requirements-register.csv` PHONE-03, requirement and notes |
| DfE guide to communicating the policy to parents, and case studies, on the same collection page | `data/schools-checker/requirements-register.csv` PHONE-02, notes |

---

## GDC 096. Cyber security: the yearly risk assessment and the free staff training

Checklist line: DFE-CY-01. On the checklist: Not something we do. Format: text. Proposed slot: Tue 2 March 2027.

Sells nothing. Says plainly that this is guidance and that Ofsted has no specific toolkit line for it.

### The post

The DfE's cyber security standard asks every school to carry out a cyber risk assessment each year and review it every term.

This is guidance. Keeping Children Safe in Education 2026 says schools should consider implementing the cyber standards, and there's no specific line for it in Ofsted's toolkit.

Two things still give it weight. KCSIE treats protecting personal information as part of wider safeguarding. And for schools in the DfE's risk protection arrangement, a cyber response plan, backups and evidence of annual NCSC training are conditions of cover.

The standard also asks for cyber awareness training every year for staff with network or data access, including at least one governor or trustee. Multi factor authentication on staff cloud and admin accounts. Three backups on two devices, one of them off site. A cyber incident response plan. And reporting attacks.

On our checklist this sits with your IT provider. Guided Childhood doesn't do any of it.

What to have ready: the yearly risk assessment, training records that include a governor, a backup and restore test log, the response plan, and an acceptable use policy signed by users.

The training needn't cost anything. The National Cyber Security Centre has free cyber security training for school staff. It comes as a pack for a staff meeting or a video to watch alone, with a certificate, and it counts towards the yearly training the standard asks for. The NCSC also publishes questions for governors and trustees.

This is one gap a week: one line at a time from our free online safety checklist for schools. The sources and the link are in the first comment.

Word count: 272.

### First comment, post immediately

Sources.

The rule: DfE, Cyber security standards for schools and colleges (Meeting digital and technology standards). KCSIE 2026 paragraphs 178 and 179 say schools "should consider" them: https://www.gov.uk/guidance/meeting-digital-and-technology-standards-in-schools-and-colleges/cyber-security-standards-for-schools-and-colleges

Cyber security training for school staff (NCSC, free, with a certificate), read 3 December: https://www.ncsc.gov.uk/information/cyber-security-training-schools

Questions for governors and trustees (NCSC): https://www.ncsc.gov.uk/information/school-governor-questions

This is a line Guided Childhood doesn't cover, so there's nothing of ours to link for it.

The free online safety checklist, the lines that apply to your school with their dates and sources: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire. It is a guide to the official sources, not legal advice.

Character count: 1016 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 12.4 words, spread 67 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: the status (guidance, "should consider", no toolkit line) is the second paragraph; nothing on whether the NCSC pack was refreshed for 2026 (the research file marks that unverified)
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical head ("is this statutory") is told it is guidance; the business manager gets the conditions of cover line
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Cyber risk assessment every year, reviewed each term; awareness training at least annually for staff with network or data access, including at least one governor or trustee; MFA on staff cloud and admin accounts; three backups on two devices with one off site; incident response plan; report attacks | `data/schools-checker/requirements-register.csv` DFE-CY-01, requirement |
| Status guidance; KCSIE 2026 paras 178 and 179 "should consider"; no specific toolkit line; KCSIE links protecting personal information to wider safeguarding | `data/schools-checker/requirements-register.csv` DFE-CY-01, status, ofsted_looks_at and notes |
| For RPA members, a cyber response plan, backups and annual NCSC training evidence are conditions of cover | `data/schools-checker/requirements-register.csv` DFE-CY-01, notes; `plans/research/2026-12-02-online-safety-providers.md` section 5 (RPA cyber cover) |
| What to have ready: risk assessment; training records including a governor; backup and restore test log; response plan; signed acceptable use policy | `data/schools-checker/requirements-register.csv` DFE-CY-01, evidence_to_show |
| Sits with the IT provider; not something we do | `shared/schools-checker-help.ts` DFE-CY-01, kind theirs, owner it |
| NCSC training: free, a pack for group sessions or a self learn video, a certificate; counts towards the yearly training | `shared/schools-checker-help.ts` DFE-CY-01 text and NCSC_TRAINING; `plans/research/2026-12-02-online-safety-providers.md` section 5; https://www.ncsc.gov.uk/information/cyber-security-training-schools read 3 December 2026 ("The NCSC has produced free cyber security training") |
| NCSC questions for governors and trustees | `shared/schools-checker-help.ts` NCSC_GOVERNORS; `plans/research/2026-12-02-online-safety-providers.md` section 5 |

---

## GDC 097. Sextortion: what is taught, and who responds

Checklist line: RSHE-08 and KCSIE-13. On the checklist: Guided Childhood covers the lessons, helps with part of the response. Format: text. Proposed slot: Tue 9 March 2027.

**Handle with care.** No ask, no graphic detail, no case, no statistic. The post says twice that pupils can get help. Justin reads this one last and slowly; a DSL he trusts reading it first would be worth the day it costs.

### The post

The revised RSHE guidance asks secondary schools to teach about online scams and sextortion, and it includes a line every pupil should hear from an adult they trust: they will not be in trouble for asking for help.

The teaching covers how to identify scams relating to sex, how to get support, and the law on making and sharing sexual images of under 18s, including AI generated images.

KCSIE 2026 covers what the school does when something happens. All incidents involving the sharing of nudes or semi nudes need a safeguarding response, whether consensual or not.

The lessons sit with your RSHE lead and teachers. The response to any incident stays with your DSL, every time.

What to have ready: a scheme of work covering those points, signposting such as Report Remove, the DSL's procedure for image incidents, a safeguarding log showing each one, and staff trained on the UKCIS advice.

Guided Childhood teaches the lesson side: sextortion, the law on sharing images, and how to report and get help. Our DSL notes carry disclosure guidance. Anyone teaching it should read the lesson first and talk to their DSL.

Report Remove, from Childline and the Internet Watch Foundation, helps under 18s in the UK confidentially report sexual images and videos of themselves and get them removed. Staff can email the free Professionals Online Safety Helpline. If a child is at risk now, use your normal safeguarding procedures first.

This is the last of one gap a week, eight lines from our free online safety checklist for schools. The link is in the first comment.

If one sentence from this reaches pupils, I'd want it to be that one.

Word count: 278.

### First comment, post immediately

Sources.

RSHE statutory guidance, in effect from 1 September 2026, secondary RSE, online safety and awareness, points 4, 5, 6 and 14: https://assets.publishing.service.gov.uk/media/6970e7e67e827090d02d42e0/Relationships_education_relationships_and_sex_education__RSE__and_health_education__for_intro_1_September_2026_.pdf

Keeping children safe in education 2026, Part five. The DfE and UKCIS advice on sharing nudes and semi nudes was updated 11 March 2024: https://assets.publishing.service.gov.uk/media/6afb3830ba92e447920a6559/Keeping_children_safe_in_education_2026.pdf

Report Remove (Childline and the Internet Watch Foundation), read 3 December: https://www.iwf.org.uk/our-technology/report-remove/

Professionals Online Safety Helpline, free, by email: https://saferinternet.org.uk/professionals-online-safety-helpline

The free online safety checklist: schools.guidedchildhood.com/check
For now it covers state funded schools in North Somerset, Bristol, Bath and North East Somerset, Somerset and South Gloucestershire.

Character count: 1030 of 1,250.

### VOICE REVIEW

```
VOICE REVIEW, 3 December 2026, Claude (one gap a week session)
Voice: Justin (personal LinkedIn), schools register
Guard: PASS (node scripts/check-ai-tells.mjs on the pack)
Meter: mean 14.6 words, spread 57 percent (his 12.8, 79). Counted by hand: scripts/rhythm.mjs has no baseline files in this sparse checkout. More even than him; a rule post, accepted
Changed: no numbers on how common sextortion is (none in the allowed sources); "a pupil who knows this is more likely to tell someone" cut as an outcome claim; the KCSIE term with a hyphen is not quoted; the incident response is stated as the DSL's
Scenes: none. No anecdote, no family detail, nothing invented
Openings and endings: NOT RUN (scripts/radar/openings.mjs needs files outside the sparse checkout). By eye: opens on the named rule, as 076 to 080 do; closing questions on 090, 093 and 095 only, never two posts running
Ten checks: 1 to 10 PASS, 5 by eye only. 9: the sceptical DSL ("a provider near my incidents") reads that the response stays with them every time; the sceptical parent reads no detail that frightens and one route a child can use alone
Read aloud: PASS
Verdict: DRAFT, for Justin to read
```

### Claims used

| Claim | Source |
|---|---|
| Secondary pupils learn about online scams and sextortion, how to identify scams relating to sex, how to get support; the law on making and sharing sexual images of under 18s, including AI generated images; they will not be in trouble for asking for help | `data/schools-checker/requirements-register.csv` RSHE-08, requirement (points 4, 5, 6 and 14) |
| All incidents involving the sharing of nudes or semi nudes need a safeguarding response, whether consensual or not | `data/schools-checker/requirements-register.csv` KCSIE-13, requirement (Part five) |
| What to have ready: scheme of work; signposting, for example Report Remove; DSL procedure; safeguarding log; staff trained on the UKCIS advice | `data/schools-checker/requirements-register.csv` RSHE-08 and KCSIE-13, evidence_to_show |
| Lessons with the RSHE lead and teachers | Inference from applies_to, as in 092 |
| Response is the DSL's | `shared/schools-checker-help.ts` KCSIE-13, stays and owner dsl |
| We teach sextortion, the law on sharing images, how to report and get help; DSL notes carry disclosure guidance | `shared/schools-checker-help.ts` RSHE-08 (ours) and KCSIE-13 (part); `shared/schools-rshe-2026.ts` items OSA-5, 6 and 14 all FULL |
| Read the lesson first and talk to the DSL | `shared/schools-checker-help.ts` KCSIE-06 (staff briefings before a sensitive lesson); the same line in GDC 080 |
| Report Remove: Childline and the Internet Watch Foundation; under 18s in the UK confidentially report sexual images and videos of themselves and get them removed | https://www.iwf.org.uk/our-technology/report-remove/ read 3 December 2026. The Childline page refused the fetch (403) |
| Professionals Online Safety Helpline: free, by email; urgent risk goes through normal safeguarding procedures | `shared/schools-checker-help.ts` HELPLINE; `plans/research/2026-12-02-online-safety-providers.md` section 5; https://saferinternet.org.uk/professionals-online-safety-helpline read 3 December 2026 |
| UKCIS advice updated 11 March 2024 (first comment) | `data/schools-checker/requirements-register.csv` KCSIE-13, notes |

