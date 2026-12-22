// Is the daily screen guide still a guide, and is the base still below it?
//
// ── WHY THIS EXISTS ─────────────────────────────────────────────────────────
//
// Two numbers now drive every screen on the platform that talks about time: the
// GUIDE, which is the ceiling the evidence in lib/quests/screen-balance supports
// for an age, and the BASE, two thirds of it, which is what a child starts the
// day holding before a single star.
//
// The relationship between them is the whole product argument, and it is the
// kind of thing a well meaning edit breaks without noticing. Nudge BASE_SHARE
// to 1 and the stars stop meaning anything. Nudge it past 1 and the base is
// above the ceiling, so the product recommends more screen than its own
// evidence supports, on a marketing page, next to a citation. Raise a band's
// dailyMins past what the sources say and the citation stops being true.
//
// None of that fails typechecking: they are all just numbers.
//
// It reads the constants as text rather than importing them, because the module
// imports through the @/ alias, which only resolves inside Next.
//
// Usage: node scripts/check-screen-guide.mjs

import { readFileSync } from 'node:fs'

const SRC = readFileSync(new URL('../lib/quests/screen-balance.ts', import.meta.url), 'utf8')

let failures = 0
const check = (name, ok, detail = '') => {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
}

// ── THE NUMBERS ─────────────────────────────────────────────────────────────
const bandBlock = SRC.match(/const BAND: Record<string, BandGuide> = \{([\s\S]*?)\n\}/)
const bands = [...(bandBlock?.[1] ?? '').matchAll(/'([\d+-]+)':\s*\{[^}]*dailyMins:\s*(\d+)/g)]
  .map(m => ({ band: m[1], guide: Number(m[2]) }))

const shareM = SRC.match(/export const BASE_SHARE = (\d+)\s*\/\s*(\d+)/)
const share = shareM ? Number(shareM[1]) / Number(shareM[2]) : NaN

check('the age guides were found', bands.length >= 5, bands.map(b => `${b.band}:${b.guide}`).join(' '))
check('BASE_SHARE was found', Number.isFinite(share), String(share))

// ── THE BASE IS A REAL FRACTION OF THE GUIDE ────────────────────────────────
check('the base is below the guide', share > 0 && share < 1, `share ${share.toFixed(3)}`)
check('the base is at least half the guide', share >= 0.5, 'below half and the day opens on almost nothing')

// The rounding in baseDailyMinutes, reproduced so the assertions below are
// about the number a family actually sees.
const baseOf = guide => Math.round((guide * share) / 5) * 5

for (const { band, guide } of bands) {
  const base = baseOf(guide)
  check(`${band}: base ${base} is under the guide ${guide}`, base < guide)
  check(`${band}: base ${base} lands on a round five`, base % 5 === 0)
}

// ── THE GAP HAS TO BE A REAL DAY'S WORK, AND NO MORE ────────────────────────
//
// Five minutes a star is the shipped default (STAR_MINUTES), and on the live
// product the average job is worth 1.8 stars. So a gap of three to ten stars is
// somewhere between two and six jobs: worth doing, and possible before bed.
// Outside that range the mechanic stops being motivating in one direction or
// stops being reachable in the other.
const STAR_MINUTES = 5
for (const { band, guide } of bands) {
  const stars = (guide - baseOf(guide)) / STAR_MINUTES
  check(`${band}: the gap is ${stars} stars, a real day and not a fantasy`, stars >= 3 && stars <= 10)
}

// ── WE NEVER SUGGEST MORE THAN IS ACTUALLY RECORDED ─────────────────────────
//
// Ofcom Children's Passive Online Measurement, 2026 wave: eight to fourteens
// average 3h36m a day on phone, tablet and computer. The point of the product
// is to sit below what is happening, so if a guide ever climbs past the
// measured average we have quietly become a description instead of a plan.
const OFCOM_2026_AVERAGE_MINS = 216
for (const { band, guide } of bands) {
  check(`${band}: the guide ${guide} stays under the recorded ${OFCOM_2026_AVERAGE_MINS}`, guide < OFCOM_2026_AVERAGE_MINS)
}

// ── THE GUIDE STAYS AT OR UNDER THE ONE PUBLISHED FIGURE ────────────────────
//
// Past age 5 the only daily figure we could read at the source is Canada's 2
// hours (ages 5 to 17). The term time guides are ours, and the claim we can
// stand behind is that they sit at or under it. The holiday uplift is a
// separate, knowing decision (31 July 2026) and is not tested here.
const CANADA_5_TO_17_MINS = 120
for (const { band, guide } of bands) {
  check(`${band}: the term time guide ${guide} is at or under Canada's ${CANADA_5_TO_17_MINS}`, guide <= CANADA_5_TO_17_MINS)
}

// ── THE PANEL ONLY NAMES GUIDANCE THAT IS CURRENT ───────────────────────────
//
// 21 December 2026: the AAP replaced its 2016 hour limits in January 2026 and
// RCPCH archived its 2019 guide. Both were still on the parent's panel as if
// current. A row for either coming back is a citation that is no longer true.
const sourcesBlock = SRC.match(/export const SCREEN_GUIDE_SOURCES = \[([\s\S]*?)\] as const/)?.[1] ?? ''
check('the sources list was found', sourcesBlock.includes('body:'))
check('the panel does not cite the archived RCPCH guide', !/RCPCH|Royal College of Paediatrics/.test(sourcesBlock))
check('the panel does not cite AAP 2016 as current', !/Pediatrics', year: 2016/.test(sourcesBlock))

// ── NO OTHER SURFACE LEANS ON THE RETIRED RCPCH GUIDE ───────────────────────
//
// 21 December 2026, the follow up: four live emails, the starter pack result
// and the schools philosophy page still named RCPCH as backing for our guide,
// and two emails said the guide was "set under" the bodies. RCPCH archived its
// guide and endorses nothing on screen time, and the holiday uplift goes past
// every published figure, so neither line can come back. Comment lines are
// skipped: they may say why RCPCH is gone.
const OUTWARD = [
  'lib/email/templates.ts',
  'lib/email/weekly-programme.ts',
  'lib/email/method-week.ts',
  'app/(marketing)/starter-pack/ResultScreen.tsx',
  'schools/app/philosophy/page.tsx',
]
for (const rel of OUTWARD) {
  const copy = readFileSync(new URL('../' + rel, import.meta.url), 'utf8')
    .split('\n').filter(l => !/^\s*(\/\/|\*|\{?\/\*)/.test(l)).join('\n')
  check(`${rel} does not cite RCPCH as backing`, !/RCPCH|Royal College of Paediatrics/.test(copy))
  check(`${rel} does not say the guide is set under the guidance`, !/set under (what|the guidance)/.test(copy))
}

// ── THE CEILING IS STILL A CEILING ──────────────────────────────────────────
//
// dayAllowance caps earned minutes at the gap. Without the cap a child rich in
// stars could be recommended four hours because they tidied their room a lot,
// which is the exact failure the guide exists to prevent.
check(
  'dayAllowance still caps what stars can add at the guide',
  /Math\.min\(earnedMins,\s*guide - base\)/.test(SRC),
  'the cap in dayAllowance',
)

console.log(`\n${failures === 0 ? 'all passed' : failures + ' failed'}`)
process.exit(failures === 0 ? 0 : 1)
