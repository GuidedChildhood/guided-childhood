// Set it up with me, checked by photo (lib/setup-with-me/photo-check.ts,
// app/api/devices/walk/photo/route.ts, migration 430).
//
// The one thing this feature must never do is tell a parent a setting is on
// when it is not. So: every reply the reader could give that is not a clear,
// worded "right" or "not_quite" falls to cannot_tell; a picture can only tick
// a step through the same code a tap uses; and the picture is never kept.
//
// Run: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-setup-photo.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parsePhotoCheck, photoCheckSystem, CANNOT_TELL_NOTE } from '../lib/setup-with-me/photo-check.ts'
import { PLATFORMS, stepsFor } from '../lib/setup-with-me/walk.ts'

// ── The three answers, and doubt always falling to the third ──────────────
assert.deepEqual(parsePhotoCheck('{"verdict": "right", "note": "Downtime is on from 7pm to 7am."}'), { verdict: 'right', note: 'Downtime is on from 7pm to 7am.' })
assert.equal(parsePhotoCheck('Here you go:\n{"verdict":"not_quite","note":"Downtime is off. Turn it on."}').verdict, 'not_quite')
for (const bad of [
  '', 'It looks right to me.', '{"verdict": "right"}', '{"verdict": "right", "note": ""}', '{"verdict": "right", "note": 7}',
  '{"verdict": "yes", "note": "On."}', '{"verdict": "RIGHT", "note": "On."}', '{"verdict": "cannot_tell", "note": "Different screen."}',
  '{"verdict": "right", "note": "On."', 'null', '{"note": "On."}', '{"verdict": ["right"], "note": "On."}',
]) {
  assert.deepEqual(parsePhotoCheck(bad), { verdict: 'cannot_tell', note: CANNOT_TELL_NOTE }, `must fall to cannot tell: ${bad}`)
}
// No dashes reach the parent, and a runaway note is cut.
assert.doesNotMatch(parsePhotoCheck('{"verdict":"right","note":"Downtime is on — 7pm to 7am - every day."}').note, /[‒-―]|\s-\s/)
assert.ok(parsePhotoCheck(`{"verdict":"right","note":"${'a'.repeat(900)}"}`).note.length <= 220)
assert.doesNotMatch(CANNOT_TELL_NOTE, /[‒-―]|\s-\s/)

// ── The reader is told one step, in the step's own verified words ─────────
for (const p of PLATFORMS) {
  const variant = p.variants ? p.variants[0].key : null
  for (const band of ['4-7', '8-10', '11-13', '13-15', '16+']) {
    for (const step of stepsFor(p, band, variant)) {
      const sys = photoCheckSystem(p, step, band)
      assert.ok(sys.includes(step.title) && sys.includes(step.detail), `${p.key}/${step.id} carries its own step`)
      for (const label of step.path) assert.ok(sys.includes(label), `${p.key}/${step.id} carries its path`)
      if (step.byBand?.[band]) assert.ok(sys.includes(step.byBand[band]), `${p.key}/${step.id} carries the choice for ${band}`)
      assert.match(sys, /If you are not sure, it is cannot_tell/)
    }
  }
}

// ── The route: one way to tick, nothing kept, the model from config ───────
const strip = src => src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*\/\/.*$/gm, ' ')
const route = strip(readFileSync('app/api/devices/walk/photo/route.ts', 'utf8'))
assert.match(route, /answerWalk\(supabase, user\.id, \{[^}]*action: 'done'[^}]*\}, \{ checkedByPhoto: true \}\)/, 'a right answer ticks through the shared answer code')
assert.match(route, /if \(check\.verdict !== 'right'\) \{\s*return NextResponse\.json/, 'anything but right returns before any write')
assert.match(route, /stepsFor\(platform, band, variant\)\.find\(s => s\.id === body\.step\)/, 'only a verified step for this band can be checked')
assert.doesNotMatch(route, /console\.|\.storage\b|\.insert\(|\.upsert\(|\.update\(/, 'the picture is never logged, stored or written by the route')
assert.match(route, /DIGI_MODEL/, 'the model comes from config')
assert.doesNotMatch(route, /['"]claude-[a-z0-9-]+['"]/, 'no model name is written in the route')
assert.match(route, /image: undefined/, 'the picture is not passed on to the answer code')

const answer = strip(readFileSync('lib/setup-with-me/answer.ts', 'utf8'))
assert.match(answer, /checked\.delete\(step\.id\)/, 'a fresh answer takes the photo mark off')
assert.match(answer, /if \(action === 'done' && opts\.checkedByPhoto\) checked\.add\(step\.id\)/, 'only a photo puts the mark on')
assert.match(answer, /\[\.\.\.checked\]\.filter\(id => done\.has\(id\)\)/, 'a checked step is always a done step')
const walkRoute = strip(readFileSync('app/api/devices/walk/route.ts', 'utf8'))
assert.match(walkRoute, /answerWalk\(supabase, user\.id, body\)/, 'a tap never claims a photo')

console.log('setup photo check: ok')
