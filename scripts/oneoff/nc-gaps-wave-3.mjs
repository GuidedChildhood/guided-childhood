#!/usr/bin/env node
// ONE OFF (1 December 2026): wave 3 of the draft curriculum gaps.
//
// Justin: "do wave 3 here". The draft 2028 citizenship requirement for Key
// Stage 1, different forms of media and sources of news, gets one concept
// slide in ks1-03, which already teaches the detective question. It takes
// its two minutes from the paper practice, so the lesson keeps its length.
// Oak has no KS1 lesson on news (checked through the Oak connector).
// Writes content/modules and migration 425 from the same objects (it was 423 until the quest bonus, applied first, was found holding the same number), guarded
// on the exact live text. Same mechanics as scripts/oneoff/nc-gaps-wave-1.mjs.
//
//   node scripts/oneoff/nc-gaps-wave-3.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const MIG = 'supabase/migrations/425_nc_gaps_wave_3.sql'
const must = (cond, msg) => { if (!cond) throw new Error(msg) }
const q = v => "'" + v.replace(/'/g, "''") + "'"

// Each change: insert `slide` at `at` (the slide before it must have heading
// `after`), take two minutes from the slide headed or prompted `donor`, and
// rewrite the timing line.
const CHANGES = [
  {
    module: 'ks1-03-real-pretend-computer',
    afterIndex: 9, after: null, at: 10, anchorType: 'discussion', cycle: 1,
    slide: {
      type: 'concept', phase: 'teach', emoji: '📰', minutes: 2,
      heading: 'Where does news come from?',
      body: 'News tells us what is happening in the world. It can come from the TV, the radio, a newspaper, a website, or a grown up telling us. Some news is made by people whose job is to check it first. Some is just somebody typing. So when we hear news, we use our detective question too: who told us, and how do they know?',
      script: 'Ask first: where did you last hear some news? Take three answers and point at the matching picture as each one comes up: TV, radio, newspaper, a phone, a grown up. Then the key line: some news is checked by people whose job is checking, and some is just somebody typing. Finish with the two detective words for news, out loud together: who told us, and how do they know? Keep it light: this is about asking, not about being worried by the news.',
    },
    donor: { index: 13, heading: 'Detective practice', from: 10, to: 8 },
    timing: ['teach cycles 14,', 'teach cycles 16,', 'practise 11,', 'practise 9,'],
  },
]

let sql = `-- 425: wave 3 of the draft national curriculum gaps (1 December 2026).
--
-- Justin: "do wave 3 here". The draft 2028 national curriculum
-- (oaknational/national-curriculum-dataset, release 0.1.0) sets citizenship
-- at Key Stage 1: different forms of media and sources of news. ks1-03 gets
-- one concept slide, "Where does news come from?", and takes its two minutes
-- from the paper practice, so the lesson stays 50 minutes.
-- Plan: plans/2026-12-01-curriculum-gaps-plan.md. Tags: shared/schools-nc-tags.ts.
--
-- GUARDED: the lesson must hold the exact anchor, donor slide, cycles and
-- timing line this was written against, and not have the new slide yet.
-- Any miss aborts. The new bytes are the ones in content/modules, written by
-- scripts/oneoff/nc-gaps-wave-3.mjs.

begin;
`

for (const c of CHANGES) {
  const file = `content/modules/${c.module}.json`
  const m = JSON.parse(readFileSync(file, 'utf8'))
  const s = m.slides
  const anchor = s[c.at - 1]
  must(c.after ? anchor?.heading === c.after : anchor?.type === (c.anchorType || 'choice'), `${c.module}: slide ${c.at} is not the anchor`)
  const anchorJson = JSON.stringify(anchor)
  must(!s.some(x => x.heading === c.slide.heading), `${c.module}: already has "${c.slide.heading}"`)

  const d = c.donor
  const donorOld = s[d.index - 1]
  must(d.heading ? donorOld?.heading === d.heading : donorOld?.prompt?.startsWith(d.prompt), `${c.module}: donor slide ${d.index - 1} moved`)
  must(donorOld.minutes === d.from, `${c.module}: donor is not ${d.from} minutes`)
  const oldDonorJson = JSON.stringify(donorOld)
  const oldTiming = m.teacher_notes.timing
  for (let i = 0; i < c.timing.length; i += 2) must(oldTiming.includes(c.timing[i]), `${c.module}: timing line lacks "${c.timing[i]}"`)

  const donor = { ...donorOld, minutes: d.to }
  if (d.body) { must(donor.body.includes(d.body[0]), `${c.module}: donor body changed`); donor.body = donor.body.replace(d.body[0], d.body[1]) }
  if (d.script) { must(donor.script.includes(d.script[0]), `${c.module}: donor script changed`); donor.script = donor.script.replace(d.script[0], d.script[1]) }

  let timing = oldTiming
  for (let i = 0; i < c.timing.length; i += 2) timing = timing.replace(c.timing[i], c.timing[i + 1])

  const oldCycles = JSON.stringify(m.teacher_notes.cycles)
  m.teacher_notes.cycles[c.cycle ?? 0].minutes += c.slide.minutes
  s.splice(c.at, 0, c.slide)
  s[d.index] = donor
  let extOld = null, extNew = null
  if (c.extension != null) {
    extOld = JSON.stringify(s[c.extension]); must(!s[c.extension].extension && ['teach','practise'].includes(s[c.extension].phase), `${c.module}: extension target not markable`)
    s[c.extension] = { ...s[c.extension], extension: true }; extNew = JSON.stringify(s[c.extension])
  }
  m.teacher_notes.timing = timing
  writeFileSync(file, JSON.stringify(m, null, 2) + '\n')

  // Live row: the donor sits at d.index - 1 before the insert.
  sql += `
-- ${c.module}
do $$
declare n int;
begin
  select count(*) into n from schools.school_lessons
   where module_id = ${q(c.module)}
     and slides->${c.at - 1} = ${q(anchorJson)}::jsonb
     and teacher_notes->'cycles' = ${q(oldCycles)}::jsonb${extOld ? `
     and slides->${c.extension - 1} = ${q(extOld)}::jsonb` : ''}
     and slides->${d.index - 1} = ${q(oldDonorJson)}::jsonb
     and teacher_notes->>'timing' = ${q(oldTiming)}
     and not exists (select 1 from jsonb_array_elements(slides) x where x->>'heading' = ${q(c.slide.heading)});
  if n <> 1 then raise exception '425: ${c.module} is not the lesson this was written against'; end if;
end $$;

update schools.school_lessons
   set slides = jsonb_insert(
         jsonb_set(slides, '{${d.index - 1}}', ${q(JSON.stringify(donor))}::jsonb),
         '{${c.at}}', ${q(JSON.stringify(c.slide))}::jsonb, false),
       teacher_notes = jsonb_set(jsonb_set(teacher_notes, '{timing}', to_jsonb(${q(timing)}::text)), '{cycles}', ${q(JSON.stringify(m.teacher_notes.cycles))}::jsonb)
 where module_id = ${q(c.module)};
${extNew ? `update schools.school_lessons set slides = jsonb_set(slides, '{${c.extension}}', ${q(extNew)}::jsonb) where module_id = ${q(c.module)};
` : ''}`
  console.log(`${c.module}: ${s.length} slides, ${s.reduce((a, x) => a + x.minutes, 0)} minutes`)
}

sql += '\ncommit;\n'
writeFileSync(MIG, sql)
console.log(`wrote ${MIG}`)
