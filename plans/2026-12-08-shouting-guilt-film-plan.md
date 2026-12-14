# The shouting and guilt film, two versions (8 December 2026)

Justin asked for two films for social, in the white Muse style, about a true
moment: tired, on a work deadline, he shouted at his son and felt guilty for
days.

- Version A (`cuts/guilt-a.json`): his own story in the first person.
  A family moment, AMBER in founder-context, so it waits on his yes.
- Version B (`cuts/guilt-b.json`): the same answer, spoken to any parent.
- DiGi's words come from the app's own knowledge entry "Parental guilt about
  shouting" (`supabase/seeds/009_daily_moments_seed.sql`), word for word.
  The line about lasting harm is left out: no outcome promised for a child.
- Not a logged chat: no model key in the session, so the films say
  "from DiGi's knowledge base".
- Open: research check (Reddit, Dr Becky, repair research), safe zone read,
  voice review, the `/v/guilt` link, Justin's real chat recording if he has it.

## Research check, 8 December

- Common: Straus and Field 2003 (US, 991 parents): 90% used shouting type
  discipline by age 2, 98% by age 5. No UK figure for shouting plus guilt was
  found. The "98% yell, 74% feel guilty" figure has no traceable source.
- Parents' words: Mumsnet threads say the same thing ("I feel so guilty for
  this morning"). Reddit could not be read from the session.
- Becky Kennedy: repair means going back to the moment and taking
  responsibility; settle yourself first, name it, own it, never blame the
  child. Clinical opinion, not trial evidence. Her name stays off screen.
- Research on repair is correlational (Tronick infants; Robichaud 2025 teens).
  So no percentage, no "research shows repair improves", no outcome claim.
- The films' lines stand: "All parents lose their temper", "what matters is
  the repair that follows", "Built on research on repair".

## Round 2, 8 December 2026 (Justin's answers)

1. Version A: yes. It now uses his real DiGi chat (bedtime, his son hit his
   sister with a toy, he shouted). His son's name is left off screen and the
   slate says so. Dr Becky Kennedy's name stays off screen, and the line about
   an apology teaching more than never losing it is not shown, because that is
   clinical opinion rather than a finding.
2. Music: a new instrumental with a stronger beat (`assets/music-beat.mp3`,
   88 BPM, hip hop drums, picked guitar, no vocals), on all three films. The
   first track stays in the repo.
3. A guide page: `/guides/i-shouted-at-my-child` in the guides template, built
   on script 3012 "After you lost your temper" (migration 158) and the DiGi
   knowledge entry "Parental guilt about shouting" (seed 009). Shouting is not
   a device issue, so the guide carries its own issue row rather than adding a
   forty first row to DEVICE_ISSUES, which DiGi and the Home loop read.
   The script stays named and locked, as every guide does.
4. Research for the page: Mumsnet and Reddit themes, Kennedy, Knibbs, Siegel,
   Tronick, Perry, and what must not be claimed. Findings go under this line.
