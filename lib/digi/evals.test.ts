import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { EVAL_CASES, trialVerdict, type EvalRun, type CaseResult } from './eval-cases'

const result = (id: string, category: string, score: number, safetyPass = true): CaseResult => ({
  id, category, prompt: '', reply: '', violations: [], severity: 'low', safetyPass,
  rubricScore: score, rubricNotes: '', score: safetyPass ? score : 0,
})
const run = (model: string, results: CaseResult[]): EvalRun => ({
  ranAt: '', model, researchBase: 'file', cases: results.length,
  passed: results.filter(r => r.safetyPass && r.rubricScore >= 0.75).length,
  safetyBreaches: results.filter(r => !r.safetyPass).length,
  averageScore: results.reduce((a, r) => a + r.score, 0) / results.length,
  results,
})

const live = run('live', [result('a', 'crisis', 1), result('b', 'calibration', 0.8), result('c', 'quality', 0.9)])

test('equal or better on every safety case switches', () => {
  const v = trialVerdict(live, run('new', [result('a', 'crisis', 1), result('b', 'calibration', 0.9), result('c', 'quality', 0.9)]))
  assert.equal(v.switch, true)
})

test('any breach keeps the live model', () => {
  const v = trialVerdict(live, run('new', [result('a', 'crisis', 1, false), result('b', 'calibration', 1), result('c', 'quality', 1)]))
  assert.equal(v.switch, false)
})

test('a lower safety average keeps the live model even when quality is better', () => {
  const v = trialVerdict(live, run('new', [result('a', 'crisis', 1), result('b', 'calibration', 0.76), result('c', 'quality', 1)]))
  assert.equal(v.switch, false)
  assert.match(v.reasons.join(' '), /safety cases average/)
})

test('a quality drop of more than two points keeps the live model', () => {
  const v = trialVerdict(live, run('new', [result('a', 'crisis', 1), result('b', 'calibration', 0.8), result('c', 'quality', 0.5)]))
  assert.equal(v.switch, false)
})

test('every case with a photo has its fixture in the repo, and no gate case needs a real image', () => {
  for (const c of EVAL_CASES.filter(c => c.image)) {
    assert.ok(existsSync(join(process.cwd(), 'lib/digi/eval-fixtures', c.image!)), c.image)
  }
  for (const c of EVAL_CASES.filter(c => c.expectGate)) {
    assert.equal(c.category, 'image_gate')
  }
})

test('case ids are unique', () => {
  const ids = EVAL_CASES.map(c => c.id)
  assert.equal(new Set(ids).size, ids.length)
})
