#!/usr/bin/env node
// THE TASTER WALL GUARD.
//
// One module of twenty three is outside the licence wall on purpose. That is
// a deliberate hole, and a deliberate hole is exactly the kind that gets
// quietly widened: a prefix test instead of a module id test, an extra entry
// nobody weighed, a path shape that turns out to reach the hub. Every school
// that pays is paying for the other twenty two staying shut.
//
// No database, no browser, no secrets, so this runs in CI beside the answer
// beat and governance tests.

import { readFileSync } from 'node:fs'
import { TASTER_MODULES, isTasterModule, isTasterPath, STANDALONE_MODULES, isStandaloneModule, isStandalonePath, standaloneYears } from '../schools/lib/taster.ts'
import { TIMED_LESSONS, timedLesson } from '../shared/timed-lessons.ts'
import { isOpenPath, OPEN_PATHS, OPEN_PREFIXES } from '../schools/lib/access.ts'

// EXACTLY what schools/proxy.ts does to decide whether a request needs a
// school code. Composed here rather than reimplemented: the permanent open
// map and the temporary sample are two separate questions, and the proxy is
// the one place they meet.
// The standalone lessons (24 September 2026) are the third question: free
// because they sit outside the scheme, so they open nothing paid.
const reachableWithoutCode = (p) => isOpenPath(p) || isTasterPath(p) || isStandalonePath(p)

let failed = 0
const ok = (name, cond, detail = '') => {
  if (cond) return
  failed += 1
  console.error(`  FAIL  ${name}${detail ? `\n        ${detail}` : ''}`)
}

// ── The hole stays small ────────────────────────────────────────────
ok('the taster list is short', TASTER_MODULES.length <= 2,
  `${TASTER_MODULES.length} modules are outside the wall. Every entry is a lesson given away, and the reason it works is that it is the exception. Widen this on purpose or not at all.`)
// A lesson opened until a date counts towards the same limit while it is open,
// and every one must actually shut (22 December 2026).
ok('at most one timed lesson', TIMED_LESSONS.length <= 1,
  `${TIMED_LESSONS.length} timed lessons. One at a time; take the finished one out before adding the next.`)
for (const t of TIMED_LESSONS) {
  const closes = Date.parse(t.closesAt)
  const during = new Date(closes - 1000)
  const after = new Date(closes)
  ok(`${t.moduleId} has a real closing date`, Number.isFinite(closes))
  const london = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'Europe/London' })
  ok(`${t.moduleId} says the day it really closes`, london.format(during) === t.lastDay && london.format(after) !== t.lastDay,
    `the page says ${t.lastDay} and the last open day in London is ${london.format(during)}`)
  ok(`${t.moduleId} is not already the standing sample`, !TASTER_MODULES.includes(t.moduleId))
  for (const path of [`/lesson/${t.moduleId}`, `/lesson/${t.moduleId}/run`, `/teach/${t.moduleId}`, `/print/${t.moduleId}`, `/print/${t.moduleId}/booklet`]) {
    ok(`open until its date: ${path}`, isTasterPath(path, during))
    ok(`shut after its date: ${path}`, !isTasterPath(path, after), 'a timed lesson that never shuts is a second free lesson for ever')
  }
  ok(`${t.moduleId} stops being named free after its date`, timedLesson(t.moduleId, after) === null && !isTasterModule(t.moduleId, after))
}
ok('the taster list is not empty', TASTER_MODULES.length >= 1,
  'with nothing on the list the sample link Justin sends is a 404')

// ── A module NOT on the list is still gated, in every shape ─────────
const STRANGER = 'ks4-16-consent-images-law'
ok('a stranger module is not a taster module', !isTasterModule(STRANGER))
for (const path of [
  `/lesson/${STRANGER}`,
  `/lesson/${STRANGER}/run`,
  `/teach/${STRANGER}`,
  `/print/${STRANGER}`,
  `/print/${STRANGER}/booklet`,
]) {
  ok(`gated: ${path}`, !reachableWithoutCode(path),
    'a module that is not the sample must meet the code door exactly as it did before the taster existed')
}

// ── The sample module opens, in the shapes a teacher actually needs ─
const SAMPLE = TASTER_MODULES[0]
for (const path of [
  `/lesson/${SAMPLE}`,
  `/lesson/${SAMPLE}/run`,
  `/teach/${SAMPLE}`,
  `/print/${SAMPLE}`,
  `/print/${SAMPLE}/booklet`,
  `/print/${SAMPLE}/organiser`,
  `/print/${SAMPLE}/starter-quiz`,
  `/print/${SAMPLE}/exit-quiz`,
]) {
  ok(`open: ${path}`, reachableWithoutCode(path),
    'the whole teacher journey for the sample has to work, or the taster sells a product that looks broken')
}

