# DiGi G: Tell me what is happening (the safer smarter ask)

Approved by Justin, 30 November 2026: "go with the safer version for the child app".
Migration claimed: 414 (411 and 412 on main, PR 1772 moving to 413).

Sits on top of feature F (PR 1770, lib/kid/ask-before-tap.ts, /k/[token]/check).

1. Optional "Tell me what is happening" box on the Ask before you tap screen.
2. Classify only: DIGI_MODEL (default claude-fable-5-1) returns one of F's six keys or none. No free text to the child. Child sees F's reviewed answer for their stage. none or error: six tiles as today.
3. Nothing typed stored, logged or sent anywhere but the classify call. Say so on "What my grown up can see".
4. Per child parent toggle (migration 414) AND config flag. Both must be on.
5. No upload of any kind.
6. Show my grown up: same alert as F's Tell button, key and time only.
7. Tests: seven allowed values, text never reaches db or logs, gates, photo rule.
Brief: content/marketing-briefs/digi-safety/f2-smarter-ask.md with screenshots.
