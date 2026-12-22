# The weekly note: emails for people who are interested but have not joined

Justin, 22 December 2026: "build loops for emails to signups or anyone showing
interest so we get them research info, encouragement to join free trials."

**What is true today.** After the day 1 nudge an interested parent hears
nothing useful. And of 60 saved leads only 2 ever said yes to emails, both
already members, so a series alone would reach nobody. Both halves are needed.

1. **More places to say yes.** A small "one note a week" box on the home page,
   the guides and the scripts page. Its button names what follows, so asking is
   the consent. The optional box on every free download names the same notes.
2. **Five notes, one a week, then stop.** Four checked findings, picked and
   ordered by the child's stage and the parent's worry, then a last note that
   says it is the last. Each: the finding with its source, one thing to try,
   the words, one button to the free stage check and four free days.
3. The first note goes at once to someone who asks for it, and replaces the
   generic day 1 nudge for everyone else who said yes.

Rules kept: only `marketing_consent = true`, never an account holder, never
after a stop, one a week through the shared floor, no migration. Parents who
only asked for a taster series are left alone after it.

**Measured by** accounts whose first visit carries `utm_campaign=note-*`, and
leads with consent. Look again on 31 January: under ten yeses, the box is in
the wrong places; yeses but no accounts, the notes need rewriting.

Not in this: member emails (they have their own), ResultScreen (PR 2130).

## Checked before it went out

- **Figures**: each opened at its source by a separate check on 22 December.
  Ofcom's site refuses automated reads, so its figures were matched against the
  indexed text of its own PDFs and not read at source. Four were corrected
  before use, and the same four fixed in `lib/digi/horizons.ts`.
- **A 45 day run** against a pretend database and mail server: two interested
  parents got five different notes each, six days apart, then nothing. A member
  under another form of their address, a stop, a blank consent and a yes from
  May got none.

```
VOICE REVIEW, 22 December 2026, Claude
Voice: Justin
Guard: PASS (npm run ai-tells)
Meter: mean 13.1 words, spread 53 percent (his 12.8, 79). Even, because eight
short emails were measured as one piece.
Scenes: none
Read aloud: PASS
Verdict: PASS, for Justin to read before it goes live
```
