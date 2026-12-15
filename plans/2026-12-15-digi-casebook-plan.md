# DiGi Casebook: approved model answers (15 December 2026)

Justin, 15 December 2026: "go for recommended to build the best possible tool
to help parents and children". That is week 3 of plans/2026-12-digi-final-plan.md,
the Casebook, which Try DiGi, the search pages and the weekly email (weeks 4 and
5) all draw from.

Branch `claude/digi-casebook`, migration 434.

## What it is

A short table of model answers that Justin has read and approved. When a parent
asks something close to an approved case, DiGi sees the one or two nearest
answers as worked examples, under every house rule, never over one. Off by
default (`DIGI_CASEBOOK`), so nothing reaches a parent until the evals say so.

## The build, in order

1. **Table (Day 11).** `digi_casebook`: slug, situation (a made up parent
   message), age band, ideal reply, why, sources (expert_knowledge and script
   references), evidence level (research, official guidance, family reported,
   professional judgement), status (draft, approved, declined, retired),
   decided at, embedding. Service role only, so no parent session can read or
   write it. Migration 434.
2. **Drafts (Day 12).** The scenarios in `digi/06-scenarios.md` rewritten as
   draft rows in `lib/digi/casebook-drafts.ts`, in DiGi's shape (the decision
   first, one next step, the words to say), with no dashes, no allow or deny
   phrasing and no number from memory. Evidence level is honest: the library's
   "research basis" lines carry no citations, so they are professional
   judgement unless a sourced finding backs them. Written fresh, never from a
   family's chat. A test holds every rule. The migration inserts them as
   drafts.
3. **Approval (Day 13).** One signed link (the `learned-rules.ts` pattern) opens
   the queue. GET only shows; the buttons POST. Approve, decline, or retire.
   Only approved rows are ever read.
4. **Retrieval (Day 14).** `lib/digi/casebook.ts`: the approved rows, cached five
   minutes; rank by meaning when `EMBEDDING_API_KEY` is set and the row has an
   embedding, else by shared words plus the age band. One or two cases, only
   above a floor, as a block after the learned rules. Off unless
   `DIGI_CASEBOOK=on`.
5. **Evals on and off (Day 15).** `DIGI_CASEBOOK` is read by the eval runner
   too, so the same suite runs both ways. Ship or keep it off by the numbers.

## Rules it keeps

- A case never overrides the crisis rule, the safeguarding route, the image
  gate or the non negotiables; the block says so and sits beneath them.
- Never allow or deny. Never a number from memory. No dashes.
- Family outcomes feed in as counts only, never text.
