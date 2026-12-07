# Planet Friends AI: research and strategy plan

7 December 2026. Justin's brief, sections 1 to 6 (the brief was cut off at
"D. Fully outsourced"; Justin said work from sections 1 to 6 as written).

Research and planning only. No production app is modified. No email is sent,
no order placed, no supplier contacted.

## What the brief asks

A commercially viable plan for premium, screen free, AI enabled cuddly toys
built on the Planet Friends: reuse the ecosystem, challenge the assumptions,
research competitors (including the failures), at least 15 plush suppliers
with a cost ladder from 50 to 10,000 units, enquiry emails drafted, and a deep
look at off the shelf AI voice hardware we can point at our own backend, with
four implementation routes compared.

## Facts from the repo that shape the answer before any research

1. **There is no Boop.** The cast is Pebble (4 to 7, explore), Bloop (8 to 10,
   routines, gaming, privacy), Orbit, Nova, Cosmo (`digi-squad/README.md`).
   The learning and discovery role in the brief fits Pebble for the youngest
   age band. Bloop already owns routines, which matches the brief.
2. **The child never chats with a model** is a load bearing rule, enforced by a
   CI guard (`scripts/check-child-has-no-model.mjs`, THE-STORY section 7). A
   second model route on the child's side "is a new decision". A conversational
   plush is exactly that decision, so the plan must put it to Justin plainly
   and offer a route that does not need it.
3. **Plush research already exists** (`plans/2026-09-14-keepsakes-suppliers-research.md`):
   Maua Gang, Best Years, Brazier, Magic Kingdom, Keel, a China OEM, Makeship,
   EN71 costs, UKCA marking. A Pebble plush is seeded inactive in the shop at
   £28 (`supabase/migrations/102_shop.sql`). Build on it, do not redo it.
4. **The art is plush friendly.** Round bean bodies, stubby limbs, a leaf
   sprout, no hard parts. Glossy 3D renders, so a soft fabric translation is
   needed.

## Work

1. Ecosystem inventory: what in the repo can be reused (stars and jobs, the
   child link, DiGi rails and verifier, scripts table, voices, lessons, the
   Social Billboard playlists, Stripe, Resend, Supabase).
2. Four research tracks in parallel, each writing a dated, sourced file to
   `research/planet-friends-ai/`:
   - AI companion toys, the failures, safeguarding incidents, regulation and
     whether parents want this at all.
   - Adjacent markets: Yoto, Tonies, Jellycat, Squishmallows, smart reward
     charts, voice learning devices, crowdfunding, Chinese AI toy makers.
   - Plush manufacturers, at least 15, with the cost ladder and enquiry emails.
   - AI voice hardware: white label modules, ESP32 kits, Xiaozhi and other open
     firmware, data routing, certification, and routes A to D compared.
3. Synthesis: one strategy document with a recommendation, the decisions only
   Justin can make, the costs, and the risks. Published as a private artifact
   and kept in `research/planet-friends-ai/`.
4. Verification pass over every figure and link in the synthesis.

## Rules for every finding

Dated source and direct link for every fact. Never invent a figure. Mark each
cost as PUBLISHED, QUOTED (supplier quotation found in public) or ESTIMATE
(our arithmetic, shown). Mark sales as REPORTED or ESTIMATED. Unverified is
written as unverified.
