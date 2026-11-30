# DiGi F: Ask before you tap (child app), plan

Approved by Justin 30 November 2026. Lane: the child's app only. D and E are in
another session; the parent DiGi chat is read only for this work.

## What
- app/k/[token]/check: the child's stage Planet Friend offers "Ask before you tap".
- Six fixed situations: scam, photo, stranger, mean, upset, download.
- Each answer is a reviewed, fixed row per stage (migration 412, table
  `ask_before_tap_answers`), never open AI chat. No free text box.
- Photo, stranger and threat answers always say "You are not in trouble", stop
  replying, do not send anything, keep it, tell a grown up now, Childline, and
  Report Remove from Explorer up (12 plus).
- Big "Tell my grown up" button: POST /api/kid/ask-before-tap stores only the
  situation key and the time (`ask_before_tap_alerts`), pushes the parent, and
  the parent's notification feed shows it with a link into the matching DiGi
  playbook (B or A) on the parent side.
- Entry: a tile on the child's home (KidQuestScreen) and the Tell page.

## Data (Children's Code)
Key and time only, no free text, no profiling, parent only, 90 day expiry.

## Tests
Alert route shape, the age band answers (every stage has all six), the photo rule.
