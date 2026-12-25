---
name: building-lessons
description: Write, rewrite or review a Guided Childhood school lesson or language lesson against our lesson standard and the current curriculum. Use when Justin says build a lesson, add a module, check this lesson, is this covered, map it to RSHE or Oak, or do the French or Spanish lessons. Counts what the lesson really teaches before it claims anything. For the film of a lesson, use lesson-video.
---

# Building lessons

A teacher should be able to open the lesson and teach it well without preparing. A claim on the map
counts only when the slides teach it.

## Read first

1. `content/lesson-standard/lesson-anatomy.md` for the parts of a lesson and the known gaps. Its
   counts are dated, so take today's numbers from the database or the guards.
2. `content/lesson-standard/ks3-14-worked-example.md`, the example to match.
3. `plans/2026-09-08-the-perfect-lesson-standard.md` and `plans/2026-09-09-the-lesson-council.md`.
4. `shared/schools-curriculum.ts` for the modules and `digi-squad/README.md` for the friend who fronts it.
5. For statutory wording, use reading-official-guidance. Never quote it from memory.

For French or Spanish, also read `content/languages/<fr or es>/SPINE.md` and
`plans/2026-10-09-languages-plan.md`. Languages stay behind their own code until Justin opens them.

## Build or rewrite

```
- [ ] Module or gap agreed, and no open PR has it
- [ ] One outcome a teacher could see a child do
- [ ] Oak searched for what it already teaches, and prior knowledge
- [ ] Six phases in order: connect, starter, teach, practise, prove, close
- [ ] Every slide has type, phase, minutes and script
- [ ] Teacher notes include subject knowledge, hard questions and parent questions
- [ ] DSL note, SEND and a paper version
- [ ] Every number traced to its primary source
- [ ] Guards pass, and the lesson clicked through on the projector view
```

Lessons are database rows, not files in the app. Claim a migration number first (CLAUDE.md, multi session sync).

## Review

Run the counted checks, then read the lesson as a tired teacher and as a child in that year.
Report two kinds of finding and never blur them:

- **Counted:** a script or a count shows it. It can block.
- **Judged:** an opinion. Give the reason. Never run it again hoping for a better score.

Return must, should and could. Apply the musts and leave the shoulds in the file. The deep review runs once a
term, so don't start a full one unless a lesson was rewritten, a module added or the guidance moved.

## Guards

`npm run rshe-guard`, `npm run rshe-evidence`, `npm run lesson-records-guard`, `npm run languages-guard` for
languages, and any `scripts/check-lesson-*.mjs` for the part you changed.

## Never

- Tick a requirement because the title sounds right.
- Let a Planet Friend front a safeguarding topic that belongs to DiGi (sextortion, consent and images, radicalisation, body image).
- Use Oak branding or imply Oak made it. Credit the source under its licence.
- Claim an outcome for a child, or merge without Justin.
