// The Casebook's rules, held (plans/2026-12-15-digi-casebook-plan.md).

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CASEBOOK_DRAFTS } from './casebook-drafts'
import {
  casebookBlock, casebookOn, checkCaseText, draftsToSql, lexicalScore, rankLexical,
  toBand, words, MAX_CASES, SEED_START, SEED_END, type CasebookCase,
} from './casebook-rank'

const BANDS = ['4-7', '8-10', '11-13', '13-15', '16+']
const asCase = (slug: string): CasebookCase => {
  const d = CASEBOOK_DRAFTS.find(x => x.slug === slug)!
  return { slug: d.slug, ageBand: d.ageBand, situation: d.situation, reply: d.reply, why: d.why, tags: d.tags }
}
const all = CASEBOOK_DRAFTS.map(d => asCase(d.slug))

test('every draft keeps the rules: no dashes, no allow or deny, no figure from memory', () => {
  for (const d of CASEBOOK_DRAFTS) {
    for (const [field, text] of [['situation', d.situation], ['reply', d.reply], ['why', d.why]] as const) {
      const problem = field === 'situation' ? (/[‐-―−]/.test(text) ? 'dash' : null) : checkCaseText(text)
      assert.equal(problem, null, `${d.slug} ${field}: ${problem}`)
    }
  }
})

test('slugs are unique, bands are real, and every draft has a source and tags', () => {
  const slugs = new Set<string>()
  for (const d of CASEBOOK_DRAFTS) {
    assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug), `slug ${d.slug}`)
    assert.ok(!slugs.has(d.slug), `duplicate ${d.slug}`); slugs.add(d.slug)
    assert.ok(BANDS.includes(d.ageBand), `${d.slug} band`)
    assert.ok(d.sources.length > 0, `${d.slug} has no source`)
    assert.ok(d.tags.length >= 3, `${d.slug} needs tags for retrieval`)
  }
  assert.ok(CASEBOOK_DRAFTS.length >= 50, 'about sixty drafts, less the three safeguarding scenarios')
})

test('no draft claims research it does not cite', () => {
  // The library carries no citations, so research and official guidance need
  // a source beyond the scenario itself.
  for (const d of CASEBOOK_DRAFTS) {
    if (d.evidence === 'research' || d.evidence === 'official_guidance') {
      assert.ok(d.sources.some(s => !s.startsWith('digi/06-scenarios.md') && !s.startsWith('plans/')), `${d.slug} claims ${d.evidence} without a source`)
    }
  }
})

test('the safeguarding scenarios are not in the Casebook', () => {
  const froms = new Set(CASEBOOK_DRAFTS.map(d => d.from))
  for (const id of ['TR-05', 'WB-05', 'DV-05']) assert.ok(!froms.has(id), `${id} belongs to the incident route`)
})

test('every reply leads with the decision and gives the words to say', () => {
  for (const d of CASEBOOK_DRAFTS) {
    assert.ok(/\bSay\b|"/.test(d.reply), `${d.slug} has no words to say`)
    const firstPara = d.reply.split('\n\n')[0]
    assert.ok(firstPara.length <= 420, `${d.slug} opens with a wall`)
    assert.ok(d.reply.split(/\s+/).length <= 160, `${d.slug} is too long`)
  }
})

test('migration 434 holds exactly the drafts, so the two never drift', () => {
  const sql = readFileSync('supabase/migrations/434_digi_casebook.sql', 'utf8')
  const start = sql.indexOf(SEED_START)
  const end = sql.indexOf(SEED_END)
  assert.ok(start > 0 && end > start, 'seed markers present')
  const seed = sql.slice(start + SEED_START.length, end).trim()
  assert.equal(seed, draftsToSql(CASEBOOK_DRAFTS).trim(), 'regenerate the seed from lib/digi/casebook-drafts.ts')
  assert.ok(!/insert[^;]*'approved'/i.test(seed), 'nothing is seeded approved')
})

test('the switch is off unless DIGI_CASEBOOK is on', () => {
  assert.equal(casebookOn({}), false)
  assert.equal(casebookOn({ DIGI_CASEBOOK: 'off' }), false)
  assert.equal(casebookOn({ DIGI_CASEBOOK: 'true' }), false)
  assert.equal(casebookOn({ DIGI_CASEBOOK: 'on' }), true)
  assert.equal(casebookOn({ DIGI_CASEBOOK: ' ON ' }), true)
})

test('retrieval finds the near case and ignores the unrelated', () => {
  const bedtime = rankLexical('every night at bedtime it is just ten more minutes on the tablet and then a fight', all, toBand('4-7'))
  assert.equal(bedtime[0]?.slug, 'ten-more-minutes-loop')
  const invite = rankLexical('someone sent her a game invite and says they are in her class, should she accept', all, toBand('8-10'))
  assert.equal(invite[0]?.slug, 'game-invite-from-classmate')
  const money = rankLexical('found charges on my card for in game purchases', all, toBand('11-13'))
  assert.equal(money[0]?.slug, 'in-game-purchase-card')
  assert.deepEqual(rankLexical('what is the weather like tomorrow', all, null), [])
  assert.deepEqual(rankLexical('', all, null), [])
})

test('never more than two cases, and the age band only breaks ties', () => {
  const many = rankLexical('phone bedroom night sleep charging alarm bedtime late tablet gaming', all, null)
  assert.ok(many.length <= MAX_CASES)
  const c = asCase('ten-more-minutes-loop')
  const msg = 'ten more minutes at bedtime'
  assert.equal(lexicalScore(msg, c, toBand('4-7')) - lexicalScore(msg, c, toBand('13-15')), 1)
  assert.equal(lexicalScore('the weather', c, toBand('4-7')), 0, 'a band alone never makes a match')
})

test('the block says a case is an example, never a rule, and that safety wins', () => {
  assert.equal(casebookBlock([]), '')
  const block = casebookBlock([asCase('lied-about-tiktok')])
  assert.match(block, /never treat an example as a rule/i)
  assert.match(block, /crisis rule, the safeguarding route, the image rule/)
  assert.match(block, /Answer THIS parent/)
  assert.ok(block.includes(asCase('lied-about-tiktok').reply))
})

test('checkCaseText catches what an edit could slip in', () => {
  assert.equal(checkCaseText('Agree the plan together tonight.'), null)
  assert.match(checkCaseText('Do it now — tonight.')!, /dash/)
  assert.match(checkCaseText('A well-known rule.')!, /dash/)
  assert.match(checkCaseText('You should ban it until she is older.')!, /allow or deny/)
  assert.match(checkCaseText('Most children, 70% of them, do this.')!, /figure/)
  assert.match(checkCaseText('   ')!, /empty/)
})

test('words drops filler and folds plurals', () => {
  assert.deepEqual(words('The kids are gaming with friends'), ['gaming', 'friend'])
})
