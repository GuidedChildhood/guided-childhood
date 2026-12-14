# GDC 103: More time, not less teaching (school readiness campaign)

STATUS: APPROVED by Justin, 11 December 2026. Queue state APPROVED. ChatGPT checks
before any Metricool draft; nothing is posted or sent by Claude. Lane: schools.

Drive folder: https://drive.google.com/drive/folders/1EK-hN85NPqW_VdXNL-cF9QlO5MW5_XcH

| # | Piece | Repo | Drive |
|---|---|---|---|
| 1 | LinkedIn newsletter | `01-linkedin-newsletter.md` | https://docs.google.com/document/d/1dt-33mH32CHcmnOQMiH7obzgITwRrt8GgAQSjI-rfS0/edit |
| 2 | Substack edition (parents) | `02-substack.md` | https://docs.google.com/document/d/1ZasS_Xq9Zs8oIgyWWMU4ehaCYBXeknYXuvy9zYN-BRE/edit |
| 3 | Short LinkedIn post and first comment | `03-linkedin-post.md` | https://docs.google.com/document/d/1Qaflbv2bB1o2VIMmu_5y5w_bmFHZ5c1NJS3frgnJWA0/edit |
| 4 | Instagram and Facebook | `04-instagram-facebook.md` | https://docs.google.com/document/d/1vDtHKQvT_aDejK_GpSzi4m2ks809FAWTVRBb4po-aXY/edit |
| 5 | School outreach email | `05-school-email.md` | https://docs.google.com/document/d/127IzKfXQnPQ7T9PI9ZHdqjU0vV7b046OF_ETROCbDDU/edit |
| 6 | Landscape newsletter cover, 1920 by 1080 | `content/motion/GDC-103/cliff/out/gdc-103-newsletter-cover.jpg` | https://drive.google.com/file/d/1drQPhLNkaFvmq9PC3H1s85PjZTjzmJcM/view |
| 7 | Five slide evidence carousel (LinkedIn PDF) | `content/motion/GDC-103/carousel/` | https://drive.google.com/file/d/1zLB3iW9C5x5FOozP11izHSE481zcfGkz/view |
| 7b | Carousel motion, 1080 by 1350 and portrait | same | https://drive.google.com/file/d/1YdaDu1NyKyjmcbVY3lcSkLdZscVg2HVi/view · https://drive.google.com/file/d/1-zqt8HhkMvkVxCzVrfNB5QT4jWhvUd1K/view |
| 7c | Facebook single image (slide 1) | same | https://drive.google.com/file/d/147gYF_F9YfQfAyc-obXL-cdoeNolkYnS/view |
| 8 | Silent motion, cliff edge to staged pathway, landscape 1920 by 1080, 13 s | `content/motion/GDC-103/cliff/` | https://drive.google.com/file/d/1TxNEwfYNHdPJS5ehQV-SG2PumCLbFqxG/view |
| 8b | Same, portrait 1080 by 1920 | same | https://drive.google.com/file/d/1GoWtlo3VYUZ0jU7D1qlPrOH0RrXaOzR9/view |
| 9 | CTAs | checklist https://schools.guidedchildhood.com/check · pilot https://schools.guidedchildhood.com/pilot · free lesson https://schools.guidedchildhood.com/lesson/ks3-12-misinfo-deepfakes | all three return 200, read 11 Dec |

## The argument, and where each part comes from

- DfE, 8 Dec 2026 (read in full): schools don't enforce; no new safeguarding duties; children can still ask for help; "continue teaching online safety"; children will "need the knowledge and confidence to use social media safely when they turn 16". The page does **not** mention RSHE, the curriculum or "more time to prepare". Those are written as Justin's reading, labelled so in the newsletter.
- Release, 7 Dec: 26 May 2027 restriction, laid 8 Dec; exempt messaging, gaming, audio. The 16 and 17 defaults (no autoplay, curfew) are planned, regulations not yet laid; the government will lay them "no later than May 2027" (the date is for laying, not for coming into effect). The defaults detail is on the DfE page. Kept separate in every piece.
- Existing provision acknowledged in every long piece: RSHE statutory since 2020; revised guidance in effect 1 Sept 2026 (facts in `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md`, E1).

## Product claims, each checked against the repo and the live site (11 Dec)

| Claim | Proof |
|---|---|
| 35 lessons, Reception to Year 13 (EYFS 3, KS1 4, KS2 10, KS3 9, KS4 7, KS5 2) | `shared/schools-curriculum.ts`, live /curriculum |
| Each lesson lists the lessons it builds on; Year 11 closes on readiness at 16 | `shared/schools-progression.ts` (BUILDS_ON), module ks4-19 |
| Teacher script, printables, a note for parents on every lesson | `content/modules`, schools home page |
| 57 online RSHE 2026 requirements mapped, the online part of 195 items | `shared/schools-rshe-2026.ts`, /hub/rshe-mapping |
| Free checklist, no login, five South West areas first, waitlist elsewhere | `schools/app/check`, live /check |
| Pilot: five schools, two lessons, a term, no card or contract, two places local | `schools/lib/pilot.ts`, live /pilot |
| No pupil accounts, no pupil data | schools home page FAQ |

Not claimed anywhere: a "curriculum checker" (the live tool is a requirements
checklist), "meets RSHE", computing coverage, Ofsted or inspection readiness,
schools using it, outcomes for children, a pilot deadline, Year 11 as the end.

## Duplication

099 (live 10 Dec) used the date, platform duty, Ofcom, the 16 and 17 line, "a date
is useful, it still isn't a clear plan" and "twelve years of practice time". None
reused; this campaign leads on the DfE schools guidance. 090 to 097 (schools, Jan to
Mar) and the Readiness Papers (Jan) are on other ground. The 8 Dec ban-date campaign
was parents and the guide; this is schools and the checklist.

## Founder voice review

```
VOICE REVIEW, 11 December 2026, Claude
Voice: Justin (1, 2, 3, 5), family account (4)
Guard: PASS, npm run ai-tells, all five files (one hyphen in a send note fixed)
Meter: short post 206 words, sentence spread 50 percent against his 79 (soft, judgement;
  one long sentence added); openings: no match with the last ten, no house tics
Changed: post paragraph two merged into one long sentence; "cliff edge, not a
  staircase" rewritten as a full sentence; the stranger and livestream defaults removed
  (could not tie them to 16 and 17 year olds at page level)
Scenes: none. Ten checks PASS. Claim check: every product line against the table above.
Read aloud: PASS
Verdict: CHANGES MADE
```

## Open items for Justin

1. Approved 11 December; ChatGPT corrections applied. Short post Sat 19 Dec 12:30. FINAL-POSTING-PACK.md is canonical.
2. ChatGPT's newsletter and LinkedIn drafts were not in Drive; only its school email
   draft was found and used. Paste the others if they should be merged in.
3. The checklist covers five South West areas. A national LinkedIn audience mostly
   meets the waitlist. Every piece says so.
4. Found on the live site, not changed here: the schools home page says "Ready for
   inspection"; lesson ks4-19 and the home page describe the ban as already in force.
5. The email goes only to the consented waitlist tag, never the 4 December import.
