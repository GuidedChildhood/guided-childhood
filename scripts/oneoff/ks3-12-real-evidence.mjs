#!/usr/bin/env node
// ONE OFF (30 November 2026): the real evidence and Orbit's voice for ks3-12.
//
// Writes the change into content/modules/ks3-12-misinfo-deepfakes.json, the
// mirror the guards read, and prints the slides as JSON for migration 411,
// so the file and the live row get exactly the same bytes. Each slide is
// checked against its label or heading before anything is written.
//
//   node scripts/oneoff/ks3-12-real-evidence.mjs > /tmp/slides.json
import { readFileSync, writeFileSync } from 'node:fs'

const FILE = 'content/modules/ks3-12-misinfo-deepfakes.json'
const CLIPS = 'https://schools.guidedchildhood.com/clips/fakes/'
const m = JSON.parse(readFileSync(FILE, 'utf8'))
const s = m.slides

function at(i, key, want) {
  if (s[i]?.[key] !== want) throw new Error(`slide ${i + 1}: expected ${key} "${want}", found "${s[i]?.[key]}"`)
  return s[i]
}

const LOOK = ' Play it first and take the vote before anyone is told anything. Then press Show the giveaways, and let the room find each one on the screen.'

const one = at(8, 'label', 'Evidence item one')
delete one.image
one.media = {
  kind: 'video',
  src: CLIPS + 'captain.mp4',
  alt: 'A shaky phone clip of a footballer in a white top in a floodlit stadium tunnel, saying to camera that he is done with the team. He is an invented person, made by a computer for this lesson.',
  tells: [
    'The tunnel walls repeat like a mirror, which a real tunnel does not',
    'No badge, no club, no name: nothing to check',
    'No other news site has it',
  ],
}
one.script = one.script + LOOK

const two = at(15, 'label', 'Evidence item two')
delete two.image
two.media = {
  kind: 'image',
  src: CLIPS + 'breakfast.jpg',
  alt: 'A worried woman in a lab coat holds up a bowl of cereal under a red banner: CONFIRMED: SCIENTISTS WARN THIS BREAKFAST IS HARMING CHILDREN. Lower down: The study they don\'t want parents to see. A yellow tag: SHARE BEFORE IT\'S DELETED. She is an invented person, made by a computer for this lesson.',
  tells: [
    'The bottle label is nonsense letters',
    'The name badge is squiggles, so there is no name to check',
    'The bowl has a handle that goes nowhere',
    '"The study they don\'t want parents to see", but no study is named',
  ],
}
two.script = two.script + LOOK

const three = at(18, 'label', 'Evidence item three')
delete three.image
three.meta = 'Voice message · 0:10'
three.media = {
  kind: 'audio',
  src: CLIPS + 'voice-note.mp3',
  alt: 'A voice note of a boy saying: "Yeah, alright. Look, it was me, okay? I took the trophy out the cabinet. Just, don\'t tell anyone, yeah?" The voice was made by a computer for this lesson.',
  tells: [
    'It sounds exactly like him, and that proves nothing',
    'It arrived with nothing to check it against',
    'A voice can be made now, so ask the person yourself',
  ],
}
three.script = three.script + LOOK

const checks = at(13, 'heading', 'The three checks')
checks.voice = {
  src: CLIPS + 'orbit-three-checks.mp3',
  who: 'Orbit',
  transcript: checks.steps.map(x => `${x.title} ${x.text}`).join(' '),
}

const recap = at(29, 'heading', 'What to remember')
recap.voice = {
  src: CLIPS + 'orbit-recap.mp3',
  who: 'Orbit',
  transcript: 'You cannot tell real from made just by looking anymore. The checks do what your eyes cannot.',
}

writeFileSync(FILE, JSON.stringify(m, null, 2) + '\n')
process.stdout.write(JSON.stringify(s))
