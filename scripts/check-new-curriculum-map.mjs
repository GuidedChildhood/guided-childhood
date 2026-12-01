// The new curriculum map claims nothing the lessons do not say.
//
// shared/schools-new-curriculum.ts maps the Department for Education's
// announced new national curriculum (consultation, 30 November 2026) onto
// this scheme. Every FULL or PARTIAL row names lessons and phrases; this
// holds each phrase to the named lesson's slides in content/modules, which
// mirrors the live rows. It also holds the shape: a YOUR_SCHEME row claims
// no lesson, every claimed lesson exists, and no copy in the notes carries
// a dash.
//
// Node builtins only, so it runs in the guards job with nothing installed.
//
//   node --experimental-strip-types scripts/check-new-curriculum-map.mjs
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const { NEW_CURRICULUM } = await import('../shared/schools-new-curriculum.ts')

const DIR = 'content/modules'
const slidesOf = new Map()
for (const f of readdirSync(DIR).filter(f => f.endsWith('.json'))) {
  const m = JSON.parse(readFileSync(join(DIR, f), 'utf8'))
  slidesOf.set(m.module_id, JSON.stringify(m.slides ?? []).toLowerCase())
}

const fails = []
for (const r of NEW_CURRICULUM) {
  if (r.verdict === 'YOUR_SCHEME') {
    if (r.modules.length || r.probes.length) fails.push(`${r.id}: YOUR_SCHEME claims lessons`)
  } else {
    if (!r.modules.length) fails.push(`${r.id}: ${r.verdict} names no lesson`)
    if (!r.probes.length) fails.push(`${r.id}: ${r.verdict} has no phrase holding it`)
  }
  for (const id of r.modules) if (!slidesOf.has(id)) fails.push(`${r.id}: no lesson ${id}`)
  for (const p of r.probes) for (const id of p.modules) {
    const s = slidesOf.get(id)
    if (!s) fails.push(`${r.id}: probe names missing lesson ${id}`)
    else if (!s.includes(p.phrase.toLowerCase())) fails.push(`${r.id}: "${p.phrase}" is not in ${id}'s slides`)
  }
  if (r.note && /\s[-–—]\s|—|–/.test(r.note)) fails.push(`${r.id}: a dash in the note`)
}

if (fails.length) {
  console.error('check-new-curriculum-map FAILED:\n  ' + fails.join('\n  '))
  process.exit(1)
}
console.log(`check-new-curriculum-map: ${NEW_CURRICULUM.length} rows, every taught claim found in its lesson's slides.`)
