---
name: building-app-features
description: Build or change a feature or screen in the Guided Childhood parent, child or schools app, from the ask to a pull request Justin can say yes to. Use when he says build this, add a, change the screen, make it simpler, redesign, do the next box, or shares a picture of how it should look. Plans small, checks nobody else has it, builds, proves it on a phone, and stops before the merge. For something broken use fixing-app-problems.
---

# Building app features

A parent should understand the screen in five seconds, and Justin should be able to say yes from his phone. Small changes get there, big ones stall.

## The job

```
- [ ] The ask in one sentence, and which parent or child moment it helps
- [ ] Looked for it in the code. Half of new asks already exist somewhere
- [ ] No open pull request or fresh branch has it
- [ ] Short plan in plans/ if it touches more than a couple of files
- [ ] Branch pushed and draft pull request opened to claim it
- [ ] Built with the real components and tokens
- [ ] Empty, loading, error, slow and long name states work
- [ ] Looked at on a phone and a computer, every button tapped
- [ ] Guards pass and the change is read against review.md
- [ ] Pull request says what, why, how it was checked, and what Justin does
- [ ] Stop. Merging is his word
```

## 1. Before code

- Advice from outside goes through feedback-filter first.
- `git grep` the words on the screen, then the route. Change what is there before adding beside it.
- Check open pull requests and the last week's branches (CLAUDE.md, multi session sync).
- If the ask could go two ways and the wrong one is costly, ask one question with a picture or two options. Otherwise pick, and say so.

## 2. Which skills to bring in

| It involves | Also use |
| --- | --- |
| Any screen | frontend-design, then `uiux-pro-max/design-tells.md`. Mobbin first for real examples |
| A table, column or policy | changing-the-database |
| An email, push or reminder | changing-app-messages |
| DiGi's words or rules | testing-digi-safety |
| A lesson | building-lessons |
| Any words a person reads | founder-voice-review |

## 3. Build

- Tokens live in `shared/tokens.css`. No raw colours.
- Work per child. A family with two children is where most state bugs hide.
- "Today" means the family's day in the UK, not the server's. Look for the existing day helper.
- Say only what the app then does. If a line promises something, find the code that keeps it.
- Never a yes or no verdict on a child's screen time.
- Fixture pages under `app/dev` and `app/ref-*` show a screen with made up data. Add one for a new screen, because it lets anyone check it without a login.

## 4. Payments and sign up

Read `lib/stripe`, `lib/paywall` and the founder rate code (`git grep -il founder lib`) first. The founder cap is enforced in code. The Play app must never show a way to pay. Run
`npm run checkout-test` and `npm run price-guard`, and walk the whole path as a new parent, a trial and a lapsed one. These always need Justin's own look before a merge.

## 5. Prove it

Use webapp-testing. Phone width 390 and desktop 1280, larger text on, no sideways scroll, no console errors. Read what the server answers, because a 200 can hide a failure.
Then `npx tsc --noEmit`, `npm run wiring`, `npm run design-tells`, `npm run tap-guard`, and the guard for the part you touched (`grep guard package.json`).

A guard that fails is telling you something. Fix the cause. Never add to its allowed list to get past it without saying so in the pull request.

## 6. Hand it over

> **What changed for a parent:** [one or two lines]
> **Checked:** [what was really done, and on what]
> **Not checked:** [say it]
> **Migration:** [number and whether it has been applied, or none]
> **You need to:** [look at this link, then say merge]

Never write that something is tested when only the code was read.
