# Close the gaps: how the free online safety checklist hands a school its next step

Week of 30 November 2026. Written 2 December 2026 after Justin's ask:
"yes we cover it, and make sure we do it in the best way possible, better than
Oak, Jigsaw and the rest, so we have the perfect solution for all gaps that are
ours. How about the gaps we can't fix?"

Research: `plans/research/2026-12-02-online-safety-providers.md` (every claim
sourced; statutory text checked against the gov.uk PDFs).

## The idea in one line

The free checklist shows a school its gaps. Every gap line then says, honestly,
who closes it and how: Guided Childhood where we genuinely do, partly where we
do part, and the right owner plus the best free official tool where we do not.

## Why this beats the other providers

From the research, nobody does these today. We already have most of the parts.

| What a school needs | Oak | Jigsaw | PSHE Assoc. | SWGfL | Us today | Us after this |
|---|---|---|---|---|---|---|
| Lessons mapped line by line to the 2025 named harms, published | claims alignment | claims | programme only | no | yes, 57 of 57 public | same, shown on each gap |
| Primary and secondary in one scheme | yes | yes | yes | n/a | yes | same |
| Parents see what was taught (RSHE paras 56 to 60) | no | not found | letter template | no | parent note per lesson, open lessons | named on the RSHE-03 and KCSIE-09 gaps |
| Policy text | no | not found | no | template | yes | linked from the gap |
| Staff briefings | no | yes | members | paid | yes | linked |
| Evidence for a deep dive | no | not found | no | 360 safe | coverage record, subject lead kit | linked |
| Says what it does NOT do and who does | no | no | no | partly | policy page only | on every gap line |
| Free self check against all the 2026 duties | no | no | no | 360 safe (long) | yes | same, plus handover sheet |

The win is the last two rows: one place that tells a head the whole truth,
including the parts we do not sell.

## The three kinds of gap

Every public line in the register gets exactly one kind, in a guarded data file
(`shared/schools-checker-help.ts`):

1. **We cover this.** Guided Childhood teaches or provides it in full. The note
   names the thing and links the public proof (the RSHE mapping, an open
   lesson). RSHE counts are computed from `shared/schools-rshe-2026.ts`, never
   typed.
2. **We help with part of this.** We provide a named part; the note says
   exactly what stays with the school, in the words the policy page already
   uses ("What the programme provides, and what stays with the school").
3. **Not something we do.** The note names the owner (your IT provider, your
   DSL, your governors, the head) and the best free official route, with its
   link. No product of ours is mentioned.

Context lines (platform duties, the under 16 ban, proposals) get no note: there
is nothing for a school to do.

### Draft coverage table (to be held by the guard)

| Line | Kind | What the note says, in short | Proof or free route |
|---|---|---|---|
| RSHE-01 Teach the revised guidance | We cover | Our lessons teach all N online items for your phase, mapped line by line | /hub/rshe-mapping (open) |
| RSHE-04 to RSHE-10 the pupil learning lines | We cover | Taught in named lessons, each item mapped | /hub/rshe-mapping, items pinned by id |
| RSHE-03 Parents see what is taught | We cover | Every lesson is open to read with no login, and each sends a parent note home. You share the link | open lessons, parent pack |
| RSHE-02 RSE policy and consultation | Part | Policy ready text and a parent pack built for the consultation. Adopting, publishing and consulting stay with you | policy text, parent pack (licensed) |
| RSHE-11 Withdrawal | Part | Policy text has a right to withdraw section. Handling requests stays with you | policy text |
| KCSIE-02 Online safety as a running theme | Part | Curriculum, policy text, staff briefings, DSL notes and parent notes. The whole school approach stays yours | Hub |
| KCSIE-04 DSL role | Part | A DSL crosswalk of every safeguarding flagged lesson. The job description is yours | DSL crosswalk |
| KCSIE-06 Staff training | Part | Staff briefings before sensitive lessons. Annual safeguarding training stays with you | free: DfE RSHE training modules |
| KCSIE-08 Taught to keep safe, including online | We cover | The lessons, primary and secondary. Tailoring for pupils with SEND stays with the teacher | mapping |
| KCSIE-09 Parent contact on online safety | Part | A parent note after every lesson and the parents app. Telling parents your filtering setup and the sites pupils use stays with you | free: DfE Kids Online Safety campaign |
| KCSIE-11 Generative AI | Part | The AI governance area for reviewing tools | free: DfE generative AI guidance |
| KCSIE-12 Online safety in the child protection policy | Part | Policy ready text, safeguarding section | free: SWGfL and LGfL templates (KCSIE 2026) |
| KCSIE-13 Nudes and semi nudes | Part | Lessons teach sextortion and the law; DSL notes carry disclosure guidance. The response is the DSL's | free: Professionals Online Safety Helpline |
| OFSTED-02, OFSTED-03 What inspectors look at | Part | The taught record and deep dive questions. Information systems stay with IT | coverage record, subject lead kit |
| OFSTED-05 Partnership with parents | Part | Parent pack, parent notes, parents app | Hub |
| KCSIE-03, DFE-FM-01, DFE-FM-02 Filtering and monitoring | Not ours | Owner: the SLT lead with the DSL and IT provider | Plan technology for your school; TestFiltering; UKSIC guidance; LGfL checks template |
| DFE-CY-01 Cyber security | Not ours | Owner: IT provider | NCSC staff training; NCSC PDNS; RPA cyber cover |
| DFE-DS-01 Digital standards | Not ours | Owner: IT provider and the digital lead | Plan technology for your school |
| KCSIE-07 Governor training | Not ours | Owner: the governing board | UKCIS questions from the governing board |
| KCSIE-01, KCSIE-05, KCSIE-10, KCSIE-14 | Not ours | Owner: head and governors | the guidance itself |
| PHONE-01 to PHONE-03, OFSTED-04, CWSA-02 | Not ours | Owner: the head | Mobile phones in schools guidance |
| AI-01 | Part | AI governance area helps you judge a tool against the standards | DfE product safety standards |
| CWSA-03, CWSA-04, CWSA-05 | Not ours | Owner: head, DSL, trust | the Act |

