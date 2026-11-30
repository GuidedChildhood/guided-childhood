# Facts checked for the Ofsted schools series, 30 November 2026

Every line below was re-read in the primary source on 30 November 2026, in this
session, after the earlier research pass (`schools-ofsted/verified-facts.md`
outside the repo). Where this file and that one differ, this file is the newer
reading and the reason is given. Raw copies of every source were saved to the
session scratchpad while checking; the counts were re-run from Ofsted's own CSV
files downloaded fresh, and the CSV matched the earlier local copy byte for byte.

## A. Ofsted inspection outcomes (national)

Source: Ofsted, *Main findings: state-funded schools inspections and outcomes as
at 31 August 2026*, official statistics in development, published 10 November 2026.
https://www.gov.uk/government/statistics/state-funded-schools-inspections-and-outcomes-as-at-31-august-2026/main-findings-state-funded-schools-inspections-and-outcomes-as-at-31-august-2026

| ID | Fact | Exact wording or figure in the source |
|---|---|---|
| A1 | The renewed framework came into effect on 10 November 2025 | "the renewed education inspection framework ( EIF ), which came into effect on 10 November 2025" |
| A2 | 3,262 inspections to 31 Aug 2026, of which 3,188 full | "we have carried out 3,262 inspections, of which 3,188 were full inspections" |
| A3 | The 3,188 are 15% of state funded schools and not representative | "represent only 15% of all state-funded schools, so the grade profile is not representative of all schools" |
| A4 | Why: weaker schools are inspected more often | "As we inspect lower-performing schools more often than high-performing schools ... 17% were graded 'requires improvement' or 'inadequate' ... at their previous full inspection. This 17% compares with 10% of all 21,879 schools" |
| A5 | Expected standard or better, by area | inclusion 90%, curriculum and teaching 78%, achievement 72%, attendance and behaviour 84%, personal development and wellbeing 95%, leadership and governance 85% |
| A6 | Personal development and wellbeing had the highest share, achievement the lowest | "The evaluation area with the highest proportion of schools graded 'expected standard' or better was 'personal development and wellbeing' (95%), while the area with the lowest proportion was 'achievement' (72%)." |
| A7 | 37% had at least one area at needs attention or urgent improvement | "In 37% of inspections, schools were graded either 'urgent improvement' or 'needs attention' for at least one evaluation area." 3% had at least one urgent improvement |
| A8 | Safeguarding met in 99%; 18 schools not met, and safeguarding was rarely the only weak area | "Safeguarding standards were met in 99% of full inspections. In the 18 schools (0.6%) ..." |
| A9 | Personal development and wellbeing grade split | urgent improvement 0.3%, needs attention 4%, expected 55%, strong 38%, exceptional 2% (Figure 1 table) |
| A10 | 72% of schools got a mix of grades across the six core areas | "Seventy-two per cent of schools received a mix of different grades" |

