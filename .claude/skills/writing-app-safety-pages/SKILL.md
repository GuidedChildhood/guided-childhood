---
name: writing-app-safety-pages
description: Write or recheck a Guided Childhood app safety, age or device set up page for parents. Use when Justin asks what age is an app for, is this app safe, add a page for an app, the settings have changed, or wants the app pages brought up to date. Every fact comes from the maker's own page with the date it was read.
---

# Writing app safety pages

A parent is standing in the kitchen with the phone in their hand. Give the age, the real risk, and the settings to change tonight.

## Read first

`plans/2026-11-19-seo-and-app-safety-pages-plan.md`, `plans/2026-11-22-app-safety-review-list.md` for what is still unproven, and
`lib/app-safety/types.ts` for the shape. Facts live in `lib/app-safety/apps.ts`, not in the page.

## Add or recheck an app

```
- [ ] Is it already there? Which guide or device page overlaps?
- [ ] Minimum age read from the maker's UK terms
- [ ] UK store rating read, with the store and date
- [ ] Settings steps followed on the maker's help page, or on a real device
- [ ] What the settings do NOT stop, said plainly
- [ ] What to say to a child, from our scripts
- [ ] Source link and checked date on every fact
- [ ] Unproven items marked TODO-JP-REVIEW and left off the page
- [ ] npm run app-safety-test and npm run sitemap-guard
- [ ] Page looked at on a phone
```

Three different ages get mixed up: the maker's minimum, the store's rating, and what we suggest for a stage. Name which one you mean, every time.
UK law on social media ages runs through the `social_media_law` flag. Check it and docs/11 before writing a word about a ban.

## Write it

Answer in the first two sentences. Then the settings in the order they matter, one tap per line, using the exact words on the screen. Then the conversation. Then the stage check.
Never "safe" or "unsafe". Say what it's good for, what can go wrong, and what helps. No allow or deny, the same as DiGi.

## Rechecking

Work oldest checked date first. If a maker moved a setting, fix the fact, the date, and any film, guide or DiGi answer that repeats it (`git grep` the setting's name). A page nobody can verify comes down or says so.

## Never

- Use a news story, a forum or memory for an age or a setting.
- Copy the maker's help text. Explain it.
- Invent a screen. Use a real one with made up details.
- Sign up as a child to test.