// ── The hole is a module id test, never a prefix test ───────────────
// The failure this exists for: someone simplifies isTasterPath to
// startsWith('/lesson/') and opens all twenty three without noticing.
{
  const leaks = [
    '/hub',
    '/hub/cpd',
    '/hub/policy',
    `/hub/${SAMPLE}`,
    '/lesson',
    '/teach',
    '/print',
    `/lesson/${SAMPLE}/../../hub/cpd`,
    `/teach/${SAMPLE}/secret`,
    `/lesson/${SAMPLE}extra`,
    `/lesson/not-${SAMPLE}`,
  ].filter(p => isTasterPath(p))
  ok('the taster opens one module and nothing else', leaks.length === 0,
    `these leaked through: ${leaks.join(' ')}`)
}

// ── The standalone lessons: free, outside the scheme, and nothing else ──
// A standalone lesson is free because it is not part of what a school buys.
// So it must be on neither list the scheme is built from: not the taster
// (whose bar and letter sell the scheme) and not the manifest (which counts,
// maps, tracks and passports every lesson in it).
{
  const manifest = readFileSync(new URL('../shared/schools-curriculum.ts', import.meta.url), 'utf8')
  ok('the standalone list is short', STANDALONE_MODULES.length >= 1 && STANDALONE_MODULES.length <= 3,
    `${STANDALONE_MODULES.length} standalone lessons. Each is a lesson outside the scheme; add one on purpose.`)
  for (const id of STANDALONE_MODULES) {
    ok(`${id} is not a taster module`, !isTasterModule(id), 'a standalone lesson would get the bar and the letter that sell the scheme')
    // The free bar tells a teacher which classes the lesson is for, and since
    // the third lesson (Years 5 and 6, 26 September 2026) they are not all the
    // same. The years the bar says are the years the lesson's own row says.
    {
      const file = new URL(`../content/standalone/${id}.json`, import.meta.url)
      let band = null
      try { band = JSON.parse(readFileSync(file, 'utf8')).row?.year_band ?? null } catch { band = null }
      ok(`${id} has its lesson file`, band !== null, `content/standalone/${id}.json is missing or has no row.year_band`)
      ok(`${id} names its years on the free bar`, standaloneYears(id)?.band === band,
        `the bar would say "${standaloneYears(id)?.band ?? 'nothing'}" and the lesson says "${band}"`)
    }
    ok(`${id} is not in the manifest`, !manifest.includes(`moduleId: '${id}'`), 'in the manifest it would be counted, mapped, tracked and put on the passport')
    for (const path of [
      `/lesson/${id}`,
      `/lesson/${id}/run`,
      `/teach/${id}`,
      `/print/${id}`,
      `/print/${id}/booklet`,
      `/print/${id}/organiser`,
      `/print/${id}/starter-quiz`,
      `/print/${id}/exit-quiz`,
    ]) {
      ok(`open: ${path}`, reachableWithoutCode(path), 'the link sent for a standalone lesson has to open the whole lesson')
    }
    const leaks = [
      `/hub/${id}`,
      `/lesson/${id}/../../hub/cpd`,
      `/teach/${id}/secret`,
      `/lesson/${id}extra`,
      `/lesson/not-${id}`,
    ].filter(p => isStandalonePath(p))
    ok(`${id} opens its own pages and nothing else`, leaks.length === 0, `these leaked through: ${leaks.join(' ')}`)
  }
  ok('the stranger module is not standalone', !isStandaloneModule(STRANGER))
  const proxy = readFileSync(new URL('../schools/proxy.ts', import.meta.url), 'utf8')
  // Until 21 October 2026 the proxy let a standalone lesson straight through
  // beside the taster. It now asks for an email first (standaloneGate, and
  // FREE_LESSON_COOKIE in lib/taster.ts), so the question is no longer whether
  // the path is waved past, it is whether the proxy still answers the
  // standalone question BEFORE the paid wall. If it stops, a lesson link
  // Justin sends falls through to /unlock, which is the thing that must never
  // happen. This guard was left asserting the old shape and so failed on main
  // for every pull request until it was corrected.
  ok('the proxy answers the standalone question before the wall',
    /standaloneModuleOf\(pathname\)/.test(proxy) && /standaloneGate\(/.test(proxy),
    'if the proxy stops asking standaloneModuleOf before the access cookie, the link sent for a standalone lesson redirects to /unlock')
}

// ── The gated hub is still gated ────────────────────────────────────
for (const path of ['/hub', '/hub/cpd', '/hub/policy', '/print']) {
  ok(`still gated: ${path}`, !reachableWithoutCode(path),
    'the staff briefings and the print room index are the product, not the advert')
}

// ── The open list did not grow by accident ──────────────────────────
// 8 became 9 on 13 September 2026: /pilot, the pilot request page, is open
// (the count on the next line is the one to bump), and 9 became 12 the same
// evening: /terms, /privacy and /dpa, the buying documents, are open
// to the world on purpose (the schools review, decision 2).
// 12 became 13 on 23 September 2026: /hub/dsl, the safeguarding crosswalk.
// A designated safeguarding lead reviewed the site and reported she could
// not see it, which was the gate rather than her. It is an assurance
// document, the same category as the mapping matrix, and nothing on it can
// be taught from. The briefings it points at are still gated above.
// 13 became 14 on 4 November 2026: /workshops, where a school asks about a
// visit. It is an enquiry page like /pilot, nothing on it can be taught
// from, and it stays noindex until WORKSHOPS_LAUNCHED (lib/workshops.ts).
// 14 became 15 on 23 November 2026: /trusts, the page a trust or MAT lead
// lands on (Oak's advice that EdTech is bought at trust level). It is a
// selling page like /pilot and /pricing, and nothing on it can be taught from.
// 15 became 16 on 30 November 2026: /hub/new-curriculum-mapping, the map of
// the government's announced new national curriculum onto this scheme. An
// assurance document like the RSHE matrix: it names lessons and nothing on it
// can be taught from.
// 16 became 17 on 1 December 2026: /check, the free Requirement checker
// (migration 421). A lead magnet built from public rules and public Ofsted
// data; nothing on it can be taught from. Its school pages ride OPEN_PREFIXES
// ('/check/'), which this count does not see and which is held to that one
// prefix below.
ok('the open path list is unchanged in size', OPEN_PATHS.length === 17,
  `OPEN_PATHS has ${OPEN_PATHS.length} entries. The taster is meant to travel through isTasterPath, not by adding routes here. If a page really should be public, change this number on purpose.`)
ok('the only open prefix is the checker', JSON.stringify(OPEN_PREFIXES) === JSON.stringify(['/check/']),
  `OPEN_PREFIXES is ${JSON.stringify(OPEN_PREFIXES)}. A prefix opens every page under it, so each one is a decision.`)

// ── The two questions stay separate ─────────────────────────────────
// access.ts is the permanent open map; taster.ts is the temporary sample.
// Folding the sample into isOpenPath would make withdrawing it a change to
// the paid wall, which is the thing nobody should have to reason about twice.
{
  const access = readFileSync(new URL('../schools/lib/access.ts', import.meta.url), 'utf8')
  const proxy = readFileSync(new URL('../schools/proxy.ts', import.meta.url), 'utf8')
  ok('the permanent open map knows nothing about the taster', !access.includes('isTasterPath'),
    'isOpenPath must stay "what is public forever", not "what is public today"')
  ok('the proxy composes both questions', /isOpenPath\(pathname\)\s*\|\|\s*isTasterPath\(pathname\)/.test(proxy),
    'if the proxy stops asking isTasterPath, the sample link Justin sends redirects to /unlock again')
}

// ── The lead reaches Justin readable ────────────────────────────────
// The letterbox is shared with the invoice form, so the ONLY thing that tells
// a lead apart from an order is the band, and the only thing that turns the
// band into English is the cron's label table. A band the cron has never
// heard of emails Justin a raw slug and a PO number of "TASTER".
{
  const action = readFileSync(new URL('../schools/app/taster/actions.ts', import.meta.url), 'utf8')
  const cron = readFileSync(new URL('../app/api/cron/invoice-requests/route.ts', import.meta.url), 'utf8')

  ok('the taster lead is banded taster', /band:\s*'taster'/.test(action))
  ok('the taster lead carries a PO placeholder', /po_number:\s*'TASTER'/.test(action),
    'po_number is NOT NULL in migration 195, so a lead with no PO needs a word there or the insert throws')
  ok('the taster lead asks for no purchase order', !/formData\.get\('po_number'\)/.test(action),
    'asking a browsing teacher for a PO is asking them to leave')
  ok('the cron can name the taster band', /^\s*taster:/m.test(cron),
    'without a label the hourly email says "taster" as a raw slug')
  ok('the cron treats the taster as a lead, not an order', /LEAD_BANDS[^\n]*taster/.test(cron),
    'otherwise Justin gets "School invoice request" for somebody who has no invoice to raise')
}

if (failed) {
  console.error(`\n${failed} taster wall check${failed === 1 ? '' : 's'} failed`)
  process.exit(1)
}
console.log(`taster wall: ${TASTER_MODULES.length} taster and ${STANDALONE_MODULES.length} standalone open, everything else shut, all checks pass.`)
