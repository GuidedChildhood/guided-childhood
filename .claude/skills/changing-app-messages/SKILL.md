---
name: changing-app-messages
description: Add or change an email, push notification, reminder or other timed message the Guided Childhood app sends by itself. Use when Justin says email them when, remind parents, send a nudge, the digest, why did nobody get it, too many emails, or a timed job needs adding or has stopped. Keeps to one email a week, quiet hours and honest words, and proves who would get it before it goes live. For Mailchimp campaigns use building-email-sequences.
---

# Changing app messages

A message arrives in a tired parent's evening. It has to be worth it, say only what is true, and reach the right people once.

## Before adding one

- Could something already sent carry this line? Read `lib/email/lean.ts` for what is switched off and why, and `plans/email-programme-plan.md`.
- What does the parent do with it? If nothing, don't send it.
- What stops it? Every message needs an end.

## The rules in code

| Rule | Where |
| --- | --- |
| One programme email a week, from every system | `lib/email/floor.ts`, `lib/email/address-guard.ts` |
| Each send says what kind it is. Only a true receipt or something they asked for skips the limit | `scripts/check-email-guard.mjs` |
| Push limits and quiet hours | `lib/push/nudge-cap.ts`, `lib/push/quiet-hours.ts` |
| Each job has its own route and time budget, and can be run again safely | `lib/email/cron-kit.ts` |
| What runs and when | `vercel.json`, read by `lib/ops/jobs.ts` |

Never mark a message as a receipt to get past the limit.

## The job

```
- [ ] Who gets it, when, once or repeating, and what stops it
- [ ] Words written, founder-voice-review done, no dashes
- [ ] Every claim is something the app really does
- [ ] Unsubscribe or a setting to turn it off
- [ ] Dry count: how many families would get it tomorrow, and why each
- [ ] Two children, no name, no children, lapsed, unsubscribed all tried
- [ ] Runs twice without sending twice
- [ ] Added to vercel.json with a plain label in lib/ops/jobs.ts
- [ ] Test sent only to Justin's own address, on his yes
- [ ] First real run watched, and the count matches
```

Times in `vercel.json` are UTC. UK time moves twice a year, so check both.

## "Nobody got it"

Work along the chain and stop at the first no: did the job run, did it find anyone, did a limit hold them back, did it send, did it arrive, did it go to junk?
Count people at each step. The answer is usually a rule that never lets go, so ask what would ever release it.

## Never

- Send, or switch on a message, without Justin's clear yes. A merge can switch it on, so say so.
- Put a child's worry, score or name in a subject line or on a lock screen.
- Message a child directly by email.
- Print real addresses in a log, a report or a pull request.
