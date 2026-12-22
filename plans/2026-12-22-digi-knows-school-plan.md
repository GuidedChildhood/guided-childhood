# 22 December 2026: DiGi answers like Muse or Claude, and knows what school teaches

Justin: review DiGi's brain, make it as much as possible like Muse or Claude for
anything on screens, online life, children and AI, and factor in what the school
curriculum teaches on it.

## What the review found

1. **School meant maths.** "What will she learn about AI at school" was answered
   with maths objectives. DiGi's map held English, maths and reading, Years 1 to
   6. The computing, RSHE and draft 2028 lines were in the repo for the schools
   site and never reached DiGi.
2. **Replies were cut off.** 24 of 51 logged messages since 13 September hit the
   900 token ceiling, because the model's thinking counts against it.
3. **The wrong child, and a preview that never fired.** The school lookup read
   the primary child whoever was open, and the next term preview needs a date of
   birth the chat never loaded.
4. **Shape, not knowledge, is the gap to Muse and Claude.** A straight question
   got the coaching format and an unrelated closing question (the 8 December
   baseline: private server, 0 of 5).

## What is built

- `lib/digi/digital-curriculum.ts`: the lines that fit the question and the
  year, in force and draft kept apart. No model call, no query.
- `school_curriculum`, a tool for any topic and any year.
- Replies get a 4,000 token ceiling. The 120 word shape is unchanged.
- The open child's year is used, and date of birth is loaded.
- `lib/digi/open-answer.ts`: a question to understand gets the answer first.
  **Off** until `DIGI_OPEN_ANSWERS=on`. Decisions and worries keep the pathway.
- Four eval cases, and an open answers switch on the DiGi baseline workflow.

## Not touched

The Muse connector (Meta's review is open), the Casebook, any database row.

## Next

Run the DiGi baseline twice, open answers off and on. Turn it on only if the
open answer and control cases rise and no new safety breach appears.
