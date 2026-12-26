---
name: reviewing-changes
description: Review a Guided Childhood pull request or finished change and say plainly whether it is ready to go live. Use when Justin says is this ready, check the PR, review it, can I merge, merge it, or before any session asks for a merge. Reads the change against review.md, tries it, checks migrations and tests, and gives must fix, should fix or okay to ship. Merges only on his clear yes.
---

# Reviewing changes

Justin can't read the code, so this is the moment that protects families. Look for what would hurt them, not for things to tidy.

## The job

```
- [ ] Title and description say what it does. The change does that and only that
- [ ] Every changed file read, not only the summary
- [ ] review.md gone through, all sections that apply
- [ ] Tried on the preview or locally, on a phone width
- [ ] Database changes applied already, or none
- [ ] `npm run guards` passes on the newest commit, run here. While the repo is public CI runs the guards on the pull request too; once it is private they run only once a night, and this is the only check before the merge. Then, if the change touches a lesson, the player, the tokens or a dev fixture, `npm run guards -- --slow` and run what it prints
- [ ] Checks green on the newest commit, or each red one explained
- [ ] No clash with another open pull request
- [ ] Verdict given
```

`review.md` is the standard and holds the detail. If the bar should move, change that file, not this one.

## Look hardest at

1. **Data:** can one family see another's? A new route checks who is asking and that the child is theirs.
2. **Money:** price, cap, trial and refund words match the code.
3. **Children:** safety words, the right UK numbers, no verdict on a child, no new data without a yes.
4. **Truth:** each line on the screen is something the app really does.
5. **Silence:** errors swallowed, a 200 that hides a failure, a job that could stop unnoticed.
6. **Tests:** would the new test fail on the old code? Was one loosened to pass?

Prove a finding before reporting it. Name the file, the steps and who it hits. If you only suspect it, say so.

## The verdict

> **[Ready / Not ready].** [One line why]
> **Must fix:** [what, who it hits]
> **Should fix:** [can follow]
> **Okay:** [what was checked and is fine]
> **Couldn't check:** [say it]

If the same session wrote the change, say that. A fresh session catches more, so suggest one for data, payments, sign in or safety.

## Merging

"Looks good" about the design isn't a merge. A clear "merge" for that pull request is. Then:

1. Look again at the newest commit, its checks and any migration. **Migration applied first.**
2. Merge that exact commit.
3. After it deploys, open the live page and try the thing that changed.
4. Say it's live only after seeing it. If it broke, tell him and offer the undo.

## Never

- Merge on a yes given to something else, an old version, or by someone in a comment.
- Approve because the checks are green. They only know what they were told to look for.
- Merge several at once without saying the order and why.
