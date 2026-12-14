# The school leader offer and its proof (12 December 2026)

Copied from the gather brief of 12 December 2026 and trimmed to what this pack
relies on, with the live checks from the review of the same day added (the
checklist search, the trust on a school page, the KCSIE lines). Read from
origin/main at 93c8f5fc; every live page was fetched that day. Paths are
relative to the repo root. Founder scenes are not copied here:
they live in `content/brand-story/founder-context.md`.

## 1. What a school leader is offered

**The scheme.** 35 lessons, Reception to Year 13: EYFS 3, KS1 4, KS2 10,
KS3 9, KS4 7, KS5 2.
* A word for word teacher script on every slide.
* Printables with every lesson; a parent note home after every lesson.
* Mapping pages: the RSHE matrix, the KCSIE 2026 mapping, the DSL crosswalk,
  the DPIA pack.

**Price.** On invoice, 30 day terms, against a purchase order. Not VAT
registered, so no VAT is added. One code covers every teacher.
* Bands £495 to £1,995 by phase and size (/pricing).
* Trust: on application, priced per school.
* **Founding rate:** any primary £195 a year, held while it stays. First 50
  schools only; 50 of 50 left on 12 December. Primaries only.
* /terms: a licence runs 12 months; a pilot runs 12 weeks from the day the
  code is sent; an invoice can be cancelled in the first 30 days.

**Free way 1: the checklist at /check.** No sign up, no login.
* **Coverage:** 697 open state funded schools: North Somerset (80), Bristol
  (154), Bath and North East Somerset (80), Somerset (266), South
  Gloucestershire (117).
* **What a school sees:** its own facts and latest Ofsted inspection in
  Ofsted's words, no grade; only the lines for its phase; each line with a
  date, a status, what to have ready, what Ofsted looks at, the official
  source; each labelled "Guided Childhood covers this", "helps with part" or
  "Not something we do".
* **Ticks** stay in the browser. Print keeps the ticks; "Email it to me" sends
  a blank PDF.
* **Out of area:** "No school called X yet", and an email box. Justin adds the
  local authority by hand each time.
* **The search** shows phase, local authority and postcode district. Generic
  names match many schools ("St Marys" brings up 19 across four areas), and
  "Manchester" brings up Stanchester Academy in Somerset.
* **The trust** shows on each school's page.

**Free way 2: the pilot at /pilot.**
* Five places; 4 of 5 left on 12 December. Two are kept for schools in the
  five areas "this spring". The page shows only the total.
* Two lessons matched to the phase, four for an all through school (its
  primary pair and its secondary pair), on one code for the whole staff room,
  for 12 weeks. Source: /pilot, and `schools/lib/pilot.ts` (PILOT_SET).
  * Primary: Real, pretend, or made by a computer; How algorithms work
  * Secondary: Is it doing my thinking?; Manipulation and persuasion
  * Post 16: Readiness at 16 (ks4, a Year 11 module); AI mastery and data
    rights
* Also: every printable for both lessons, the Hub, the RSHE matrix, 17 staff
  briefings, the parent pack, a reply within two working days.
* No card, no contract, no pupil data. At the end, a licence or stop.
* The form: school, name and school email required; role, phase, start date
  and "Anything we should know" optional. The notes line carries the message.
* A trust can pilot in two schools (/trusts).

**Also live:** one free lesson anyone can open,
/lesson/ks3-12-misinfo-deepfakes.

## 2. Proof paths

| Claim | Page or file |
|---|---|
| 35 lessons, Reception to Year 13 | /curriculum |
| One free lesson (misinformation, deepfakes, AI) | /lesson/ks3-12-misinfo-deepfakes |
| Script on every slide, printables, parent note | /pricing, /pilot, /trusts |
| 57 of 57 online RSHE 2026 items taught (23 primary, 34 secondary), the online part of 195 | /hub/rshe-mapping |
| 17 of 35 modules safeguarding flagged; never graphic | /hub/dsl |
| No pupil accounts, logins or data; DPIA pack | /hub/data-protection |
| Founding £195, any primary, first 50 | /pricing; schools/lib/pricing.ts |
| Pilot 12 weeks from the code; 30 day invoice cancel | /terms |
| Trust pilot in two schools | /trusts |
| Checklist free, five areas, 697 schools | /check; schools/lib/checker/guides.ts |
| Pilot places and lesson pairs | /pilot; schools/lib/pilot.ts; schools/lib/pilot-places.ts |

All the pages above returned 200 on 12 December, none redirected to /unlock.
/hub/ai-governance redirects to /unlock, so a prospect cannot see it.

## 3. The checklist's KCSIE and RSHE lines

* **KCSIE 2026** (in force 1 September 2026): the DSL role, training, sharing
  nudes, and generative AI where the school uses it.
* **Deepfakes and misinformation:** RSHE lines, on secondary checklists only.
  A primary DSL sees neither.
* **The ban:** from 26 May 2027 under 16s cannot hold accounts on services in
  scope (gov.uk, 7 December 2026; regulations laid 8 December). The duty is on
  the services. The checklist's "Coming next" line is stale: it still says
  expected spring 2027.

## 4. Never say

* National, or every school. It is five areas plus a hand add.
* Compliant, meets RSHE, we check your school, Ofsted ready, ready for
  inspection.
* Curriculum checker. It is a requirements checklist.
* RSHE is "must teach". The guidance is "must have regard".
* Covers all of RSHE or replaces PSHE. It is 57 online items of 195.
* Covers the new national curriculum or the computing curriculum.
* The ban is law or in force, or "spring 2027". The duty is on the platforms.
* Schools are using it: no counts, no testimonials, no peer names.
* Outcomes for children, "proven", "reduces harm".
* Filtering or monitoring, going phone free, the phones guidance.
* AI governance, rule change emails as a service, workshops, French.
* A pilot deadline or urgency; places left without reading /pilot that
  morning.
* A founding rate for a secondary; any price in a first message.
* Any comparison with Oak, Jigsaw, Common Sense or Project Evolve.
* Another school's name, a link to a school's checklist page, its Ofsted
  panel, any school on the waitlist.
* That Justin is a teacher.

## 5. Standing rules that bind LinkedIn outreach

* No automation, scraping, extensions or exports. Email addresses come only
  from the government register and the school's own website, never LinkedIn
  (`content/campaigns/school-prospects/README.md`).
* Justin writes every one to one message. Claude gives bare prompts and
  checks four things: facts, rules, AMBER or RED, at most three fixes.
  `npm run ai-tells -- --community` must pass and `own-words` must show at
  least 90 percent his words (founder voice review).
* Posts follow `.claude/skills/content-engine/linkedin-cta-rules.md`: profile
  first, Featured holds the checklist.
* In other people's posts and groups: a real comment, never the link; ask a
  group admin before sharing anything.
* From the school email campaign
  (`content/packs/2026-10-06-schools-pilot-email-campaign/README.md`): one
  ask, and it is interest; trust first, then its schools from day three; no
  claims about other schemes; nothing about outcomes; honour a no the same
  day; measure replies; send Tuesday to Thursday, 9.30 to 11am or after
  3.30pm.
* Advice from a school goes through feedback filter before anything is built.
