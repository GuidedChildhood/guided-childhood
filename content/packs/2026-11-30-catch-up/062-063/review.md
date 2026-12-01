# GDC 062 and 063: v1 against v2, and the family captions

30 November 2026, Claude Code. Read only comparison. Nothing rewritten in v1,
nothing posted, nothing scheduled, nothing uploaded.

## Versions found

| Post | Where | What it is |
|---|---|---|
| 062 v1 | `content/research-register/packs/pack-GDC-RR-553f7dc067.json` | The pack Justin approved 23 Nov ("062 and 063 approved"). Pack QA HOLD on 3 checks |
| 062 Drive | FOUNDER APPROVAL DESK, "PACK GDC-RR-553f7dc067 GDC-062 v2 READY FOR JUSTIN, checked 2026-11-25" (doc 1A-nUNl0i_FmwsaTkQeNuz1Ya_I_tElUhvkRfT8cTQns) | v1 plus "The source is in the comments." and a repost line; card text trimmed |
| 062 v2 | `content/packs/2026-11-26-backlog-authenticity-review/GDC-062-v2.md` | Authenticity rewrite, awaiting Justin |
| 063 v1 | `content/research-register/packs/pack-GDC-RR-540fff2c03.json` | Approved 23 Nov. Pack QA HOLD on 3 checks |
| 063 Drive | FOUNDER APPROVAL DESK, "PACK GDC-RR-540fff2c03 GDC-063 v2 READY FOR JUSTIN, checked 2026-11-25" (doc 17akWFxZNNwL4pTc5Bx4FUN2xCDNdT6iBFnewCssfhbE) | v1 plus "The source is in the comments." and a repost line; first comment date cut to "November 2026" |
| 063 v2 | `content/packs/2026-11-26-backlog-authenticity-review/GDC-063-v2.md` | Authenticity rewrite, awaiting Justin |

Also on the Approval Desk: `GDC-062 research card.png/.mp4` and
`GDC-063 research card.png/.mp4` (25 Nov). Their text matches the cleared
figures, but **both print "GDC 062" / "GDC 063" on the graphic**, so neither
is usable on the family account as is.

Nothing for 062 or 063 is in "GDC POSTS, NUMBER ORDER, READY TO POST" (id 10aMT3F_jHHDaQB_SpbX-yWahLjg9_m5U)
(searched by title and by full text). No Metricool tool in this session, so
whether any 062 or 063 copy reached Metricool drafts is **not verified**. The
packs told the 14:30 handoff to pass the Instagram and Facebook drafts there;
check Metricool by hand before posting the new captions.

No motion files for 062 or 063 under `content/motion/` (it holds 055, 056,
057, 059, 061, 066 and a newsletter only). The register's "only the motion
file in Drive" refers to the research card MP4s above.

## GDC 062, line by line

| v1 (approved) | v2 | Change to a claim? |
|---|---|---|
| "The number that stayed with me was 18 percent." | Dropped. Opens on the finding itself | No. Removes an invented reflection (ten checks, 6) |
| 26,297 young people, 13 to 18, 27 EU countries, 30 March to 16 April 2026 | Same, moved to paragraph 2 | No |
| 32 / 28 / 18 percent, school day social media users, "parent, teacher or another adult" | Same figures, same base, same wording ("talking to a parent, teacher or another adult was one way they protect their mental wellbeing") | No |
| Not a trajectory; parents grouped with teachers and adults; UK not included | Same three cautions ("lumped" for "grouped") | No |
| Older group more often reported content and took breaks; "may be developing other ways" | Same, "may be finding other ways" | No |
| AI content hard to recognise and unwanted sexualised content, no figures | Same, no figures | No |
| "It makes me think about timing" ... "ordinary calm moment" | "That points to timing" ... "ordinary calm evening" | No. Drops a first person reflection |
| "I build a parent tool, and one of its first lessons gives parents a simple line" | "One of the first lessons in our app gives parents a simple line" | No. Same claim, true (parent lesson 1.4, `supabase/migrations/050_parent_lessons_seed.sql` line 170) |
| The uh oh line, "You will never be in trouble for telling me." | Identical | No. The seeded line ends "You will never be in trouble."; "for telling" matches the lesson's own parent note (line 55) |
| "The research does not show that saying this changes what a teenager will do years later. It is simply a useful promise" | Same disclaimer; "a promise a parent can make now, while it costs nothing" | No |
| No source line | "The survey analysis is in the comments." | No. Fixes pack QA failure 1 |
| Closing question | Identical | No |
| First comment: "Research Square preprint published 17 November 2026" | "published in November 2026"; caution wording tightened | No. Date made less specific, same fact |
| (Drive version only) "If more parents need to hear this before they need it, repost this." | Not in v2 | v2 drops the repost ask. Optional under check 5, never on two posts running |

