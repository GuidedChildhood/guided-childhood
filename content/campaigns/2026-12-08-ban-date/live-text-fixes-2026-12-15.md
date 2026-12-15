# Ban date fixes in the live database, 15 December 2026

Justin, 15 December 2026: fix the ban date everywhere. The sweep (PR 2017)
found these rows in the live database still giving the June 2026 timing. They
were changed in place with the Supabase SQL tool. This file keeps the before
and after so any of them can be put back.

Facts: `content/packs/2026-11-30-schools-ofsted-series/facts-checked.md`,
section F, F5 to F10 (gov.uk release of 7 December 2026, the draft regulations
on legislation.gov.uk, the Parliament SI tracker). The draft is affirmative and
not yet approved, so nothing calls the ban law.

## schools.requirements, the online safety checklist (U16-01, U16-02)

Changed through the register (`data/schools-checker/requirements-register.csv`
and `register-overrides.json`), built with `lib/schools-data/register.ts`
exactly as `npm run checker:import-register -- --apply` would, and written as
versions 3 and 4 with `change_source` import, because no service key is set in
a cloud session. Version 2 (2 December 2026) is the before, kept in
`schools.requirement_versions`. Last reviewed is now blank on both rows, so the
page says "Checked on 15 December 2026" without "Reviewed by Justin Phillips",
until Justin reads the new wording.

- U16-01 before: "Expected spring 2027 (government announcement, 15 June
  2026)"; "Expected to take effect in spring 2027. Not yet law."
- U16-01 after: "From 26 May 2027 (government, 7 December 2026), once both
  Houses approve the regulations"; "from 26 May 2027 social media companies
  must keep under 16s off their services ... under regulations laid in
  Parliament on 8 December 2026 ... Not yet law: both Houses must approve the
  regulations first."
- U16-02 before: "Government says before Christmas 2026; not laid as at 30
  November 2026"
- U16-02 after: "Laid in Parliament on 8 December 2026, waiting for approval by
  both Houses", source now the draft regulations on legislation.gov.uk.
- U16-02, version 5 (same day, after review): the source title was a
  description; it is now the instrument's own name, "Draft: The Online Safety
  (Restriction on Access to Services by Children Under 16) Regulations 2027
  (legislation.gov.uk, laid 8 Dec 2026)". Before: "Draft Online Safety
  regulations laid before Parliament for approval (legislation.gov.uk, 8 Dec
  2026)". The live row matches a rebuild from the register byte for byte.

## schools.requirements OFSTED-03 (found when the toolkit was read again)

Not the ban, but on the same checklist and wrong since 2 December: it called
the healthy relationships line a "needs attention" indicator, and the toolkit
lists it under likely urgent improvement (page 52; facts C4). Changed through
the register the same way, written as version 3; version 2 is the before. Last
checked is now 15 December and last reviewed is blank until Justin reads it.

- before: "Needs attention indicator: the curriculum fails to teach pupils
  about healthy relationships in line with the statutory RSE guidance."
- after: "Likely urgent improvement indicator: the curriculum fails to teach
  pupils about healthy relationships in line with the statutory RSE guidance."

## public.scripts, "The account they already have is going to have to go"

id `dff3e98f-2295-4ad5-8418-ef2ea3fca8c9`. Only these sentences changed.

- situation before: "The rules were announced in June 2026 and are expected to
  take effect in spring 2027, so you have months of warning"
- situation after: "The rules are due to start on 26 May 2027, once Parliament
  approves them, so you have months of warning" (the first fix said "The rules
  start on 26 May 2027"; the second review asked for the approval caveat here
  too, changed the same day)
- say_this before: "the government has said under 16s will not be allowed on
  these apps, it is not in force yet, and it is expected some time next
  spring."
- say_this after: "the government has said under 16s will not be allowed on
  these apps from 26 May 2027, and Parliament still has to approve it." (The
  first fix said "from the end of May next year", which turns a year wrong on
  1 January, when parents are most likely to read it; changed the same day.)
- why_it_works before: "Be honest about the timing too. It has been announced,
  not passed. Regulations still have to go through Parliament. A parent who
  says it is happening tomorrow and is then wrong for a year has spent trust
  they will need on the day."
- why_it_works after: "Be honest about the timing too. The date is set for 26
  May 2027, but both Houses of Parliament still have to approve the rules. A
  parent who says it is happening tomorrow and is then wrong for months has
  spent trust they will need on the day."

The embedding was not regenerated. None of the 343 scripts has an embedding
yet, so search is not affected.

## public.scripts, "The ban conversation" (starter set)

id `3ad6d204-7630-4a62-9015-836d35076f90`, found by the review after the first
sweep, because none of the searched phrases was in it.

- say_this before: "The law has changed on social media for under-16s. I know
  that affects you. I want to talk about what that actually means for us, not
  just say yes or no."
- say_this after: "The government has said under 16s will be kept off the big
  social media apps from 26 May 2027. I know that affects you. I want to talk
  about what that actually means for us, not just say yes or no."
- why_it_works: "connect the law to the underlying reason" is now "connect the
  rule to the underlying reason", and the opening sentence "The ban creates a
  legal surface but not a relational one." is now "The ban will change what
  the apps allow, not how your child feels about it." (second review, same
  day). Nothing else changed.

**When Parliament votes:** dff3e98f says Parliament still has to approve the
rules (in situation, say_this and why_it_works), as do the parent pages. Read
them again the day both Houses approve, with the facts file (F section).

## public.expert_knowledge, DiGi's ban forecast

id `1b4ee002-35d4-477d-95ce-a81a20dafd65`.

- finding before: "From spring 2027 the UK ban is set to cover Snapchat,
  TikTok, YouTube, Instagram, Facebook and X, with messaging apps like
  WhatsApp outside it and games not named."
- finding after: "From 26 May 2027 the UK ban is set to cover Snapchat,
  TikTok, YouTube, Instagram, Facebook and X among others, with messaging apps
  like WhatsApp, online games and audio streaming outside it."
- source_name and url moved from the 15 June 2026 release to the 7 December
  2026 release. The rest of the finding is unchanged. Its embedding was not
  regenerated, so search on this row still reflects the old games clause
  until the next embedding run.

## Left for Justin

- `schools.school_lessons`, module ks4-19-readiness-at-16, slides 0, 2 and 6
  speak of the ban as a law that already shapes a pupil's life. Curriculum
  text, so it waits for Justin (the termly review rule) rather than an edit
  here.
- `public.kid_nudges` 8368a9c9: "when it closes to under 16s next spring". One
  family's own DiGi message from 1 October 2026, not shared text, so it is left
  as written rather than edited in someone's account.
- Old static pages still served from `public/`: the ban sentences changed in
  index.html, schools.html, evidence.html, evidence-report.html and
  financial-forecast.html now give 26 May 2027 and none calls the ban law
  (PR 2017; the evidence page no longer speaks of "the Act's passage"). The
  forecast's quarter cards were left as Justin's projection: they still put
  "Ban announced" in January to March 2027, though it was announced on
  7 December 2026. The ban line in
  social-billboard-landing.html gives no date and calls nothing law, so it was
  left alone. Whether to retire the pages is Justin's.
- The four Readiness Papers (newsletters for 11 January to 1 February 2027)
  still say "the Culture Secretary has named March 2027" and that the
  regulations had not been laid, and paper four is "What to do before March".
  Flagged in `content/newsletter/running-order.md`; the lines need updating
  before 11 January, and the slot for paper four is Justin's call.
- `tools/post-desk/desk-data.json`: the two March ideas are marked out of date.
  GDC 067 (28 December) says "spring 2027", which is still true.
