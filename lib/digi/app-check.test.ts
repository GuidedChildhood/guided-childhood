import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inferAppCheck, ageInText, appCheckBlock } from './app-check'
import { APPS } from '../app-safety/apps'

test('an app asked about as a decision is found, by name or by what parents call it', () => {
  assert.equal(inferAppCheck('My child wants Roblox')?.slug, 'roblox')
  assert.equal(inferAppCheck('Should I let my 10 year old download TikTok?')?.slug, 'tiktok')
  assert.equal(inferAppCheck('can he have insta yet')?.slug, 'instagram')
  assert.equal(inferAppCheck('is fifa ok for a 9 year old')?.slug, 'ea-sports-fc')
  assert.equal(inferAppCheck('my son keeps asking for youtube kids')?.slug, 'youtube-kids')
})

test('a mention that is not a decision is not an app check', () => {
  assert.equal(inferAppCheck('She was on Roblox for three hours and melted down at dinner'), null)
  assert.equal(inferAppCheck('How do I get my son off the PlayStation at bedtime?'), null)
})

test('the age comes from the parent\'s words when they give one', () => {
  assert.equal(ageInText('My 9 year old wants Roblox'), 9)
  assert.equal(ageInText('my 12-year-old son'), 12)
  assert.equal(ageInText('she is 11 and wants snapchat'), 11)
  assert.equal(ageInText('my daughter wants TikTok'), null)
})

test('every guide app builds a block with its sources, its gaps, the shape and the link', () => {
  for (const app of APPS) {
    const b = appCheckBlock(app, { age: 10, ageBand: '8-10' })
    assert.match(b, /A stepped pathway/, app.slug)
    assert.match(b, /One line for your agreement/, app.slug)
    assert.match(b, /Never yes and never no/, app.slug)
    assert.ok(b.includes(`(/is-${app.slug}-safe)`), app.slug)
    assert.ok(b.includes(app.checked), app.slug)
    if (app.uncertain.length) assert.match(b, /never stated as fact/, app.slug)
    assert.doesNotMatch(b, /[—–]/, app.slug)
  }
})
