# DiGi D and E: set it up with me, and the family online safety plan (30 November 2026)

Justin, 30 November 2026: "build the next ideas D and E". Follows G, A, B and C
(PRs 1746, 1748, 1750, 1753). Two branches, two draft PRs, Justin merges.

| Feature | Branch | Migration |
| --- | --- | --- |
| D, Set it up with me | claude/digi-d-set-it-up-with-me | 418 |
| E, The family online safety plan | claude/digi-e-safety-plan | 412 if needed |

## D, Set it up with me

- Builds on what exists: device_guides (the catalogue, migrations 014, 077, 094,
  118), family_devices (106, 217), device_setup_progress (169, 217, 306) and the
  app safety guide (lib/app-safety/apps.ts) where it covers the same ground
  (Roblox, TikTok, Snapchat, YouTube, YouTube Kids).
- New: a verified step catalogue in code (lib/setup-with-me/), one entry per
  platform, every step carrying the exact menu path, the maker's help page and
  the date it was checked. A step nobody could verify is left out. A guard test
  fails the build on a step with no source.
- Steps are matched to the child's age band, and a step can carry the agreement
  topic it serves, so the walk says "your agreement says phones charge
  downstairs" beside the Downtime step. A stepped pathway, never lock everything.
- One step per screen, tick when done, saved per device (new table, migration
  411, because a device_setup_progress row already means "done" to the passport).
  Finishing writes the existing done row, so the passport counts it.
- DiGi checks back: a follow up three weeks after a walk is finished, an offer
  when a device is added, and a recheck offer after a big software update from a
  short sourced list.

## E, The family online safety plan

- One living page per child, pulled from rows that exist: family_devices and
  device_setup_progress (devices and settings), D's walks, the agreement, scripts
  used, safety lessons finished, Passport stamps. A table only for what has no
  home. One next step, an empty state with one first step, and a print page.
- Never a score, never a red wall. Progress on the way to sixteen.
