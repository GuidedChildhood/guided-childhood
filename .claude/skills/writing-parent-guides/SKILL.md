---
name: writing-parent-guides
description: Write, extend or recheck a public Guided Childhood guide that answers one question parents type into Google. Use when Justin says guides, write the next guide, make the guides longer, a page for this question, full answers, or a guide is not indexed or not ranking. Shows one real script, keeps the paid line where it is, and sources every figure. For pages about one app use writing-app-safety-pages.
---

# Writing parent guides

One page, one question a parent really types, answered properly. Google has skipped our short ones, so length is not the goal but a full answer is.

## Read first

- `lib/content/guides.ts`, where the guides live, and the notes at the top on what is free and what is paid.
- `plans/2026-12-14-guides-full-answer-plan.md` for the shape and the order, and whether new pages are paused. Editing an old page is often allowed when adding one isn't.
- The newest file in `plans/seo/` for what people search and which page already answers it.

## Before writing

```
- [ ] The question in the parent's own words, with where it was seen
- [ ] No page of ours already answers it. If one does, improve that one
- [ ] The device issue entry it stands on, or a reason it needs a new one
- [ ] A proof path, so the page ends at something the app really does
```

## The full answer

1. The answer in the first paragraph, with one sourced figure.
2. What works.
3. Five steps to try tonight.
4. How it changes by age.
5. What makes it worse, with the reason.
6. One script in full, the moment, what to say, what to avoid. Read from the scripts table when the page builds, never typed into the page.
7. The stage check.

## Check

Figures go through citation-verifier. Then founder-voice-review, `npm run sitemap-guard`, `npm run seo-titles`, and the page read on a phone. After release, log the date in the plan so
the ranking can be judged six weeks later, not the next morning.

## Never

- Copy another site's wording or structure.
- Give away more scripts than the plan allows, because that line is the business.
- Say what a law will do. Say what has been announced, with the date read.
