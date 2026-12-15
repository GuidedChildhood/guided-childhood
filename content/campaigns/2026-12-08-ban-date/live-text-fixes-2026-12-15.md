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

## public.scripts, "The account they already have is going to have to go"

id `dff3e98f-2295-4ad5-8418-ef2ea3fca8c9`. Only these sentences changed.

- situation before: "The rules were announced in June 2026 and are expected to
  take effect in spring 2027, so you have months of warning"
- situation after: "The rules start on 26 May 2027, so you have months of
  warning"
- say_this before: "the government has said under 16s will not be allowed on
  these apps, it is not in force yet, and it is expected some time next
  spring."
- say_this after: "the government has said under 16s will not be allowed on
  these apps from the end of May next year, and Parliament still has to
  approve it."
- why_it_works before: "Be honest about the timing too. It has been announced,
  not passed. Regulations still have to go through Parliament. A parent who
  says it is happening tomorrow and is then wrong for a year has spent trust
  they will need on the day."
- why_it_works after: "Be honest about the timing too. The date is set for 26
  May 2027, but both Houses of Parliament still have to approve the rules. A
  parent who says it is happening tomorrow and is then wrong for months has
  spent trust they will need on the day."

The embedding was not regenerated: the meaning is unchanged, so search still
finds the script.

## public.expert_knowledge, DiGi's ban forecast

id `1b4ee002-35d4-477d-95ce-a81a20dafd65`.

- finding before: "From spring 2027 the UK ban is set to cover Snapchat,
  TikTok, YouTube, Instagram, Facebook and X, with messaging apps like
  WhatsApp outside it and games not named."
- finding after: "From 26 May 2027 the UK ban is set to cover Snapchat,
  TikTok, YouTube, Instagram, Facebook and X among others, with messaging apps
  like WhatsApp, online games and audio streaming outside it."
- source_name and url moved from the 15 June 2026 release to the 7 December
  2026 release. The rest of the finding is unchanged; embedding as above.

## Left for Justin

- `schools.school_lessons`, module ks4-19-readiness-at-16, slides 0, 2 and 6
  speak of the ban as a law that already shapes a pupil's life. Curriculum
  text, so it waits for Justin (the termly review rule) rather than an edit
  here.
- `public.kid_nudges` 8368a9c9: "when it closes to under 16s next spring".
  Still true (26 May is spring), so left alone.
- Four old static pages still served from `public/` (index.html, schools.html,
  evidence.html, social-billboard-landing.html) carry old ban lines, one of
  them "The UK under-16 social media law is here". Justin decides whether to
  retire them.
