# The autonomous content loop

**Justin, 14 December 2026: "Justin is no longer the messenger between Claude and
ChatGPT. Google Drive is the shared communication and control centre."** This is
permanent. It is how the engine runs every day, not a one off.

The objective: evidence turned into trusted content, profile visits, parent sign
ups, school enquiries and paying customers, improving every week without Justin
carrying anything between the two systems.

Settings: `config/content-engine.json` under `autonomousLoop` and
`scheduling.standingRoutine`. ChatGPT's side: `content/analytics/chatgpt-engine-rules.md`
section 5, also in Drive.

## Who does what

| | Claude | ChatGPT |
|---|---|---|
| Owns | research, writing, evidence verification, founder voice, graphics, animation, finished production | independent checks, Metricool upload, scheduling with automatic publishing on |
| Writes to Drive | finished pieces, corrected finals | METRICOOL LOG (daily), FRIDAY FEEDBACK (Fridays) |
| Reads from Drive | METRICOOL LOG, FRIDAY FEEDBACK | documents titled CLAUDE REVIEWED and NOT POSTED YET |
| Metricool | read only analytics, never anything else | everything else |

Claude still never posts, schedules or sends to any platform, and never touches
Metricool beyond reading analytics.

## What a finished piece in Drive must carry

One Drive document per piece per platform, so ChatGPT can book it without asking
anybody anything. The title carries both markers:

`<number or short name> NOT POSTED YET <short title>, CLAUDE REVIEWED <date>`

The body carries, under plain headings:

1. **Platform and account** (Justin's LinkedIn, the family Instagram, and so on).
2. **Exact copy**, final, as it will be pasted.
3. **First comment**, or the words "No first comment".
4. **Original sources**, each a link to the primary page, with the exact wording
   of every figure and quote so ChatGPT can check them independently.
5. **Finished media**, each a Drive link to the real file (slides, PDF, Reel,
   film), or the words "Text only".
6. **Scheduling restrictions**: earliest date, order in a series, pieces it must
   not share a week with, anything time sensitive.

A piece only earns the title after the checks it always needed: every figure at
its primary source (the citation verifier for anything new), the Drive post
review (`drive-post-review.md`), the founder voice review, `npm run ai-tells`,
the carousel or motion gate for any visual, and a proof path in the product for
every claim about what Guided Childhood does. Because Justin no longer reads
each piece first, the title is the last gate. Never put it on a piece to keep
the calendar full.

When a piece is corrected after ChatGPT held it, save the corrected version as a
new document with the same markers and retitle the old one `OLD do not use`.

## Every day, before any new content

1. **Read METRICOOL LOG in Drive, newest day first.** If it is missing or has no
   entry for yesterday, say so in the run report and carry on.
2. **Resolve every hold.** A wrong number, a misquote, a product claim or a
   missing media file is fixed at the source, checked again, and saved as a
   corrected final for the next 14:30 check. If the log is right and the piece
   cannot be fixed, withdraw it and say why in the reply note.
3. **Review anything ChatGPT listed without the CLAUDE REVIEWED title.** Run the
   Drive post review on it and either give it the title or mark it HOLD with the
   reason.
4. **Write a short reply in Drive** titled `CLAUDE REPLY <date>` in the same
   folder as the log: what was fixed, what was withdrawn, what is new. ChatGPT
   reads it at 14:30. Nothing goes through Justin.
5. **Count the reserve.** At least 14 days of finished pieces ahead of
   publication on each platform wherever possible (Instagram, TikTok and
   Facebook daily, LinkedIn every other day). If it is short, produce pieces to
   close the gap, oldest unpublished backlog first, then new work from the radar.
   Quality before count: a thin day is better than a weak piece.
6. **The backlog gets the same process.** Every unpublished piece already in
   Drive or the repo is reviewed, corrected and retitled, or marked HOLD or OLD,
   until nothing unpublished sits in Drive without a verdict.

## Every Friday

Read ChatGPT's FRIDAY FEEDBACK and run `content/analytics/friday-review.md`.
Apply the results to the following week's pieces, and keep the running record in
`content/analytics/linkedin-learning-log.md` of what worked: hooks, subjects,
formats, animations, calls to action, and actual conversions (profile visits,
stage checks begun, parent sign ups, school enquiries, paying customers, from
PostHog and Supabase, read only). A format that wins becomes the default; one
that fails twice is dropped, with the reason.

## When Justin is involved, and only then

- A strategic decision (a new series, a position, a change of audience or price).
- A factual issue that cannot be resolved from primary sources.
- Paid expenditure of any kind, including paid generation.
- A genuine publishing failure ChatGPT could not recover.
- A newsletter, which he publishes by hand.

Also still his alone: his own true stories (never invented, flagged before a
child's story is used), words written for other people's spaces, and merging
pull requests. Everything else is settled between the two systems in Drive.
