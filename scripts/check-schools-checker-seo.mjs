#!/usr/bin/env node
// THE CHECKER'S SEARCH PAGES SAY ONLY WHAT THE FACTS FILE SAYS (1 December 2026).
//
// schools/lib/checker/guides.ts holds the words for the plain guides and the
// five area pages that point heads at the free Requirement checker. They rank
// on Google and Bing as statements about the law and about Ofsted, so a wrong
// line there is worse than a wrong line in a post: it sits there for months.
// This fails when:
//
//   1. a source link on a page is not in the facts file the series was checked
//      against (content/packs/2026-11-30-schools-ofsted-series/facts-checked.md)
//   2. a quote is not, word for word, in that file
//   3. a dash is in the copy, hyphenated words included (house rule 4)
//   4. a banned phrasing is back: the SEND toolkit line used as general,
//      RSHE as "must teach", the under 16 ban as law, a month for the ban
//   5. a search title runs to 60 characters or more, or a description past 165
//   6. a guide has no page folder, or a folder has no guide
//   7. the area list drifts from the checker's region, or from facts B1 and B2
//   8. an area page, or the count it reads, touches an inspection: those pages
//      never grade, name or rank a school
//   9. the data gate is bypassed: the sitemap rows and the index flag must both
//      read CHECKER_GUIDES_LIVE
//
//   node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-schools-checker-seo.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  CHECKER_AREAS, CHECKER_GUIDES, SOURCES, areaDescription, areaMetaTitle,
} from '../schools/lib/checker/guides.ts'
import { CHECKER_REGION } from '../shared/schools-checker.ts'

const ROOT = new URL('../', import.meta.url).pathname
const read = p => readFileSync(join(ROOT, p), 'utf8')
// Whitespace folded: the facts file wraps long quotes across lines.
const FACTS = read('content/packs/2026-11-30-schools-ofsted-series/facts-checked.md').replace(/\s+/g, ' ')
const DASH = /[—–]|(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])| - /
const fail = []

// 1. Sources
for (const [k, s] of Object.entries(SOURCES)) {
  if (!FACTS.includes(s.url)) fail.push(`source ${k}: ${s.url} is not in facts-checked.md`)
  if (DASH.test(s.title)) fail.push(`source ${k}: a dash in its title`)
}

// Every string a reader sees, with where it came from.
const copy = []
for (const g of CHECKER_GUIDES) {
  const at = `guide ${g.slug}`
  copy.push([at, 'metaTitle', g.metaTitle], [at, 'description', g.description], [at, 'eyebrow', g.eyebrow], [at, 'h1', g.h1], [at, 'lead', g.lead])
  g.inShort.forEach((t, i) => copy.push([at, `inShort ${i + 1}`, t]))
  for (const s of g.sections) {
    copy.push([at, 'question', s.q], [at, `answer to "${s.q}"`, s.answer])
    for (const b of s.blocks) {
      if (b.kind === 'p') copy.push([at, 'paragraph', b.text])
      if (b.kind === 'link') copy.push([at, 'link', b.text], [at, 'link label', b.label])
      if (b.kind === 'quote') {
        copy.push([at, 'quote place', b.where])
        // 2. Quotes are copied from the facts file exactly.
        if (!FACTS.includes(b.text)) fail.push(`${at}: quote not word for word in facts-checked.md: "${b.text.slice(0, 70)}"`)
        if (!SOURCES[b.source]) fail.push(`${at}: quote with unknown source ${b.source}`)
        // A quote carries the source's own spelling, so a hyphen in it would
        // break rule 4 on the page: reword in our own voice instead.
        if (DASH.test(b.text)) fail.push(`${at}: a quote with a hyphen or dash; say it in our words instead`)
      }
    }
    for (const k of s.sources) if (!SOURCES[k]) fail.push(`${at}: unknown source ${k}`)
  }
  // 5. Titles Google shows whole.
  if (g.metaTitle.length >= 60) fail.push(`${at}: title is ${g.metaTitle.length} characters, keep it under 60`)
  if (g.description.length > 165) fail.push(`${at}: description is ${g.description.length} characters, keep it to 165`)
}
for (const a of CHECKER_AREAS) {
  copy.push([`area ${a.slug}`, 'title', areaMetaTitle(a)], [`area ${a.slug}`, 'description', areaDescription(a)])
  if (areaMetaTitle(a).length >= 60) fail.push(`area ${a.slug}: title is ${areaMetaTitle(a).length} characters`)
  if (areaDescription(a).length > 165) fail.push(`area ${a.slug}: description is ${areaDescription(a).length} characters`)
}

