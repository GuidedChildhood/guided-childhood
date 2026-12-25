import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { readSession, group } from './find-waste.mjs'
import { decide } from './decide.mjs'
import { firstAsk, gaps } from './find-gaps.mjs'
import { check } from './check-list.mjs'
const here = path.dirname(new URL(import.meta.url).pathname), tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'loop-'))
const T = Date.now(), at = m => new Date(T + m * 6e4).toISOString(), u = { input_tokens: 100, output_tokens: 10, cache_read_input_tokens: 1000, cache_creation_input_tokens: 0 }
const as = (id, m, content) => ({ type: 'assistant', timestamp: at(m), message: { id, model: 'x', usage: u, content } }), read = (id, f) => ({ type: 'tool_use', id, name: 'Read', input: { file_path: f } })
const log = [{ type: 'user', timestamp: at(0), message: { content: 'go' } }, as('m1', 1, [{ type: 'tool_use', id: 't1', name: 'Skill', input: { skill: 'making-carousels' } }]), as('m1', 1, [read('t2', '/a.md')]), { type: 'user', timestamp: at(2), message: { content: [{ type: 'tool_result', tool_use_id: 't2', content: 'x'.repeat(30000) }] } }, as('m2', 3, [read('t3', '/a.md')]), { type: 'user', timestamp: at(4), message: { content: [{ type: 'tool_result', tool_use_id: 't3', is_error: true, content: 'no' }] } }]
const write = (d, l) => { const f = path.join(d, 's.jsonl'); fs.writeFileSync(f, l.map(x => JSON.stringify(x)).join('\n') + '\n{"half'); return f }
test('counts each message once and finds the waste', async () => { const s = await readSession(write(tmp(), log)); assert.equal(s.turns, 2); assert.equal(s.cost, 2 * (100 + 100 + 50)); const [g] = group([s]); assert.equal(g.name, 'skill: making-carousels'); assert.equal(g.rereads, 1); assert.equal(g.failed, 1); assert.ok(g.big.Read > 30000); assert.equal(g.minutes, 2) })
test('a scheduled task is named by its first message only', async () => { const s = await readSession(write(tmp(), [{ type: 'user', timestamp: at(0), message: { content: '<scheduled-task name="news">' } }, as('m9', 1, [])])); assert.equal(group([s])[0].name, 'task: news') })
test('missing logs give a clear message', () => { const r = spawnSync('node', [path.join(here, 'find-waste.mjs'), '--root', '/nope'], { encoding: 'utf8' }); assert.equal(r.status, 1); assert.match(r.stderr, /No Claude Code logs/) })
const c = (n, o, w, j = 'tie', p = 3) => ({ name: n, old: { tokens: o, seconds: 100, passed: 3, checks: 3 }, new: { tokens: w, seconds: 60, passed: p, checks: 3 }, judge: j }), key = Object.fromEntries(['a', 'b', 'c'].map(k => [k, { A: 'old', B: 'new' }]))
test('keeps a cheaper equal version', () => assert.equal(decide({ cases: ['a', 'b', 'c'].map(n => c(n, 100, 60)) }, key).verdict, 'KEEP'))
test('rejects worse quality however cheap', () => { assert.equal(decide({ cases: [c('a', 100, 10, 'A'), c('b', 100, 10), c('c', 100, 10)] }, key).verdict, 'REJECT'); assert.equal(decide({ cases: [c('a', 100, 10, 'B', 2), c('b', 100, 10), c('c', 100, 10)] }, key).verdict, 'REJECT') })
test('rejects small savings, two cases and missing numbers', () => { assert.equal(decide({ cases: ['a', 'b', 'c'].map(n => c(n, 100, 95)) }, key).verdict, 'REJECT'); assert.equal(decide({ cases: [c('a', 100, 10)] }, key).verdict, 'REJECT'); assert.equal(decide({ cases: ['a', 'b', 'c'].map(n => c(n, 100, 0)) }, key).verdict, 'REJECT') })
test('blind pairs match their key', () => { const d = tmp(); for (const v of ['old', 'new']) for (const k of ['a', 'b']) { fs.mkdirSync(path.join(d, v, k), { recursive: true }); fs.writeFileSync(path.join(d, v, k, 'r.txt'), v) } execFileSync('node', [path.join(here, 'blind.mjs'), path.join(d, 'old'), path.join(d, 'new'), path.join(d, 'j')]); const k = JSON.parse(fs.readFileSync(path.join(d, 'j/key.json'))); for (const n of ['a', 'b']) for (const s of ['A', 'B']) assert.equal(fs.readFileSync(path.join(d, 'j', n, s, 'r.txt'), 'utf8'), k[n][s]) })
test('gaps: repeated jobs with no skill are grouped, jobs with a skill are ignored', async () => {
  const d = tmp(), s = (n, t, extra = []) => { const f = path.join(d, n); fs.writeFileSync(f, [{ type: 'user', message: { content: t } }, ...extra].map(x => JSON.stringify(x)).join('\n')); return firstAsk(f) }
  const used = [{ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Skill', input: { skill: 'x' } }] } }]
  const g = gaps([await s('1', 'reply to this etsy customer about a refund'), await s('2', 'etsy customer wants a refund, draft the reply'), await s('3', 'plan the school newsletter layout'), await s('4', 'etsy customer refund reply please', used), await s('5', '<scheduled-task name="desk">go'), await s('6', '<scheduled-task name="desk">go')])
  assert.deepEqual(g.map(x => x.count), [2, 2]); assert.ok(g.some(x => /etsy/.test(x.name))); assert.ok(g.some(x => x.name === 'Scheduled: desk'))
})
test('list check finds unlisted, missing and hard to find skills', () => {
  const d = tmp(), mk = (n, desc) => { fs.mkdirSync(path.join(d, n)); fs.writeFileSync(path.join(d, n, 'SKILL.md'), `---\nname: ${n}\ndescription: ${desc}\n---\n`) }
  mk('good-one', 'Does it. Use when asked.'); mk('lost-one', 'Does things: many')
  const r = check('| Job | Ready | good-one | This folder |\n| Job | Ready | gone-one | This folder |\n| Job | Build | later | This folder |', d).bad.join('\n')
  assert.ok(!/good-one/.test(r)); assert.match(r, /lost-one: installed but not/); assert.match(r, /lost-one: description never/); assert.match(r, /lost-one: colon/); assert.match(r, /gone-one: on the list/); assert.ok(!/later/.test(r))
})
test('list check warns when there are too many descriptions to fit, unless the room was raised', () => {
  const d = tmp(), rows = []; for (let i = 0; i < 12; i++) { const n = `skill-${i}`; fs.mkdirSync(path.join(d, n)); fs.writeFileSync(path.join(d, n, 'SKILL.md'), `---\nname: ${n}\ndescription: Use when ${'a'.repeat(800)}\n---\n`); rows.push(`| J | Ready | ${n} | This folder and GDC |`) }
  assert.match(check(rows.join('\n'), d).bad.join(), /skillListingBudgetFraction/); assert.deepEqual(check(rows.join('\n'), d, true).bad, [])
})
