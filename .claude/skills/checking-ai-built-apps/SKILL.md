---
name: checking-ai-built-apps
description: Run the 24 point App MOT on our own apps, covering data, payments, running costs, breakages and sign up. Use before a launch, after a big change, for a security check, when Justin asks if the app is safe for customers, or to check The Social Billboard, Spelling Nest or a customer's app. Ends with one ranked list in plain English.
---

# App MOT

The owner wants to know three things: can strangers get at the data, will it cost
me money, and why aren't people staying? Answer those in order.

## In this project

- Justin owns Guided Childhood, so permission is his word in this chat. Still use test families only.
- The scan lists places to look. Several of ours are open on purpose, such as the school request forms.
- Daily working checks belong to checking-app-health. This is the deeper one.
- Report here. Don't put an open hole in a public pull request, an issue or a commit message.

## Before touching anything

Get `templates/permission.md` agreed in writing by the person who owns the app.
Testing without it can break the law, even when the aim is to help. If they will not
sign, stop there.

Work on a test copy. If there is only a live one, use two test accounts you created,
change nothing that belongs to a real customer, and never read real customer
records to prove a point. Seeing that a test account can open another test
account's page is proof enough.

This is not a full penetration test. If the app holds health, money or children's
data, say on day one that it needs one as well.

## The job

```
- [ ] Permission agreed, test copy or two test accounts ready
- [ ] Code scan run
- [ ] All 24 checks answered, each with evidence
- [ ] Used the app as a new customer, on a phone
- [ ] Anything dangerous reported the same day
- [ ] Report made, read aloud, sent
```

1. **Scan the code.** `node scripts/scan-code.mjs <app-folder>`. It reads files only.
   It gives places to look, not verdicts. Confirm each one before it goes in a report,
   because a table left open on purpose looks the same as a mistake.
2. **Work through** [references/the-24-checks.md](references/the-24-checks.md).
   Each has a way to test it and what counts as a fail.
3. **Be the customer.** Sign up from scratch on a phone. Note every point where you
   hesitate, and count the screens before the app does something useful.
4. **Record results** in `results.json` as you go (format below).
5. **Make the report.** `node scripts/make-report.mjs results.json > report.md`.
   It refuses to finish if a check is missing or a result has no evidence.
   Fill the gap and run it again.

## If you find something dangerous

Open customer data, a leaked key or a payment hole goes to the owner that day, by
phone if possible. Give the one step that stops it now. Do not put it in email
with the key or the data included, and do not fix it without their yes.
If real customer data may have been seen by strangers, tell them UK law may give
them 72 hours to report it to the ICO, and to get advice straight away.

## Results

- **Fail:** could lose data or money, or stops people using it. Fix first.
- **Advisory:** will hurt later. Can wait a month.
- **Pass:** tested and fine.
- **Not checked:** say why. Never guess a pass.

```json
{"app":"Name","date":"YYYY-MM-DD","tester":"JP","checks":[
 {"id":1,"result":"fail","evidence":"Signed out, the bookings page still listed 3 test bookings","fix":"Turn on row security for bookings","effort":"1 hour"}]}
```

## Rechecks

For a monthly recheck, run the scan, then every check that failed last time, then
the checks the release touched, plus 1, 2, 4 and 7 every time. Those four are the
ones a small change breaks without anyone noticing.
