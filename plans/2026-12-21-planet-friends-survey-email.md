# Planet Friends toys: the two question survey to our parent list

21 December 2026. Step 1 of `plans/2026-12-08-planet-friends-next-steps.md`.
DRAFT, NOT SENT. Justin sends it, from his own name.

## The email

**Subject:** Would you want a Pebble or Bloop you can hold?

**Preview text:** Thinking about soft toys, and asking you first.

Hi {first name},

We're thinking about making Pebble and Bloop as soft toys, and I'd rather ask
you before we spend anything on it. Two questions. A one letter answer to each
is plenty.

1. If we made a soft Pebble or Bloop at £28, would you order one now, knowing
   it would take a few months to arrive?

   A. Yes, Pebble
   B. Yes, Bloop
   C. Yes, both
   D. No

2. We've also looked at a Bloop with a small speaker inside. It would say your
   child's routines out loud, like getting ready for school or bedtime, from
   the jobs you already set in the app, and cheer when you say yes to a
   finished job. It would have no microphone, so it can't hear anything, and
   it would never chat with your child. How would you feel about that?

   E. I'd want one
   F. Maybe, depending on the price
   G. Not for us

Just reply with two letters, like B and E. A line on why helps too.

Some toys on sale now listen to children and talk back through an AI chatbot.
We won't make one of those. Your child never chats with an AI in our app, and a
toy from us would be the same.

Justin

## Every claim and where it is true

| Line | Proof |
|---|---|
| £28 | `plush_pebble` seeded at £28 in `supabase/migrations/102_shop.sql` (inactive) |
| A few months to arrive | master sample plus a production run; `research/planet-friends-ai/03-plush-manufacturers.md` |
| Routines from the jobs you set | `lib/quests/routines.ts` (`ROUTINE_PACKS`), jobs in `lib/quests/templates.ts` |
| Cheers when you say yes | `app/api/quests/approve/route.ts` fires the streak celebration; the pod would play Bloop's on the same event |
| No microphone | decided 8 December 2026 (`plans/decisions.md`) |
| Toys on sale that chat through an AI | `research/planet-friends-ai/01-ai-companion-toys.md` |
| Your child never chats with an AI | THE-STORY section 7, `scripts/check-child-has-no-model.mjs`. The two places a child's words reach Anthropic (homework hints, Tell me what is happening) give a fixed card or our own checked answer, not a chat, and the privacy policy says so since PR 1939 |

The email promises nothing: no date, no product, no price for the speaker Bloop.

## Sending it (Justin's call)

- **Who:** parents who agreed to hear from us. This is product research, so it
  respects unsubscribes, unlike the privacy notice.
- **How:** the app has no send to every parent yet (the same gap the privacy
  email found). Resend by hand from a list export, a one off script, or
  Mailchimp. Replies should land in a mailbox he reads, so the reply to address
  is his.
- **When:** after Christmas. A survey landing on 24 December gets fewer
  replies and colours the answers.

## Counting the replies

Tally the letters in a sheet: one row per reply, the two letters, the line on
why. Read it after 7 days.

- Question 1 is the honest test for step 1. A, B or C from enough parents is
  the green light to run the real pre order page (gate: 200 in 21 days).
- Question 2 tells us whether the speaker Bloop is worth prototyping, and F
  answers say price is the question.
- Count replies against emails sent, so a small yes from a big list is read as
  small.

## Voice review

```
VOICE REVIEW, 21 December 2026, Claude
Voice: Justin
Guard: PASS (npm run ai-tells)
Meter: mean 6.3 words, spread 91 percent, triads 0 percent (his 12.8, 79, 1.6).
  Low mean because the answer options count as sentences; the prose sentences
  run 8 to 21 words.
Changed: preview text no longer repeats the body's "one letter answer" line
Scenes: none
Ten checks: 1 PASS (ask before we spend). 2 PASS (table above). 3, 4 PASS.
  5 not applicable, not a post. 6 PASS, no invented feeling or scene.
  7 PASS. 8 PASS. 9 sceptical parent: "why toys and not the app?" Answered by
  asking before spending anything. 10 PASS, it says plainly what we will not
  make and why.
Read aloud: PASS
Verdict: PASS
```