**Our own count**, from Ofsted's school level CSV
(https://assets.publishing.service.gov.uk/media/6aec9e0a05bab4df5458aee1/State-funded_schools_inspections_and_outcomes_between_10_November_2025_and_31_August_2026.csv),
full inspections = event types "Schools S5" plus "Schools S8 deemed S5" (as labelled in the file, which uses a spaced hyphen) = 3,188,
matching Ofsted's total. Needs attention or urgent improvement by area: achievement
908, curriculum and teaching 690, attendance and behaviour 501, leadership and
governance 476, inclusion 318, early years 256 (of 2,190 with early years),
personal development and wellbeing 146 (138 needs attention, 8 urgent improvement),
post 16 41 (of 415). At least one area flagged: 1,164 (37%). Safeguarding not met: 18.

**Rule for posts:** quote Ofsted's own percentages (A5 to A8) in the body; our
counts go in the first comment as "our count from Ofsted's file".

## B. Local data (five local authorities)

Source 1, inspections 10 Nov 2025 to 31 Aug 2026: the CSV above, our count.

| Area | Full inspections | At least one area flagged | Any urgent improvement | Safeguarding not met | Personal development flagged |
|---|---|---|---|---|---|
| North Somerset | 17 | 7 | 0 | 0 | 1 |
| Bristol | 28 | 14 | 0 | 0 | 3 |
| Bath and North East Somerset | 11 | 5 | 0 | 0 | 1 |
| Somerset | 34 | 19 | 5 | 0 | 4 |
| South Gloucestershire | 25 | 7 | 1 | 0 | 2 |

Source 2, every open state funded school and its latest inspection: Ofsted,
*Management information, state-funded schools, latest inspections as at
31 October 2026* (CSV, from the monthly management information page, updated
11 November 2026).
https://assets.publishing.service.gov.uk/media/6af2dfeb8b63641b15a5c8ba/Management_information_-_state-funded_schools_-_latest_inspections_as_at_31_October_2026.csv

| ID | Fact |
|---|---|
| B1 | 697 open state funded schools across the five areas (North Somerset 80, Bristol 154, Bath and North East Somerset 80, Somerset 266, South Gloucestershire 117) |
| B2 | 123 of them had a published report card inspection by 31 October 2026 (17, 29, 12, 37, 28) |
| B3 | Safeguarding was recorded as met in all 123 |
| B4 | England: 3,637 of 21,926 schools had a published report card inspection in the same file, about one in six (16.6%). Locally 17.6%, also about one in six |
| B5 | The other local schools are still on a previous framework inspection or not yet inspected (568 and 6, from the earlier summary; the 697 and 123 were re-counted here) |

Caveats that travel with every local number: small numbers; inspected schools
are not representative (A3, A4); Ofsted publishes no schedule; inspections done
in October and November 2026 but not yet published are not in the file; never a
school name; never a comparison with England's percentage.

## C. School inspection toolkit v2.0

Source: https://assets.publishing.service.gov.uk/media/6a915d1c01bbff0bf8f97b51/Schools_inspection_toolkit.pdf
Cover: "Updated: June 2026 (v2.0)", "For use on inspections from 7 September 2026".
Summary of changes: https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/summary-of-changes

| ID | Fact | Wording |
|---|---|---|
| C1 | Safeguarding, management: leaders "ensure that pupils are taught how to stay safe and keep others safe, including online" | safeguarding section, management of safeguarding |
| C2 | Personal development, factors inspectors gather evidence on: "enabling pupils to recognise the dangers of using technology and social media inappropriately" | personal development and wellbeing section |
| C3 | Personal development, expected standard: "pupils are taught to recognise online and offline risks to their wellbeing, such as the dangers of sharing personal information and the impact of viewing harmful content online" | personal development, expected standard |
| C4 | Personal development likely urgent improvement when "The curriculum fails to teach pupils about healthy relationships in line with the statutory relationships and sex education guidance." | urgent improvement list |
| C5 | Attendance and behaviour: "leaders work with pupils and parents to communicate expectations about behaviour, including in relation to the use of mobile phones, and to foster partnerships between home and school" | attendance and behaviour section |
| C6 | The June 2026 update added clarity on "mobile phone policies" among about twenty items. Nothing in the change list names online safety or RSHE | summary of changes |

**Correction to the earlier research:** the quote "how pupils learn about online
safety" is real, but in the toolkit it sits under evaluating safeguarding **for
pupils with SEND**. Used as a general statement it overstates. These posts use C1
instead. The same applies to the Good News Post draft (see the handover note).

**Correction:** the earlier fact file cites Ofsted's statistics page for "online
safety teaching is in the safeguarding and personal development criteria". That
page does not mention online safety. The toolkit (C1 to C3) is the source.

## D. Mobile phones in schools

Source: DfE statutory guidance, https://www.gov.uk/government/publications/mobile-phones-in-schools/mobile-phones-in-schools

| ID | Fact |
|---|---|
| D1 | "This guidance became statutory on 29 June 2026." "Schools should begin following it from 1 September 2026" |
| D2 | "All schools should be mobile phone-free environments by default; anything other than this should be by exception only." |
| D3 | "it is for headteachers to decide how best to achieve this within their own unique contexts" |
| D4 | "Pupils should be taught the risks that are associated with the use of mobile phones ... to ensure they understand the decision" and "Pupils should also be taught the benefits of having a mobile phone-free environment" |
| D5 | "Parents should also be encouraged to reinforce and discuss the policy at home as appropriate" |
| D6 | Phone use to manage a medical condition: "it would not be reasonable for a school to prevent this" |

Ofsted blog, Lee Owston, 23 January 2026,
https://educationinspection.blog.gov.uk/2026/01/23/what-the-governments-updated-guidance-on-mobile-phones-means-for-school-inspections/ :
inspectors will "discuss with leaders what their policy is on mobile phones and how
this is communicated to parents and to pupils", "evaluate whether staff and pupils
understand the expectations", and "determine how consistently the school's mobile
phone policy is being followed". Where a school does not follow the guidance and
phones harm behaviour, it is "likely that the 'expected standard' for attendance
and behaviour will not be met".

**Date wrinkle:** the January blog says DfE "has made its guidance ... statutory";
the guidance page says statutory on 29 June 2026. Posts use the guidance page's
date and do not quote the blog's tense.

## E. RSHE statutory guidance

Source: https://www.gov.uk/government/publications/relationships-education-relationships-and-sex-education-rse-and-health-education
and the PDF https://assets.publishing.service.gov.uk/media/687a3d473f4bde279ef4528c/RSHE_statutory_guidance_-July_2025.pdf

| ID | Fact |
|---|---|
| E1 | Revised guidance published 15 July 2025, "came into effect on 1 September 2026" |
| E2 | "Schools must have regard to the guidance and, where they depart from those parts of the guidance which state that they should or should not do something, they will need to have good reasons for doing so." (So "must teach" overstates; "should, with good reasons to depart" is right) |
| E3 | Primary relationships education, online safety and awareness: "That there is a minimum age for joining social media sites (currently 13)". The guidance itself says "currently" (corrected after the red team: not health education) |

Deepfakes, AI chatbots and the parent portal are already covered by GDC 069, 070
and 068 (`content/linkedin/rshe-2026-school-series.md`), so this series does not
repeat them.

## F. The under 16 social media ban

Source: DSIT press release, 15 June 2026,
https://www.gov.uk/government/news/social-media-to-be-banned-for-under-16s-in-landmark-government-move-to-givekids-their-childhood-back

| ID | Fact |
|---|---|
| F1 | "expected to be brought to Parliament before Christmas, with protections expected to come into force in Spring 2027" |
| F2 | Powers already taken through the Children's Wellbeing and Schools Act; "the first set of regulations could be in effect in Spring 2027" |
| F3 | Messaging services such as WhatsApp are not intended to be included |
| F4 | Restrictions on some functions on by default for 16 and 17 year olds "to prevent a cliff-edge at 16" |

Status on 30 November 2026: a web search found a Westminster Hall debate on
2 November 2026 in which a minister repeated "before the Christmas recess" and
spring next year, and no report that the regulations have been laid. Hansard and
the Commons Library could not be opened from this machine (both blocked automated
fetching), so posts rest on the GOV.UK release only and say "expected" and "not law
yet". No month. **Re-check the morning any ban post goes out**: if the regulations
have been laid, the line becomes "laid before Parliament on <date>, not yet approved".

## G. Product and offer (live site, read 30 November 2026)

| ID | Fact | Where |
|---|---|---|
| G1 | Free one term pilot, two lessons matched to the phase, no card, no contract, no pupil data; "4 of 5 places left" | schools.guidedchildhood.com/pilot; `schools/lib/pilot.ts` (PILOT_PLACES = 5) |
| G2 | Founding schools: any primary £195 a year, first 50, "50 of 50 places left", pilot schools included; then from £495 | schools.guidedchildhood.com/pricing |
| G3 | Every online requirement in the RSHE guidance mapped to the lesson that teaches it, open with no login | schools.guidedchildhood.com/hub/rshe-mapping |
| G4 | Lessons link to the parents app so families get the home version | `content/linkedin/rshe-2026-school-series.md` (GDC 068), schools site |

**Not built, never claimed:** the free requirement checker and the automated
rules watch ("we track rule changes and tell you"). The carousel draft from the
earlier session promised both on slides 8 and 10; both are removed here.

**Pilot offer, decided:** Justin in chat, 30 November 2026: "the pilot is two
local schools this spring". Posts and the carousel say a free one term pilot for
two local schools this spring. The live pilot page still says five places with
"4 of 5 places left", so the page must be changed to match before 080 or the
carousel goes out (`schools/lib/pilot.ts`, `PILOT_PLACES`).

**Figures approved for the carousel:** Justin in chat, 30 November 2026: "approve
the six Ofsted figures for the carousel". 3,188, 15%, 95%, 72%, 37% and 99% (A2,
A3, A5, A7, A8) are now carousel rows AF-85 to AF-88 in the carousel skill's
approved figures, and in Research Pack 02 section 2c.