// 3 and 4. Dashes and the corrections the facts file made.
const BANNED = [
  [/how pupils learn about online safety/i, 'the toolkit\'s SEND line used as a general line (facts C, correction)'],
  [/must teach|must be taught|required to teach/i, 'RSHE is "must have regard", never "must teach" (facts E2)'],
  [/\bban\b[^.]*\b(is|became|now) (law|in force)/i, 'the under 16 ban is announced, not law (facts F)'],
  [/\bMarch\b/, 'the ban starts on 26 May 2027 (facts F5); March was only ever press reporting'],
  [/downgrad/i, 'Ofsted makes no comparison with the old grades'],
  [/\b(outstanding|inadequate|requires improvement)\b/i, 'no old grade words on these pages'],
]
for (const [at, field, text] of copy) {
  const d = text.match(DASH)
  if (d) fail.push(`${at} ${field}: a dash ("${d[0]}")`)
  for (const [re, why] of BANNED) if (re.test(text)) fail.push(`${at} ${field}: ${why}`)
}

// 6. Guides and their folders.
const CHECK = 'schools/app/check'
for (const g of CHECKER_GUIDES) {
  const page = join(CHECK, g.slug, 'page.tsx')
  if (!existsSync(join(ROOT, page))) fail.push(`guide ${g.slug}: no ${page}`)
  else if (!read(page).includes(`guideBySlug('${g.slug}')`)) fail.push(`${page}: does not render guide '${g.slug}'`)
}
for (const dir of readdirSync(join(ROOT, CHECK), { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const page = join(CHECK, dir.name, 'page.tsx')
  if (existsSync(join(ROOT, page)) && read(page).includes('GuidePage') && !CHECKER_GUIDES.some(g => g.slug === dir.name)) {
    fail.push(`${page}: renders a guide that is not in CHECKER_GUIDES`)
  }
}

// 7. The five areas.
const names = CHECKER_AREAS.map(a => a.name)
if (JSON.stringify(names) !== JSON.stringify(CHECKER_REGION.localAuthorities)) fail.push(`CHECKER_AREAS (${names.join(', ')}) do not match CHECKER_REGION`)
const open = CHECKER_AREAS.reduce((n, a) => n + a.openSchools, 0)
const cards = CHECKER_AREAS.reduce((n, a) => n + a.reportCards, 0)
if (open !== 697) fail.push(`area open schools add to ${open}; facts B1 says 697`)
if (cards !== 123) fail.push(`area report cards add to ${cards}; facts B2 says 123`)

// 8. Counts only on the area pages.
const areaCode = read('schools/app/check/area/[slug]/page.tsx').replace(/\/\/[^\n]*/g, '')
const reads = areaCode.match(/ofsted_inspections|school_latest_inspection|getLatestInspection|getSchool\b|searchSchools|\bInspection\b|outcome|areas\b/)
if (reads) fail.push(`area page: touches "${reads[0]}"; the area pages show counts only`)
const data = read('schools/lib/checker/data.ts')
const count = data.slice(data.indexOf('export async function countAreaSchools'))
if (!/\.select\('phase'\)/.test(count)) fail.push('countAreaSchools must select phase and nothing else')

// 9. The data gate.
const sitemap = read('schools/app/sitemap.ts')
if (!/CHECKER_GUIDES_LIVE\s*\?/.test(sitemap) || !sitemap.includes('checkerSeoPaths()')) fail.push('schools/app/sitemap.ts must list the guide and area paths behind CHECKER_GUIDES_LIVE')
if (!/robots:\s*CHECKER_GUIDES_LIVE\s*\?/.test(read('schools/app/check/GuideKit.tsx'))) fail.push('GuideKit.tsx: the index flag must read CHECKER_GUIDES_LIVE')

if (fail.length) {
  console.error(`check-schools-checker-seo FAILED (${fail.length})\n  ${fail.join('\n  ')}`)
  process.exit(1)
}
console.log(`check-schools-checker-seo ok: ${CHECKER_GUIDES.length} guides, ${CHECKER_AREAS.length} area pages, ${copy.length} lines of copy, every source and quote in the facts file, no dashes, gate in place.`)
