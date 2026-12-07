import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ageBands, bandLabel, firstSentence } from './age-bands'
import { AGE_RULES } from './age-rules'
import { APPS } from './apps'
import { AGES } from './types'

test('every app lays out every age page exactly once, in order', () => {
  for (const app of APPS) {
    const ages = ageBands(app).flatMap(b => b.ages)
    assert.deepEqual(ages, [...AGES], `${app.slug} bands cover ${ages.join(',')}`)
  }
})

test('every band has a label, and no band label carries a dash or a verdict', () => {
  for (const app of APPS) {
    for (const b of ageBands(app)) {
      assert.ok(b.label.length > 2, `${app.slug} has an empty band label`)
      assert.ok(b.range.length > 2, `${app.slug} ${b.label} has no range`)
      assert.doesNotMatch(`${b.label} ${b.range} ${b.line}`, /[‐-―]| - /, `${app.slug} ${b.label} carries a dash`)
      assert.doesNotMatch(b.label, /\b(safe|unsafe|dangerous)\b/i, `${app.slug} ${b.label} reads as a verdict`)
    }
  }
})

test('an app with age rules shows one band per rule, named from the rule', () => {
  for (const [slug, rules] of Object.entries(AGE_RULES)) {
    const app = APPS.find(a => a.slug === slug)
    assert.ok(app, `${slug} has rules but no entry`)
    const bands = ageBands(app)
    assert.equal(bands.length, rules.length)
    for (const b of bands) assert.ok(b.line.endsWith('.'), `${slug} ${b.label} line is not a sentence`)
  }
})

test('labels and first sentences', () => {
  assert.equal(bandLabel('a standard Roblox account'), 'Standard Roblox account')
  assert.equal(bandLabel('the PEGI 12 rating'), 'PEGI 12 rating')
  assert.equal(bandLabel('Roblox Kids'), 'Roblox Kids')
  assert.equal(firstSentence('At 9 it moves. Then more.'), 'At 9 it moves.')
  assert.equal(firstSentence('One line only'), 'One line only')
})
