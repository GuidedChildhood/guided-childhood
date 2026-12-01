import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseMi, checkMiHeader, miDate, MI_HEADER, MiHeaderError } from './ofsted-mi'
import { parseCsv } from './csv'

const FILE = new URL('../../data/schools-checker/ofsted-mi-latest-2026-10-31-five-las.csv', import.meta.url)
const LAS = ['North Somerset', 'Bristol', 'Bath and North East Somerset', 'Somerset', 'South Gloucestershire']

test('the csv reader handles quotes, commas, newlines and a byte order mark', () => {
  assert.deepEqual(parseCsv('\ufeffa,b\n"x, y","he said ""hi""\nthen"\n'), [['a', 'b'], ['x, y', 'he said "hi"\nthen']])
})

test('the header check fails closed on a renamed, missing or moved column', () => {
  assert.doesNotThrow(() => checkMiHeader([...MI_HEADER]))
  const renamed: string[] = [...MI_HEADER]; renamed[38] = 'Inclusion (new)'
  assert.throws(() => checkMiHeader(renamed), MiHeaderError)
  assert.throws(() => checkMiHeader(MI_HEADER.slice(1)), MiHeaderError)
  const moved: string[] = [...MI_HEADER]; [moved[38], moved[39]] = [moved[39], moved[38]]
  assert.throws(() => checkMiHeader(moved), MiHeaderError)
})

test('dates are read as dd/mm/yyyy and NULL is nothing', () => {
  assert.equal(miDate('03/03/2026'), '2026-03-03')
  assert.equal(miDate('NULL'), null)
  assert.throws(() => miDate('2026-03-03'), MiHeaderError)
})

test('the real file: 697 schools, both frameworks, no old grade kept', () => {
  const { directory, inspections } = parseMi(readFileSync(FILE, 'utf8'), { localAuthorities: LAS })
  assert.equal(directory.length, 697)
  const rc = inspections.filter(i => i.framework === 'report_card')
  assert.equal(rc.length, 123)
  // Every report card has its safeguarding outcome first, in Ofsted's words.
  for (const i of rc) assert.equal(i.areas[0]?.area, 'Safeguarding standards')
  // The previous framework keeps date, type and link, and no areas at all.
  for (const i of inspections.filter(x => x.framework === 'previous')) assert.deepEqual(i.areas, [])
  // One report card is about the school before it became an academy.
  assert.equal(rc.filter(i => i.relates_to_current_urn === false).length, 1)
  // Nothing outside the launch region.
  assert.ok(directory.every(d => LAS.includes(d.la_name)))
  // Never a grade word from the old framework anywhere in what is kept.
  assert.ok(!/Outstanding|Requires improvement|Inadequate|remains Good/.test(JSON.stringify(inspections)))
})
