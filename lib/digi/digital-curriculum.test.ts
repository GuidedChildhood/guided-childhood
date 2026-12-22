import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { digitalCurriculumBlock, digitalTopicsFor, keyStagesFor, lookUpCurriculum, yearInText } from './digital-curriculum'
import { NC_DRAFT_DIGITAL } from './nc-draft-digital'
import { isExplainAsk, openAnswerShape } from './open-answer'

const block = (message: string, year: number | null = null, ageBand: string | null = '8-10') => digitalCurriculumBlock({ message, year, ageBand })

test('every draft line is word for word in the published data', () => {
  const data = JSON.parse(readFileSync('research/nc-dataset/descriptors.json', 'utf8')) as { descriptors: { id: string; text: string }[] }
  const byId = new Map(data.descriptors.map(d => [d.id, d.text]))
  assert.ok(NC_DRAFT_DIGITAL.length > 40)
  for (const l of NC_DRAFT_DIGITAL) assert.equal(l.text, byId.get(l.id), l.id)
})

test('AI at school gets the AI lines for that year, with the draft marked as a draft', () => {
  const b = block('What will my daughter learn about AI at school?', 4)
  assert.match(b, /Year 4/)
  assert.match(b, /ANSWER THAT FIRST/)
  assert.match(b, /DRAFT ONLY[^]*training data/)
  assert.match(b, /does not mention AI/)
  assert.doesNotMatch(b, /\[KS3/)
})

test('a secondary child gets the chatbot line that is in force', () => {
  assert.match(block('does school teach them about AI chatbots', 8, '11-13'), /by the end of secondary\] That AI chatbots are an example/)
})

test('a homework question never meets the law on sexual images, and a question about it does', () => {
  assert.doesNotMatch(block('My son uses ChatGPT for his homework', 8, '11-13'), /indecent|sexual/i)
  assert.match(block('My son uses ChatGPT for his homework', 8, '11-13'), /AI chatbots are an example/)
  assert.match(block('What does school teach about nudes?', 8, '11-13'), /indecent/)
})

test('a year in the message beats the child on file', () => {
  assert.match(block('What does Year 9 get taught about deepfakes at school?', 4), /Year 9/)
  assert.equal(yearInText('my 9 year old'), null)
  assert.equal(yearInText('she is in year 2'), 2)
})

test('AI at home gets a short aside, not a lecture', () => {
  const b = block('My son uses ChatGPT for his homework', 6)
  assert.match(b, /did not ask about school/)
  assert.ok((b.match(/^- \[/gm) ?? []).length <= 6)
})

test('everyday questions carry no curriculum at all', () => {
  for (const m of ['He melts down when the Switch goes off', 'She will not go to bed', 'school run is a nightmare', 'how do I help with times tables at school', 'We said no to TikTok']) assert.equal(block(m, 4), '', m)
})

test('a lower case ai in ordinary words is not AI', () => {
  assert.deepEqual(digitalTopicsFor('she said it was fair to wait'), [])
})

test('outside Years 1 to 11 nothing is claimed', () => {
  assert.deepEqual(keyStagesFor(12, '16+'), [])
  assert.match(lookUpCurriculum('AI', 12, null), /Years 1 to 11 only/)
  assert.match(lookUpCurriculum('knitting', 4, null), /did not match our map/)
})

test('a question to understand is open, a decision or a worry is not', () => {
  for (const m of ['How does ChatGPT actually come up with its answers?', 'What is a private server in a game?', "What's the difference between Discord and WhatsApp?", 'What does the algorithm do on YouTube?']) assert.equal(isExplainAsk(m), true, m)
  for (const m of ['Should I let her have Snapchat?', 'What do I do about Roblox?', 'Why is he so angry after Fortnite?', 'What is the right age for a phone?', 'How long should he be on his iPad?', 'Is Roblox safe for a 7 year old?', 'What is for dinner?', 'Can she use ChatGPT?']) assert.equal(isExplainAsk(m), false, m)
})

test('the open shape is off unless it is switched on', () => {
  const q = 'How does ChatGPT work?'
  assert.equal(openAnswerShape(q, false), '')
  assert.match(openAnswerShape(q, true), /The answer is the first sentence/)
})
