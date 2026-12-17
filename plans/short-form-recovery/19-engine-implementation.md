# SHORT FORM RECOVERY, Engine Implementation

17 December 2026. What changed in the existing engine, and what is still to
build. No separate system: every change sits inside a file the engine already
reads. Nothing posted, scheduled, moved or paid for.

## Changed in this pull request (PR 2054)

| File | Change |
|---|---|
| `config/content-engine.json` | New `shortForm` block: the experiment dates and decision rule, no unplanned fills during the test, one a day per network, primary metric per platform, the opening and ending rules, the capped paper lane, the stopped formats, the category test order, Pinterest, the register paths, the competitor watch list. Five short form fields added to `autonomousLoop.driveDocumentMustCarry` |
| `content/analytics/friday-review.md` | New section 1d, Short form: the 7 day reads on every network, saved raw, one register row per post, verdicts only by the decision rule. Replaces the Monday Shorts review that never existed |
| `content/analytics/chatgpt-engine-rules.md` | New section 6 for ChatGPT: book by arm and date, never move a booking, no fills, native Facebook upload, Shorts as copies only, Trial Reels and AI labels, the arm and code in every log line, Pinterest holds |
| `.claude/skills/content-engine/autonomous-loop.md` | Short form Drive documents carry the arm, shape tag, first frame text, `/v/<code>` and AI voice flag. The daily loop makes only pieces that fill an arm during the test |
| `.claude/skills/silent-ugc/SKILL.md` | Recovery rules: frame one is not empty, silent only when very short, no faceless first person hook, the overlay ending, read the hook register, tag the shape |
| `.claude/skills/reel-engine/SKILL.md` | Fact card and three prompts for Justin's answers (E4), the opening rule, the overlay ending, results written to the repo register as well as the local log |
| `content/short-form/creative-register.json` | The Creative Intelligence Register, engine readable, one entry per analysed post with the brief's fields |
| `content/short-form/hook-register.json` | The Hook and Retention Register: opening types with evidence, the rules, length bands, the scene plan fields, seeds, banned openings |
| `content/analytics/short-form-register.json` | The per post register the Friday review fills |
| `content/analytics/short-form-learning-log.md` | Where the weekly verdicts go |

## The ten step loop, and where each step now lives

| Step | Where | Automatic | Human |
|---|---|---|---|
| 1 Discover | Monday radar, Top 20 parent problems, AI gaps (VIDEOS TO MAKE), the search lens's 48 questions | yes | which questions fit the brand |
| 2 Competitors | `shortForm.watchList`; rows land in the creative register | by hand per session for now; a weekly TikTok openings sweep is the next build | adding a creator; never copying |
| 3 Select | the experiment calendar during the test; afterwards the register's winners | yes | yes to topics |
| 4 Produce | silent-ugc, reel-engine, product-shorts, motion engine, all reading the hook register | yes, free renders | every recording; any paid generation |
| 5 Check | citation verifier, founder voice review, drive post review, ai-tells, gates | yes | the read aloud on his voice; unresolved facts |
| 6 Packs | Drive documents with the six parts plus the five short form fields | yes | a bio code once per network |
| 7 Hand off | Drive, CLAUDE REPLY, ChatGPT's 14:30 run, section 6 of its rules | yes | Trial Reels from his phone if Metricool cannot |
| 8 Retrieve | Friday review section 1d | yes, once the routine has its connectors | the weekly app screenshots |
| 9 Register | `content/analytics/short-form-register.json` | yes | merging the Friday PR |
| 10 Improve | the learning log, then the hook register and the skills | yes, by the decision rule | volume, defaults, any spend |

## Still to build (next, in order)

1. **Video link codes.** One `/v/<code>` per test piece, made with the existing
   video links admin route, plus the TikTok bio code (`/v/tt-bio`) and a weekly
   Instagram bio code. Claude, before 5 January.
2. **Internal traffic flag** in PostHog and the UK stage check filter. Claude,
   before 5 January.
3. **Rewrite or label the cloned voice films**, and drop every "he" or "she"
   opening in Justin's cloned voice and every faceless first person hook in the
   unposted backlog. Claude, during the shakedown.
4. **A small importer**, `scripts/analytics/short-form.mjs`, copying the
   LinkedIn importer's rules (refuse groups under five, refuse unequal ages), so
   the Friday read is a command, not a hand job. After the first Friday.
5. **The weekly TikTok openings sweep** of the watch list (yt-dlp, two frames, a
   local transcript of the first eight seconds) into the creative register,
   inside the existing Monday radar routine. After the test starts.

## What Justin does

- Adds Drive, Metricool and Supabase connectors to the Friday review routine.
- Puts the TikTok bio code in the TikTok profile once it exists.
- About five minutes a week of Instagram insights and TikTok Studio
  screenshots into the Drive analytics inbox.
- One filming sitting a week of about 20 minutes, if he chooses. If not, the
  Justin answer arms become walkthroughs.
- Says which tool is posting to Pinterest now, and whether the 53 old party
  boards are archived.

## What stays exactly as it was

LinkedIn's own recovery test and its rules. Every existing Metricool booking.
ChatGPT's daily 14:30 run and its four holds. The CLAUDE REVIEWED title as the
last gate. No spend, no paid generation, no boosting.
