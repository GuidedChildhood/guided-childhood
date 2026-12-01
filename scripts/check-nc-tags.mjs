// Our draft national curriculum tags claim nothing the lessons do not say.
//
// shared/schools-nc-tags.ts tags lessons with the identifiers of the draft
// 2028 national curriculum (release in research/nc-dataset/descriptors.json,
// written by scripts/nc-dataset/extract.py). This holds every tag:
//   * the identifier exists in the release (a moved or withdrawn one fails,
//     which is how a new release tells us what to retag);
//   * a TAUGHT tag's lesson exists and its phrase is in that lesson's slides;
//   * the lesson's key stage is one the requirement is set for;
//   * no tag is listed twice, and no note carries a dash.
//
// Node builtins only, so it runs in the guards job with nothing installed.
//
//   node --experimental-strip-types scripts/check-nc-tags.mjs
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const { NC_TAGS, NC_RELEASE } = await import('../shared/schools-nc-tags.ts')

const release = JSON.parse(readFileSync('research/nc-dataset/descriptors.json', 'utf8'))
const byId = new Map(release.descriptors.map(d => [d.id, d]))

const DIR = 'content/modules'
const slidesOf = new Map()
for (const f of readdirSync(DIR).filter(f => f.endsWith('.json'))) {
  const m = JSON.parse(readFileSync(join(DIR, f), 'utf8'))
  slidesOf.set(m.module_id, JSON.stringify(m.slides ?? []).toLowerCase())
}

// ks1-03 and ks2-08 are Key Stages 1 and 2; ks3 and ks4 are themselves.
// Reception (eyfs) and sixth form (ks5) sit outside the national curriculum.
const stageOf = id => {
  const k = id.slice(0, 3)
  return k === 'ks1' ? 'KS1' : k === 'ks2' ? 'KS2' : k === 'ks3' ? 'KS3' : k === 'ks4' ? 'KS4' : null
}

const fails = []
if (release.version !== NC_RELEASE) fails.push(`tags were written against ${NC_RELEASE}, the extracted release is ${release.version}: rerun and retag`)

const seen = new Set()
for (const t of NC_TAGS) {
  const key = t.verdict === 'TAUGHT' ? `${t.id} ${t.module}` : `${t.id} GAP`
  if (seen.has(key)) fails.push(`listed twice: ${key}`)
  seen.add(key)

  const d = byId.get(t.id)
  if (!d) { fails.push(`${t.id}: not in release ${release.version} (moved or withdrawn)`); continue }

  if (t.verdict === 'TAUGHT') {
    const s = slidesOf.get(t.module)
    if (!s) { fails.push(`${t.id}: no lesson ${t.module}`); continue }
    if (!s.includes(t.phrase.toLowerCase())) fails.push(`${t.id}: "${t.phrase}" is not in ${t.module}'s slides`)
    const st = stageOf(t.module)
    if (!st || !d.stages.includes(st)) fails.push(`${t.id}: ${t.module} is ${st ?? 'outside the national curriculum'}, the requirement is ${d.stages.join(', ')}`)
  } else {
    if (/\s[-–—]\s|—|–/.test(t.note)) fails.push(`${t.id}: a dash in the note`)
    if (NC_TAGS.some(x => x.verdict === 'TAUGHT' && x.id === t.id)) fails.push(`${t.id}: both taught and a gap`)
  }
}

if (fails.length) {
  console.error('check-nc-tags FAILED:\n  ' + fails.join('\n  '))
  process.exit(1)
}
const taught = new Set(NC_TAGS.filter(t => t.verdict === 'TAUGHT').map(t => t.id)).size
const gaps = NC_TAGS.filter(t => t.verdict === 'GAP').length
console.log(`check-nc-tags: release ${release.version}, ${taught} requirements taught and held to their lessons' slides, ${gaps} gaps named.`)
