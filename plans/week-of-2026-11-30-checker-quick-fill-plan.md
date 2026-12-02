# Requirement checker: quick fill (2 December 2026)

Justin, 2 December, after using the live checker: "way too long to ask for
status on each", "how does asking the status help? does it store or add to the
print out?", "needs to be clearer and easy to fill out, then marketed", and
"more design techniques we do on the website, so Apple level finish".

## What was wrong (read from the code on main)

- A primary sees 38 lines and every one carries three buttons. 38 answers.
- The answers live in the browser only (`localStorage`), which is right, but
  they never reach the page that matters: the print shows three empty boxes on
  every line, and the emailed PDF is blank too. Answering gives a count and
  nothing else.
- Ten of the 38 are not things a school can have "in place": what inspectors
  look at, and changes that are not in force yet. Asking for a status on a
  consultation reads as careless.
- Every line is a full card with the whole statutory sentence, so the page is
  long before a single answer.

## The change (schools app only, no database change, no migration)

1. **Ask only where there is something to have in place.** A line asks for a
   status when it applies to the school, is in force today, and is law or
   guidance. "What inspectors look at" lines and lines not yet in force become
   "good to know" rows with no question. One rule in `shared/schools-checker.ts`
   (`asksStatus`), tested. A primary goes from 38 questions to 28.
2. **One tap for a whole section.** Each section opens with "Mark all in
   place". It fills only the lines not answered yet, so the head then changes
   the few that differ. Six taps covers the page. "Next section" at the foot of
   each closes it and opens the next, so the way to the bottom is always one
   button.
3. **Sections fold.** Each section is a card with its own progress bar and
   count. The first is open; the rest show a title, a count and a bar.
4. **Short rows.** The first clause of the line as the headline, the full
   wording with what to have ready and the source inside the fold. Nothing is
   cut: print opens every fold and shows every word.
5. **The answers now do something.** A "Where you stand" card: in place,
   working on it, not yet, with one bar and a "Still to do" list. The print
   carries it at the top as the governors' summary, and each printed line shows
   the answer given (empty boxes only where nothing was answered).
6. **Say plainly what happens to the answers.** Saved in this browser only,
   never sent to us; they print on the checklist; the emailed copy is blank for
   that reason, so "Print, then Save as PDF" keeps a filled copy.
7. **Finish.** A sticky progress strip while scrolling, a segmented control
   with 44px targets, bars that move with transform only, reduced motion
   honoured, tokens only.

## References (Mobbin, 2 December)

Base44 milestones (a card per group with its own bar), Navan and Wix setup
checklists (one open at a time, count beside the bar), incident.io (compact
rows in groups), Searchable (done rows fade back). Translated into our tokens.

## Not in this change

- The emailed PDF (parent app, `lib/checker/pdf.ts`) keeps empty boxes on every
  line. Follow up: drop the boxes from the good to know rows there too.
- No change to the Ofsted panel, the register, or what is indexed.

## Done means

Phone (375) and desktop (1280) checked, print preview checked, `checker-test`,
`checker-guard`, `ai-tells`, `design-tells` and the wiring guards pass.
