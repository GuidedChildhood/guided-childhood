# Fit check: teaching a business its own jobs as Claude skills

Drafted 1 January 2027. DRAFT ONLY. Nothing here is on a website, a listing,
Mailchimp or a post, and nothing has been sent to anyone.

The idea came from a Garry Tan and YC video ("a markdown file is an
employee"): help small business owners teach their own weekly jobs to Claude
as skill files that learn from every correction, with one context folder per
customer, a pinned page showing each skill and whether it is getting better,
and trusted jobs moved onto a schedule that asks the owner for an ok before
anything goes out.

## 1. What the agency already sells

I searched the repo (`git grep -i` for agency, side agency, client, Growth
Audit, App MOT, AI helper), the synced agency skills and Google Drive.

**What I found: the services, but no prices.**

| Service | Where it is written down | Price recorded? |
|---|---|---|
| Growth Audit (paid): intake, data run, hand checks, six area score, branded report with a 90 day plan, walkthrough call. About 3 to 4 hours of Justin's time. "Your audit fee comes off" if they buy the fixes | running-growth-audits skill | No. The fee and the fixes are "priced from the service menu" |
| Free Growth Score (lead magnet, about 15 minutes) | running-growth-audits | Free |
| Monthly visibility tracker (a scheduled loop on the 1st, stops for Justin's review) | running-growth-audits | No |
| App MOT, the 24 point check of an app built with AI tools | checking-ai-built-apps | No |
| AI helpers: one job at a time, a job sheet, tested on hard cases, then Draft, Ask, On | setting-up-ai-helpers | No |
| Project brain: CLAUDE.md, STORY.md and a decisions log per client | managing-client-projects | No (a way of working, used inside other jobs) |
| Websites, client copy, carousels, email sequences, booking pages, Google profiles, communities, AI search audit, securing AI use, AI news tracking, launch plans, case studies | the other synced agency skills | No |

The proposal and audit skills both say to read "the service menu" for
current prices and never to make one up. **I could not find that service
menu** in the repo, in the synced skills or in a Drive search for "Growth
Audit", "service menu" and "App MOT". So I have not guessed any current
price. Every figure in 02-offer.md is a proposal for Justin's yes, with the
sum shown, not a fact about what the agency charges today. This is question
1 in 05-questions-for-justin.md.

One thing to keep apart: `content/packs/2026-07-08-agency-operating-system/`
is about an outside agency that helps Guided Childhood with visuals and
scheduling. It is not Justin's side agency and does not describe its offer.

Other facts that bind the offer:

- Guided Childhood comes first. The agency is capped at one and a half days
  a week (checking-in-daily skill).
- The helper rules already say: switch on one job at a time, nothing sends
  without the owner's yes, never promise savings you have not measured.

## 2. Does it fit, or overlap?

It overlaps a lot, and that is good news.

- **setting-up-ai-helpers** already does one job, a job sheet, testing, and
  the Draft, Ask, On ladder. That ladder is exactly "trusted jobs move onto
  a schedule that asks for an ok".
- **managing-client-projects** already gives each client a folder Claude
  reads first. That is the "context folder per customer".
- **improving-skills** already has the rule "the same correction twice is a
  missing instruction". That is "if you have to ask twice you have failed".
- **running-growth-audits** already has a monthly loop that stops for
  review, which is the shape of the monthly fee.

What is new is the packaging: three jobs instead of one, the corrections log
as the thing the customer can see, the pinned page, and a monthly fee for
keeping the loops honest.

**Recommendation: an upgrade, not a new lane.** It should replace
setting-up-ai-helpers as the way helpers are sold (a helper becomes one of
the three skills), and sit as the natural next step after a Growth Audit or
an App MOT. It does not replace the audit, which finds the problem; this
fixes the weekly drag the audit often turns up.

## 3. Who buys it

The owner of a business of one to about ten people who:

- already pays for ChatGPT or Claude and uses it a few times a week;
- keeps pasting the same background in and making the same corrections;
- has two or three jobs they hate doing every week (quotes, follow ups,
  social captions, the weekly numbers, replying to enquiries);
- is comfortable saying ok on their phone, and wants to keep that control.

Not for: businesses that want a chatbot talking to customers on day one,
anyone whose main jobs involve medical, legal or money advice, or anyone
expecting a finished "AI employee" they never look at.

## 4. What it must never promise

- A number of hours saved, money saved or "an employee replaced". The helper
  skill says never promise savings you have not measured. We measure with
  the customer after the fact, in their own count.
- That it runs on its own. Every outward action waits for the owner's ok,
  and money, refunds and complaints never move past Ask.
- That it never makes mistakes. The whole offer is built on mistakes being
  caught and written down.
- Regulated advice, anything involving children's, health or money data
  without proper advice, or handling another customer's details.
- That it works without the owner. It learns from their corrections. If
  they stop correcting, it stops learning. Say so in the first call.
- Any result from Justin's own system as if it were a client result.

## 5. How it fits one and a half days a week

One and a half days is about 12 hours. My estimate of the work, to be
checked against the first real client:

| Stage | Justin's time (estimate) |
|---|---|
| Interview and picking the three jobs | about 2 hours |
| Building and testing three skills against the owner's real examples | about 6 hours |
| Context folder and the pinned page | about 1 hour |
| Teaching session (how to correct, how to say ok) | about 1 hour |
| Week two check in and week four review | about 1.5 hours |
| **Setup total** | **about 11 to 12 hours, spread over four weeks** |
| Monthly: read the corrections log, tighten the skills, add one new skill | about 2 to 3 hours a client a month |

So, at most one setup in progress at a time, and no more than three or four
monthly clients alongside it, or Guided Childhood starts paying for it. A
waiting list is better than a fourth setup.

## 6. Verdict

Fits. It is the agency's existing helper, project brain and loop skills sold
as one thing a small business owner can understand, with Justin's own repo
as living proof. Two gaps before it can be sold: a price list (the service
menu is missing) and the per skill pinned page, which does not exist yet in
our own system either (see 04-case-study-outline.md).
