#!/usr/bin/env node
// ONE OFF (1 December 2026): wave 1 of the draft curriculum gaps.
//
// Justin: "build gaps", then "start wave 1". Four requirements of the draft
// 2028 national curriculum (shared/schools-nc-tags.ts GAP rows) each get one
// concept slide in a lesson we already teach. Each slide takes its two
// minutes from a practice slide in the same lesson, so every lesson keeps
// its length. Writes content/modules and migration 422 from the same objects.
// Every target is checked against the exact text before anything is written.
//
//   node scripts/oneoff/nc-gaps-wave-1.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const MIG = 'supabase/migrations/422_nc_gaps_wave_1.sql'
const must = (cond, msg) => { if (!cond) throw new Error(msg) }
const q = v => "'" + v.replace(/'/g, "''") + "'"

// Each change: insert `slide` at `at` (the slide before it must have heading
// `after`), take two minutes from the slide headed or prompted `donor`, and
// rewrite the timing line.
const CHANGES = [
  {
    module: 'ks2-07-privacy-reputation',
    after: 'You are the editor of your own story', at: 7,
    slide: {
      type: 'concept', phase: 'teach', emoji: '🔑', minutes: 2,
      heading: 'Your information, your say',
      body: 'Your name, your face, where you live and what you like belong to you, and the law says so. That gives you rights. You can say no when an app or a person asks for them. You can ask for something about you to be taken down, and a grown up can help you do it. And nobody should post a photo of you without asking you first, just as you ask before you post theirs.',
      script: 'Read the heading, then the body, slowly. This is the one slide today that is about rights rather than tactics, so say the word: rights. Ask the class to finish this sentence with a partner: my information belongs to. Take two answers. Then the three moves, counted on fingers: say no, ask for it to come down, ask before you post someone else. If a pupil asks about a real photo of them online, thank them, say that is exactly the kind of thing a grown up can help with, and follow it up after the lesson rather than in front of the room.',
    },
    donor: { index: 22, heading: 'Editor practice, on paper', from: 15, to: 13,
      body: ['You have fifteen minutes.', 'You have thirteen minutes.'],
      script: ['Fifteen minutes.', 'Thirteen minutes.'] },
    timing: ['cycle one 13,', 'cycle one 15,', 'practise 16,', 'practise 14,'],
  },
  {
    module: 'ks3-10-mood-and-screens',
    afterIndex: 9, after: null, at: 10,
    slide: {
      type: 'concept', phase: 'teach', emoji: '🌙', minutes: 2,
      heading: 'Sleep is the big one',
      body: 'In the research, sleep had a far bigger link with how young people feel than screen time did. So the move with the biggest payoff is simple: screens off for a while before bed, and the phone charges outside the bedroom overnight. Not as a punishment. A phone in the room is a phone that buzzes, glows and gets checked at two in the morning, and sleep is when your mood resets.',
      script: 'Link straight back to the last slide: sleep was one of the things with a much bigger link than screens. Ask for hands: who has ever been woken by their phone, or checked it in the night? Most hands go up, and nobody is in trouble for it. Then the two moves, plainly: screens off a while before bed, phone charging outside the bedroom. Frame it as a trade they can test for one week, not a rule from you. If anyone says they need the phone as an alarm, the answer is a cheap alarm clock, and say so without a fuss.',
    },
    donor: { index: 22, heading: 'The mood audit, on paper', from: 15, to: 13,
      body: ['You have fifteen minutes.', 'You have thirteen minutes.'],
      script: ['Fifteen minutes,', 'Thirteen minutes,'] },
    timing: ['cycle one 7,', 'cycle one 9,', 'practise 16,', 'practise 14,'],
  },
  {
    module: 'ks2-23-when-a-machine-talks-like-a-friend',
    after: 'Who chose the words', at: 10,
    slide: {
      type: 'concept', phase: 'teach', emoji: '🎲', minutes: 2,
      heading: 'Sure is not the same as right',
      body: 'A chatbot learns from huge piles of writing and guesses which words usually come next. When the pattern it spots is wrong, or the thing you asked about was missing from what it learned, it still answers, in the same calm and sure voice. So it can tell you something false as if it were a fact. Sounding sure is not proof. Check it with a grown up or a second place.',
      script: 'Read it through once. Then the key line, and have them say it back: sure is not the same as right. Give one example out loud: if a chatbot never learned about your school, and you ask it what time your school starts, it may still give you a time, and say it nicely. Ask: how would you find out the real answer? Take two answers, and land on the two checks: a grown up, or a second place.',
    },
    donor: { index: 25, prompt: 'Machines that talk are genuinely useful.', from: 5, to: 3,
      script: ['Four minutes in groups.', 'Three minutes in groups.'] },
    timing: ['cycle one 10,', 'cycle one 12,', 'practise 16,', 'practise 14,'],
    extension: 26,
  },
  {
    module: 'ks3-24-is-it-doing-my-thinking',
    after: 'Same tool, opposite result', at: 8,
    slide: {
      type: 'concept', phase: 'teach', emoji: '🔮', minutes: 2,
      heading: 'What it is actually doing',
      body: 'A generative AI tool has not looked anything up, and it does not know your topic the way you will. It predicts the next likely word, or pixel, from patterns in what it was trained on, one step at a time. Nobody can show you exactly why it chose each step, and it cannot show you either. That is why it can be fluent and wrong at once, and why the thinking still has to be yours.',
      script: 'Keep this one short and exact. Read the body, then ask: so when it sounds confident, what is that confidence based on? Take an answer or two and land it: patterns, not knowing. Then the part that surprises people: it cannot explain its own steps, so asking it why it said something gets you another prediction, not a reason. That is the bridge into the next slide: if it is predicting, the learning only happens when you do the thinking.',
    },
    donor: { index: 23, heading: 'Now on your own work', from: 5, to: 3 },
    timing: ['cycle one 10,', 'cycle one 12,', 'practise 16,', 'practise 14,'],
  },
]

let sql = `-- 422: wave 1 of the draft national curriculum gaps (1 December 2026).
--
-- Justin: "build gaps", then "start wave 1". The draft 2028 national
-- curriculum (oaknational/national-curriculum-dataset, release 0.1.0) named
-- four requirements in our lane that no slide taught. Each gets one concept
-- slide in a lesson we already teach, and takes its two minutes from a
-- practice slide in the same lesson, so no lesson changes length:
--   ks2-07  rights over personal data and consent (RSHE KS1 and 2)
--   ks3-10  sleep, and the phone out of the bedroom (RSHE KS3 and 4)
--   ks2-23  why AI states false things as fact (computing KS2)
--   ks3-24  how generative AI makes content (computing KS3)
-- Plan: plans/2026-12-01-curriculum-gaps-plan.md. Tags: shared/schools-nc-tags.ts.
--
-- GUARDED: each lesson must hold the exact donor slide text, minutes and
-- timing line this was written against, and not have the new slide yet.
-- Any miss aborts the whole migration. The new bytes are the ones in
-- content/modules, written by scripts/oneoff/nc-gaps-wave-1.mjs.

begin;
`

for (const c of CHANGES) {
  const file = `content/modules/${c.module}.json`
  const m = JSON.parse(readFileSync(file, 'utf8'))
  const s = m.slides
  const anchor = s[c.at - 1]
  must(c.after ? anchor?.heading === c.after : anchor?.type === 'choice', `${c.module}: slide ${c.at} is not the anchor`)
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
  m.teacher_notes.cycles[0].minutes += c.slide.minutes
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
  if n <> 1 then raise exception '422: ${c.module} is not the lesson this was written against'; end if;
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
