# The search playbook skill, plan (28 December 2026)

Justin: "lets build a skill loop that knows every seo tactic and updates if we
think good idea but not break any seo rules and following known working
practice."

What exists already and stays: the Monday search session
(`plans/seo/README.md`), `seo-gum`, the AI search scout, the question miner,
the review board's search lens. None of them holds the rules in one place, and
none checks whether the rules have moved.

What this adds, in `.claude/skills/seo-playbook/`:

1. `tactics.md`: every tactic, marked USE, CARE or NEVER, with the official
   source and where we do it.
2. `sources.md`: the official pages watched, with the date last read.
3. `changelog.md`: each proposed change and Justin's answer.
4. `SKILL.md`: the check before any fix is ranked, the evidence ladder, and
   the monthly update loop that proposes and waits for his yes.

No new schedule. The loop runs inside the existing Monday session on the
first Monday of the month, so it adds one read a month. No site code changes.
No migration. The six notes from the first read are proposals in the
changelog, not built.
