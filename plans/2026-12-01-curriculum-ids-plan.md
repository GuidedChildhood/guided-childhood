# Tag every lesson with the official curriculum identifiers (1 December 2026)

Justin: "3 yes" (queue the tagging for when the data lands). It has landed
as a draft: https://github.com/oaknational/national-curriculum-dataset,
release 0.1.0, Open Government Licence v3.0, 17 subjects including RSHE,
computing and citizenship. Each item has an identifier on
nationalcurriculum.uk, which the README says "may change before final
publication", and each release ships a change log (added, changed, withdrawn).

## What we build

1. **Pull the draft** into research/nc-dataset/ (RSHE, computing,
   citizenship, English) with a script like scripts/oak/pull.mjs. Research
   only, nothing published.
2. **Tag our modules**: a `nc_ids` list per module in a new
   shared/schools-nc-ids.ts, starting with the misinformation, AI and online
   safety descriptors. A tag is only added where the lesson's slides carry the
   phrase that teaches it, held by a guard in the same way as
   scripts/check-new-curriculum-map.mjs.
3. **Read the change log** on each release: a script lists every tag whose
   identifier was changed or withdrawn, so the map never quietly goes stale.
4. **Show it** on /hub/new-curriculum-mapping once the identifiers are final:
   "This lesson teaches requirement X". Until then the page keeps quoting the
   announcement and says draft.

## Why it waits for nothing

The draft is enough to build and guard against. The identifiers may change,
which is what step 3 exists to catch.

## Size

Medium. No migration (mapping lives in code, like the computing map).