Figures identical across v1, Drive and v2: **yes** (26,297; 13 to 18; 27;
30 March to 16 April 2026; 32, 28, 18 percent).

**Verdict: v2 safe to replace v1, yes.** Every figure and every caution is
unchanged; the edits remove two invented first person reflections, add the
source line the QA asked for, and soften one date. No claim is added or
widened. Still needs Justin's word; v1 stays the approved text until then.
Outstanding from the pack QA, not in the post copy: card text length and the
three hooks (the Drive card was already trimmed).

## GDC 063, line by line

| v1 (approved) | v2 | Change to a claim? |
|---|---|---|
| "Parents often ask who their child follows." / "A new study suggests that may be the wrong first question." | Same two sentences, one paragraph | No |
| 147 young people, Netherlands, 16 to 25, donated TikTok histories, about 6.7 million public videos, mostly October 2023 to May 2026 | Identical | No |
| 5.34 percent, about 126 videos a month, for the typical person | Identical | No |
| "The striking part was where that content came from. A median of 98.4 percent ..." | "A median of 98.4 percent ..." (signpost cut) | No |
| Not every feed; median of small volunteer sample; some saw much less; not UK children; preprint; no effect on beliefs, mood, politics or wellbeing | Identical cautions, one sentence joined | No |
| "But it does expose a useful gap" / "We tend to ask, who do you follow?" | "It does show a gap" / "We ask who they follow." | No |
| "That distinction belongs in preparation before a child has to work it out alone." | "That's worth teaching before a child has to work it out alone." | No |
| Primary curriculum lesson on how algorithms work: "you do not choose the feed, the algorithm does" | Same, contracted to "don't" | No. True: KS2 module 6 `ks2-06-how-algorithms-work`, `supabase/migrations/033_full_curriculum.sql`; also public at `/try/ks2-06-how-algorithms-work` |
| Study does not prove the lesson changes what a child sees or believes; "supports the practical reason for teaching how recommendation systems work" | Same disclaimer; "a reason to teach how recommendation works" | No. Slightly weaker wording, if anything |
| No source line | "The preprint is in the comments." | No. Fixes pack QA failure 1 |
| Close: "could you ask: why do you think it showed you this?" | "try asking why it showed you that one." (no longer a question) | No claim change; ending style only |
| First comment: "PsyArXiv preprint published 18 November 2026" | "November 2026" | No. Removes the two figures the QA would not clear (18, 19) |
| First comment: average age 20.4, under 16 and UK caveat, median scope, follows at donation | Identical facts | No |
| (Drive version only) repost line | Not in v2 | Repost ask dropped |

Figures identical across v1, Drive and v2: **yes** (147; 16 to 25; 6.7
million; October 2023 to May 2026; 5.34 percent; 126; 98.4 percent; 20.4).

**Verdict: v2 safe to replace v1, yes.** No cleared figure or caution moves;
v2 cuts the uncleared date, adds the source line, and trims signposting. No
claim is added or widened. Needs Justin's word; v1 stays approved until then.
Outstanding from the pack QA: the three hooks (not post copy).

## Family captions

- `062-instagram-facebook.md` and `063-instagram-facebook.md`, written from
  v2. Figures are the same in v1, so they stand whichever version Justin keeps.
  The 062 captions carry the uh oh lesson line, which the v1 family drafts did
  not; the 063 captions name the algorithms lesson, which the v1 family drafts
  did not.
- Both are Research Wednesday posts. 063's LinkedIn slot is Wed 9 Dec; run
  only one on the family account that Wednesday and move the other to 16 Dec.

## Guard results (30 November 2026)

| Check | 062 | 063 |
|---|---|---|
| `npm run ai-tells` (whole file) | PASS | PASS |
| `npm run ai-tells` (Instagram, Facebook captions separately) | PASS, PASS | PASS, PASS |
| `npm run rhythm` Instagram | mean 15.8, spread 44% | mean 15.5, spread 42% |
| `npm run rhythm` Facebook | mean 14.8, spread 57% | mean 15.6, spread 46% |
| `node scripts/radar/openings.mjs` (each caption) | openings none, endings none, tics none | openings none, endings none, tics none |
| Dash characters (U+2010 to U+2015, U+2212) | zero | zero |

Rhythm prints and never fails; spread sits below Justin's 79 percent on all
four, which the meter flags as a soft tell. Accepted for figure heavy posts.

## Not verified

- Metricool drafts for 062 and 063 (no tool in session).
- The Drive MP4s were not watched; only the PNG text was read.
- The logged in lessons route was traced in code (`app/(dashboard)/dashboard/lessons/`, `lib/lessons/parent-lessons.ts`), not opened in a browser.
