# 7 December 2026: the small things from Muse's list

Justin's answers to the four questions in
`plans/2026-12-05-muse-build-list-weighed.md`:

1. Locking a child's apps at zero: no. Not something we do.
2. The building pause is lifted. "Don't pause, let's keep going."
3. Meta's review of the connector is still open, so the connector is not
   touched. The Play closed test has not gone up.
4. A named child's data through Muse: never, agreed.

## What gets built, all small

1. **Five minutes left.** The timer told a child when time was up and never
   before. A child told at zero has no chance to finish what they are doing,
   which is where "five more minutes" comes from. The device time cron now
   tells the child once, when five minutes or less remain. Blocks of five
   minutes or less get no warning, they would be warned as they start.
   Migration 431, one column, `device_sessions.five_min_warned_at`. Highest on
   main is 429 and PR 1915 holds 430.
2. **Why pay when a chatbot is free**, back on the home page (board task
   `home-faq-why-not-a-chatbot`): one FAQ answer built from CHATBOT_CANNOT,
   which also feeds the FAQPage data, and one sentence in the DiGi band.

## Not done here

Muse's three example questions as a read of `/api/muse/ask`. That needs a
model key, and this session has none. It can run wherever the DiGi evals run.
