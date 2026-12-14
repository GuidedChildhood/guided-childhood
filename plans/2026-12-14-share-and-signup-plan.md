# The class WhatsApp share and the sign up step (14 December 2026)

Justin, 14 December: "yes build the WhatsApp share and fix the sign up step",
after the traffic report (`reports/Traffic beyond Google search.md`) named
parent groups and class WhatsApp as the first route and the account screen as
the leak.

## What the numbers say

- 19 Nov to 14 Dec, UK, bots excluded: about 30 parents reached the result.
  Three tapped Save. None made an account. One left the account screen after
  13 seconds.
- The four accounts PostHog holds were made 14 to 33 seconds after question
  one, from the US and Bangladesh. Those are walk throughs and bots, not
  parents. So real sign ups since 19 November: none.
- The share action has been on the result since 13 October and `/v/stage-share`
  has never been opened. PostHog shows no UK tap on it. It sat at the foot of a
  long page until the 12 December short reveal.
- A lead (`starter_leads`) is only written once an email exists, and the only
  place a new parent types one is the account form, beside a password. So a
  parent who wanted the plan kept but would not make a password left nothing.

## What changes

1. **The account screen asks one thing first.** The email, alone, with one
   button. The lead is saved with the answers the moment it is given (the
   existing `/api/starter/lead`, which pings Justin's phone and puts them on
   the lead emails already written). The password, the optional first name and
   the optional birth month come on the next beat. Reference: Citi Bike and
   Cal AI on Mobbin ("What's your email?", one box, one line of why).
   Still three boxes in all, so `check-starter-order` holds.
2. **The lead keeps its answers.** `captureLead({})` after sign up replaced the
   saved answers with the name alone. Both calls now send the same answers.
3. **We can see where they stop.** Two events, no personal data:
   `account_email_saved`, and `account_error` with a fixed `kind`
   (invalid_email, short_password, exists, offline, other), never the message.
4. **The share is written for the class group.** The heading and line name the
   class WhatsApp group, the parent sees the exact message before sending it,
   and both buttons carry a `data-track` label so taps are counted.
   Same counted link, same message, same place after the door.

## Not in this change

- No new email. The lead emails already exist.
- No change to the result's door or the short reveal (PRs 1980 and 1982, two
  days old).
- No magic link sign in. It depends on Supabase mail settings nobody here can
  see; park it until the one box step has a fortnight of numbers.

## Read on 28 December

`account_email_saved` against `stage_check_step = account`, new rows in
`starter_leads`, `link_click` with label `stage-share-whatsapp`, and opens on
`/v/stage-share`.
