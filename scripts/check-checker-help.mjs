// THE GAP HELP SAYS ONLY WHAT IS TRUE (2 December 2026,
// plans/week-of-2026-11-30-checklist-gap-help-plan.md).
//
// shared/schools-checker-help.ts tells a school, on every line it can mark,
// who closes the gap: Guided Childhood, Guided Childhood in part, or someone
// else with a free official route. A wrong "we cover this" is the one thing
// that would lose a DSL's trust, so this fails CI when:
//   1. a line a school can mark has no entry, or an entry names no register line
//   2. a "part" entry does not say what stays with the school
//   3. a "theirs" entry has no owner, or names our product
//   4. an RSHE item pinned to a line is missing from the mapping or not FULL,
//      or a line with items does not print the computed count
//   5. a link is not an open page of ours or https on an allowed official host
//   6. any text says compliant, or carries a dash
//   7. a line has no first step for the plan
//
// Runs inside `npm run checker-guard` (wiring.yml), after the register guard.
//   node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-checker-help.mjs
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { buildRegister } from '../lib/schools-data/register.ts'
import { londonToday, asksStatus } from '../shared/schools-checker.ts'
import { CHECKER_HELP } from '../shared/schools-checker-help.ts'
import { RSHE_2026 } from '../shared/schools-rshe-2026.ts'

const ROOT = new URL('../', import.meta.url).pathname
const cfg = JSON.parse(readFileSync(join(ROOT, 'config/schools-checker.json'), 'utf8'))
const overrides = JSON.parse(readFileSync(join(ROOT, cfg.register.overrides), 'utf8')).rows
const today = londonToday()
const { rows } = buildRegister(readFileSync(join(ROOT, cfg.register.csv), 'utf8'), overrides, {
  today, allowedHosts: cfg.allowed_source_hosts,
})

// The open pages of the schools site, read from the gate itself.
const access = readFileSync(join(ROOT, 'schools/lib/access.ts'), 'utf8')
const openPaths = JSON.parse(access.match(/export const OPEN_PATHS = (\[[^\]]*\])/)[1].replace(/'/g, '"'))
const openPrefixes = JSON.parse(access.match(/export const OPEN_PREFIXES = (\[[^\]]*\])/)[1].replace(/'/g, '"'))
const isOpen = href => openPaths.includes(href) || (openPrefixes.some(p => href.startsWith(p)) && existsSync(join(ROOT, 'schools/app', href, 'page.tsx')))

// Official and charity hosts a free route may point at (plans/research/
// 2026-12-02-online-safety-providers.md, section 5), plus the register's own.
const HOSTS = new Set([
  ...cfg.allowed_source_hosts,
  'www.gov.uk', 'www.ncsc.gov.uk', 'saferinternet.org.uk', 'swgfl.org.uk',
  'testfiltering.com', '360safe.org.uk', 'kidsonlinesafety.campaign.gov.uk',
])

const fails = []
const fail = m => fails.push(m)
const byId = new Map(rows.map(r => [r.id, r]))

// 1. Coverage both ways.
for (const r of rows) {
  if (!r.public) continue
  const onlyContext = r.applies_to.length === 1 && r.applies_to[0] === 'context'
  if (onlyContext) continue
  if (asksStatus({ req: r, applies: 'yes' }, today) && !CHECKER_HELP[r.id]) {
    fail(`${r.id}: a school can mark this line, so it needs an entry in shared/schools-checker-help.ts`)
  }
}
for (const id of Object.keys(CHECKER_HELP)) {
  if (!byId.has(id)) fail(`${id}: has help but no register line`)
}

const rsheById = new Map(RSHE_2026.map(r => [r.id, r]))
const DASH = /\s[-–—]\s|[–—]/

for (const [id, h] of Object.entries(CHECKER_HELP)) {
  const words = [h.first ?? '', h.text, h.stays ?? '', ...h.links.map(l => l.label)].join(' ')
  if (!h.first || !/[.]$/.test(h.first) || h.first.length > 130) fail(`${id}: needs a first step, one sentence of at most 130 characters`)
  // 2 and 3.
  if (h.kind === 'part' && !h.stays) fail(`${id}: "part" must say what stays with the school`)
  if (h.kind === 'theirs') {
    if (!h.owner) fail(`${id}: "theirs" must name who closes it`)
    if (/guided childhood|our lessons|our policy|parent note|hub/i.test(words)) fail(`${id}: "theirs" must not name our product`)
  }
  // 4.
  if (h.rshe) {
    if (!h.text.includes('{rshe}')) fail(`${id}: pins RSHE items but does not print the computed count`)
    if (Array.isArray(h.rshe)) {
      for (const rid of h.rshe) {
        const item = rsheById.get(rid)
        if (!item) fail(`${id}: RSHE item ${rid} is not in shared/schools-rshe-2026.ts`)
        else if (item.verdict !== 'FULL') fail(`${id}: RSHE item ${rid} is ${item.verdict}, so this line cannot say "ours" in full`)
      }
    }
  } else if (h.text.includes('{rshe}')) fail(`${id}: prints {rshe} but pins no items`)
  if (h.kind === 'ours' && !h.rshe) fail(`${id}: "ours" must be shown by mapped RSHE items`)
  // 5.
  for (const l of h.links) {
    if (l.href.startsWith('/')) {
      if (!isOpen(l.href)) fail(`${id}: ${l.href} is not an open page that exists (schools/lib/access.ts)`)
    } else {
      let host = null
      try { const u = new URL(l.href); host = u.protocol === 'https:' ? u.hostname : null } catch { /* bad url */ }
      if (!host || !HOSTS.has(host)) fail(`${id}: ${l.href} is not https on an allowed host`)
    }
  }
  // 6.
  if (/complian/i.test(words)) fail(`${id}: never say compliant; the checklist is a guide, not a verdict`)
  if (DASH.test(words)) fail(`${id}: no dashes in copy`)
}

if (fails.length) {
  console.error(`check-checker-help FAILED\n  ${fails.join('\n  ')}`)
  process.exit(1)
}
const n = Object.keys(CHECKER_HELP).length
const count = k => Object.values(CHECKER_HELP).filter(h => h.kind === k).length
console.log(`check-checker-help ok: ${n} lines (${count('ours')} ours, ${count('part')} part, ${count('theirs')} theirs), every markable line covered, every link open or official, no "compliant", no dashes.`)
