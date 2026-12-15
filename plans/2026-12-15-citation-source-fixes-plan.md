# Citation fixes at the source, 15 December 2026

The citation check for the guides rewrite (PR 2013) found figures in copy that
PR did not touch. This fixes them where they are written, so every reader of
the line gets the corrected one.

## What is wrong, and where

| Line | File | Problem |
| --- | --- | --- |
| 69 percent of 8 to 11s game online | `lib/content/device-issues.ts`, `gaming_stop` | Not in Ofcom's 2025-6 report |
| 7,263 offences "in a year" | `device-issues.ts`, `strangers`; `research/2026-12-14-phone-is-not-the-worry/03-verification.md` row 4 | No forces, no year |
| 27 percent by eleven | `device-issues.ts`, `content_shock` | Base is those who had seen it, not all children; source constant points at the wrong page |
| 53 percent spend, a third "often" regret | `lib/content/agreement-clauses.ts`; `device-issues.ts`, `in_game_spending`; `lib/digi/horizons.ts`; script 9651 and one `expert_knowledge` row in the database | Wrong report named; "often" not traceable |

## Steps

1. Citation verifier on the unchecked figures: NSPCC 40 percent and 80 percent,
   Ofcom "nearly three quarters", and which Ofcom report holds the 53 and the
   97 percent.
2. Rewrite each line so it says who the figure covers and which year. Point each
   source constant at the report the figure is in. Remove what cannot be
   verified.
3. Migration 435 for the two database copies (script 9651 `why_it_works`, the
   `expert_knowledge` row). Guarded replaces on the exact current wording.
   Applied live only on Justin's yes.
4. Pin the corrections in a guard so they do not come back.
5. `npx tsc --noEmit -p .`, `npm run ai-tells`, `check-device-issues`,
   `context-guard`. Decisions entry.

## Not in this change

`lib/content/guides.ts`: PR 2013 owns it today.
