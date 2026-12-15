// The Requirement checker's register guard (spec 5.6). Runs the REAL build
// (lib/schools-data/register.ts) on the repo's register and fails on:
//
//   1. anything the build reports (unknown token, unmapped status, a source
//      that is not https on an allowed host, an override with no CSV row)
//   2. a dash in a public field, hyphenated words included (house rule 4)
//   3. the claims verified-facts.md says never to make:
//        "downgraded", anywhere a school reads
//        "March" in a line about the under 16 ban
//        the ban called law or in force while its status says announced
//   4. a public line with no source, or a school facing line with no evidence
//   5. the same claims, or a long dash, in the checker's own page, PDF and
//      email copy
//
//   node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-requirements-register.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { buildRegister, PUBLIC_FIELDS } from '../lib/schools-data/register.ts'
import { londonToday, TOPICS, CHECKER_DISCLAIMER, OFSTED_CAVEAT, OGL_LINE, CONSENT } from '../shared/schools-checker.ts'

const ROOT = new URL('../', import.meta.url).pathname
const cfg = JSON.parse(readFileSync(join(ROOT, 'config/schools-checker.json'), 'utf8'))
const overrides = JSON.parse(readFileSync(join(ROOT, cfg.register.overrides), 'utf8')).rows
const { rows, problems } = buildRegister(readFileSync(join(ROOT, cfg.register.csv), 'utf8'), overrides, {
  today: londonToday(),
  allowedHosts: cfg.allowed_source_hosts,
})

const fail = [...problems]
const DASH = /[—–]|(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])| - /
const isBanRow = r => r.topic === 'u16_ban' || /under 16|social media ban/i.test(r.requirement)

/** The ban's own honest phrases, taken out before looking for "law" or "in force". */
function stripHonest(s) {
  return s.replace(/not yet (law|in force)/gi, '').replace(/comes? into force/gi, '').replace(/legal basis/gi, '')
}

for (const r of rows) {
  const text = PUBLIC_FIELDS.map(f => r[f] ?? '').join(' ')
  const dash = text.match(DASH)
  if (dash) fail.push(`${r.id}: a dash in a public field ("${dash[0]}")`)
  if (/downgrad/i.test(text)) fail.push(`${r.id}: says "downgraded". Ofsted makes no comparison with the old grades.`)
  if (isBanRow(r) && /\bMarch\b/.test(text)) fail.push(`${r.id}: says "March" about the under 16 ban. The date is 26 May 2027 (gov.uk, 7 December 2026).`)
  if (r.id.startsWith('U16-')) {
    if (r.status !== 'announced_not_law') fail.push(`${r.id}: an under 16 ban row with status ${r.status}. Until a made SI is found it is announced_not_law.`)
    if (/\blaw\b|\bin force\b/i.test(stripHonest(text))) fail.push(`${r.id}: calls the under 16 ban law or in force.`)
  }
  if (r.public) {
    if (!r.source_url || !r.source_title) fail.push(`${r.id}: public with no source`)
    if (!r.applies_to.includes('context') && !r.evidence_to_show) fail.push(`${r.id}: public and school facing with no "what to have ready"`)
  }
}

// The low confidence rows start held back until Justin has reviewed them.
// A row Justin has read and approved may show, and the override says who and when.
for (const r of rows) {
  if (r.confidence === 'low' && r.public && !overrides[r.id]?.approved) {
    fail.push(`${r.id}: low confidence and public with no approval. Hold it (public: false), or record who approved it ("approved" in register-overrides.json).`)
  }
}

// The checker's own copy: the shared constants, and every file under the
// checker's routes, its PDF and its letters.
for (const [name, s] of [['TOPICS', TOPICS.map(t => `${t.title} ${t.intro}`).join(' ')], ['disclaimer', CHECKER_DISCLAIMER], ['caveat', OFSTED_CAVEAT], ['OGL', OGL_LINE], ['consent', CONSENT.text]]) {
  const dash = s.match(DASH)
  if (dash) fail.push(`shared/schools-checker.ts ${name}: a dash in the copy ("${dash[0]}")`)
}
function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(tsx?|mjs)$/.test(f) && !/\.test\./.test(f)) out.push(p)
  }
  return out
}
const COPY = ['schools/app/check', 'schools/lib/checker', 'lib/checker', 'app/api/checker'].flatMap(d => walk(join(ROOT, d)))
for (const f of COPY) {
  const src = readFileSync(f, 'utf8')
  const rel = f.slice(ROOT.length)
  // Long dashes only in code: a hyphen in code is a minus or a CSS name.
  const long = src.match(/[—–]/)
  if (long) fail.push(`${rel}: a long dash ("${long[0]}")`)
  if (/downgrad/i.test(src.replace(/\/\/[^\n]*/g, ''))) fail.push(`${rel}: says "downgraded"`)
  if (/\bMarch\b/.test(src.replace(/\/\/[^\n]*/g, '').replace(/MONTHS[^\n]*/g, ''))) fail.push(`${rel}: says "March"`)
}

if (fail.length) {
  console.error('check-requirements-register FAILED\n  ' + fail.join('\n  '))
  process.exit(1)
}
console.log(`check-requirements-register ok: ${rows.length} rows (${rows.filter(r => r.public).length} public), sources on allowed hosts, no dashes, no banned claims; ${COPY.length} checker copy files clean.`)
