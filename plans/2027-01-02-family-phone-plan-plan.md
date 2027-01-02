# The personalised family phone plan (2 January 2027)

Justin, 2 January 2027: "Yes build and use the GitHub suggested [tool], make the
relevant Reel, make sure the Instagram engine does the Trial Reels advised."

## Why

Free printables: 4 claims and 1 new email in total (free_download_counts). The
stage check is our best email catcher. So the freebie becomes a plan made for
this child, offered at the moment the stage check gives its result.

## Phase 1, the build (this PR, platform lane)

- `lib/phone-plan/content.ts`: the plan for a stage, built only from what the
  product already says (`lib/content/stages.ts`, `lib/content/stage-outcomes.ts`).
  Referenced, never copied, so a script rewrite reaches the PDF the same day.
  - What to agree now: the stage's script (say this, not this) and its action.
  - Where phones sleep: the bedroom rule, in the product's own words.
  - Your phone: the stage's `yourPhone` line.
  - What comes next: the next stage's name, ages, focus and first script title;
    the lessons this stage teaches (STAGE_OUTCOMES, word for word).
- `lib/phone-plan/document.tsx`: @react-pdf/renderer (MIT), Nunito and IBM
  Plex Mono embedded from `assets/fonts/`, cream, ink and butter tokens. No
  headless browser.
- `POST /api/phone-plan`: the PDF. With an email it also saves the lead, sends
  the plan as an attachment (transactional, once per address per stage), records
  consent (unticked box; true with time and source, false only where nothing
  was recorded) and counts the claim in free_download_events (slug
  family-phone-plan). Without an email it just returns the PDF and counts it.
- The stage check result: "Email me my family phone plan" and "Download it now".
- `/free/phone-plan`: the same offer for the Saturday post and the DM auto reply.
- Migration 446: `starter_leads.marketing_consent_source`, how the yes was given.

The child's name goes in the PDF only, never in a URL or an email body, and is
cleaned to letters, spaces, apostrophes, 24 characters.

## Phase 2 and 3 (separate PR, marketing lane)

The Reel draft in Drive, and the Trial Reels rule in the Instagram engine.
