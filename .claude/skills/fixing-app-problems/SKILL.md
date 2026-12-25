---
name: fixing-app-problems
description: Find and fix something broken in the Guided Childhood apps and stop it coming back. Use when Justin says it's not working, this looks wrong, the button does nothing, it says the wrong thing, a parent reported, I got an error, or shares a screenshot of a problem. Makes it happen again first, fixes the cause, adds a test that failed before, and checks the same fault elsewhere.
---

# Fixing app problems

Find out what is really happening before changing anything. A fix for a guess hides the fault and makes the next one harder.

## The job

```
- [ ] Who is affected, how badly, since when
- [ ] Seen it happen, or found the proof in logs or data
- [ ] Cause named in one sentence, with the file and line
- [ ] Test or guard written, and seen to FAIL
- [ ] Smallest fix made, and the test now passes
- [ ] Same mistake looked for everywhere else
- [ ] Damage already done found and listed
- [ ] Pull request opened. Stop
```

## 1. How bad is it?

Tell Justin straight away if a child's or parent's data could be seen by someone else, money is wrong, nobody can sign in, or a safety message is missing. Give him
one step that stops the harm now, such as undoing the last release in Vercel. Ask before doing it.

## 2. See it

Use a screenshot to find the screen, then `git grep` its exact words. Recreate it with test data on the same size of phone. Usual suspects here:

| Looks like | Often is |
| --- | --- |
| Works for one child, not two | State kept per parent, not per child |
| Wrong day, or missed a day | Server time against UK time, or the clocks changing |
| Saved, but it isn't there | An error swallowed, or a 200 with a failure inside |
| Table or column missing | Migration merged and never applied. Use changing-the-database |
| Works for us, not for parents | Row security, or our admin account |
| An email or reminder never came | Timed job stopped, or a gate holding it back. Use changing-app-messages |
| Old version still showing | The service worker or a cached page |
| 401 on a preview link | Vercel's own lock. Read `plans/testing-a-protected-deployment.md` before touching code |

`git log -S "<the text>"` shows when it changed. Compare with when it started.

## 3. Fix it

Change the cause, not the symptom. If you can't explain why it broke, you haven't finished looking. After two failed tries, stop, write down what is known, and look again from the start.
Don't tidy other code in the same pull request.

## 4. Stop it coming back

Prefer a test on the real function over a check of the words in the file. Run it on the old code to prove it fails. Put it in `package.json` and the workflow, or nobody will run it.
Then `git grep` the same pattern and fix or list the others.

## 5. Tell him

> **What was wrong:** [plain words]. **Who it hit:** [number, since when]. **Fixed:** [how, and the check that proves it].
> **Still open:** [damage to repair, others like it]. **You need to:** [say merge, or nothing]

If you couldn't make it happen, say that. "Should be fixed" isn't fixed.

## Never

- Change live data, settings or a family's record without his yes.
- Open a real family's account to look. Count, or use test data.
- Delete, skip or loosen a test to get a pass.
