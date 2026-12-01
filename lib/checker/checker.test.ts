// Run: npm run checker-pdf-test
// The Requirement checker's parent side: the emailed PDF, the link tokens and
// the daily note window (lib/checker/*, migration 419).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PDFDocument } from 'pdf-lib'
import { buildRegister } from '../schools-data/register'
import { checkerToken, readCheckerToken } from './token'
import { buildChecklistPdf, pdfSafe } from './pdf'
import { isDigestWindow } from './drain'
import { checklistLetter, confirmLetter } from './letters'

const root = new URL('../../', import.meta.url)
const cfg = JSON.parse(readFileSync(new URL('config/schools-checker.json', root), 'utf8'))
const { rows } = buildRegister(
  readFileSync(new URL(cfg.register.csv, root), 'utf8'),
  JSON.parse(readFileSync(new URL(cfg.register.overrides, root), 'utf8')).rows,
  { today: '2026-12-01', allowedHosts: cfg.allowed_source_hosts },
)
const register = rows.filter(r => r.public)
const primary = { urn: 145265, name: 'Backwell Church of England Junior School', la_name: 'North Somerset', phase: 'Primary', establishment_type: 'Academy Converter', has_sixth_form: false, statutory_low_age: 7, statutory_high_age: 11 }

test('a confirm token opens nothing as a stop token, and a forged one opens nothing', () => {
  const id = '6f1c2a9e-3b4d-4e5f-8a7b-1c2d3e4f5a6b'
  const t = checkerToken(id, 'confirm')
  assert.equal(readCheckerToken(t, 'confirm'), id)
  assert.equal(readCheckerToken(t, 'stop'), null)
  assert.equal(readCheckerToken(`${id}.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`, 'confirm'), null)
  assert.equal(readCheckerToken('not-a-token', 'confirm'), null)
  assert.ok(!t.includes('@'))
})

test('the PDF builds for a primary, two to twelve pages, titled with the school', async () => {
  const bytes = await buildChecklistPdf(primary, register, new Date('2026-12-01T10:00:00Z'))
  const doc = await PDFDocument.load(bytes)
  assert.ok(doc.getPageCount() >= 2 && doc.getPageCount() <= 12, `pages: ${doc.getPageCount()}`)
  assert.match(doc.getTitle() ?? '', /Backwell Church of England Junior School/)
})

test('text is folded to what Helvetica can draw', () => {
  assert.equal(pdfSafe('\u201CDon\u2019t\u201D \u2014 said\u2026'), '"Don\'t", said...')
})

test('the daily note goes in the 07:00 London quarter hour only', () => {
  assert.equal(isDigestWindow(new Date('2026-12-01T07:05:00Z')), true)   // GMT in winter
  assert.equal(isDigestWindow(new Date('2026-12-01T07:20:00Z')), false)
  assert.equal(isDigestWindow(new Date('2026-07-01T06:05:00Z')), true)   // BST in summer
})

test('the letters carry no tracking and the confirm letter quotes the box', () => {
  const a = checklistLetter({ urn: 145265, school_name: 'Backwell Junior', wants_updates: true })
  assert.match(a.html, /\/check\/145265/)
  assert.ok(!/utm_|pixel|<img/.test(a.html))
  const c = confirmLetter('6f1c2a9e-3b4d-4e5f-8a7b-1c2d3e4f5a6b')
  assert.match(c.html, /About once a month at most/)
  assert.match(c.html, /\/api\/checker\/confirm\?t=6f1c2a9e/)
  for (const s of [a.html, c.html, a.subject, c.subject]) assert.ok(!/[—–]/.test(s))
})