Every "We cover" and "Part" claim is checked against the page it names before
merge. Any claim that cannot be shown is downgraded, never softened in words.

## What the school sees

On each line's fold, under "What to have ready, and the source", one more row:
**How to close this** with the kind as a small chip and one or two sentences.

Under the tally, a summary of the school's own open lines (not yet and working
on it), counted in the browser from its own ticks:
"Of your 7 open lines: 4 Guided Childhood covers, 2 we help with, 1 for your IT
provider." Then one button: "Close ours with a free pilot".

In print, a **handover sheet**: open lines grouped by owner ("For your IT
provider", "For governors", "For the DSL", "Guided Childhood covers"), each with
its free route, so a head forwards one page to the IT provider. Nothing leaves
the browser to make it.

Design: Mobbin references for checklist recommendations and handover summaries
(GoHenry and Finch style progress), then our butter and ink. Chips reuse the
existing gc-chip styles; no new colours.

## The gaps we cannot fix: the recommendation

1. **Say so plainly.** "Not something we do" on the line, never a vague link.
   It is the reason a DSL trusts the lines where we say we do.
2. **Name the owner.** IT provider, DSL, governors or head. Most gaps stall
   because nobody knows whose they are.
3. **Give the best free official route**, with the exact first step: Plan
   technology for your school, TestFiltering, NCSC training, the UKCIS governor
   questions, SWGfL and LGfL policy templates. Free, official, named in KCSIE
   where possible.
4. **Hand it over in one page.** The handover sheet groups open lines by owner.
5. **Keep it current.** The rule change emails already tell a school when a
   line changes, including the ones we do not cover.
6. **Later, partners, never paid placement.** If a school asks for a named
   filtering or training provider, a short vetted list, clearly labelled, with
   no fee taken for being listed. Not in this build.

## Later phases (not this build)

- **The gap plan helper (AI).** Inside the licensed Hub, behind the school
  code and the DPA, never on the open checklist. A school chooses to send its
  open line ids, and only the ids, no school name. The helper writes a short
  ordered plan from the register's own "what to have ready", the help map and
  the free routes, using DIGI_MODEL from config. A pathway, never a verdict, and
  never "compliant". Needs a DPIA line and Justin's yes on the privacy wording.
- **A guided filtering review record**: the annual review KCSIE para 173 asks
  for, as a form a non technical SLT lead can finish and print. It is the gap
  every provider leaves (research, section 4).
- **One gap a week posts**: eight drafts through the content engine, each
  naming one line, what to have ready and the source, linking the checklist.
  Drafts only.

## Build order (this PR)

1. `shared/schools-checker-help.ts`: the help map, typed, with the RSHE
   item ids pinned and counts computed.
2. `scripts/check-checker-help.mjs`: every public action line has exactly one
   kind; every link resolves to a real route or an allowed host; no "compliant";
   no dashes; RSHE items exist and are FULL. Wired into wiring.yml.
3. The fold row, the open lines summary and the handover sheet in print.
4. Desktop and phone check on the preview; console clean.

Claimed in draft PR "Checklist: how to close each gap". No migration.

## 3 December 2026: the later phases, built (Justin: "build")

- **Filtering review record** at /check/filtering-review: the yearly review KCSIE
  2026 paragraph 173 asks for, as eight short sections a senior leader can
  finish and print. Prompts come from register lines KCSIE-03, DFE-FM-01 and
  DFE-FM-02. Saved in the browser only. Open, never indexed. Linked from the
  filtering lines as a free route; filtering stays "not something we do".
- **Your next steps**: every gap line now has a first step, and the school's
  open lines show it with who does it, on screen and on the printed handover.
  This is the gap plan, worked out in the browser from the school's own ticks.
- **The AI version is NOT built, on purpose.** The schools app may not call a
  model: scripts/wiring-check.mjs fails the build if it imports the Anthropic
  SDK, and the DPA and privacy notice name five providers
  (scripts/check-schools-legal.mjs). An AI helper needs Justin's decision to add
  a sub processor, a DPA and privacy notice change, and an email to every
  licensed school. Until then the plan is computed, not generated.
- **One gap a week posts**: eight drafts in
  content/packs/2026-12-03-one-gap-a-week/. Drafts only.
