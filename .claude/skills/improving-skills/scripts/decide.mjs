#!/usr/bin/env node
// The keep or reject rule, in code so nobody talks themselves into a worse skill: node decide.mjs results.json key.json
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const MIN_SAVING = 0.1 // runs of the same skill vary, so a smaller saving may be luck
export function decide(results, key) {
  const cs = results.cases || [], why = []
  if (cs.length < 3) return { verdict: 'REJECT', why: ['Needs at least three test cases'] }
  let oldWins = 0, newWins = 0
  for (const c of cs) {
    if (!key[c.name]) return { verdict: 'REJECT', why: [`No key for ${c.name}`] }
    for (const v of ['old', 'new']) if (!(c[v]?.tokens > 0 && c[v]?.seconds > 0 && c[v]?.checks > 0)) return { verdict: 'REJECT', why: [`${c.name}: ${v} numbers are missing`] }
    if (!['A', 'B', 'tie'].includes(c.judge)) return { verdict: 'REJECT', why: [`${c.name}: judge must be A, B or tie`] }
    if (c.new.passed / c.new.checks < c.old.passed / c.old.checks) why.push(`${c.name}: the new version passed fewer checks`)
    const w = key[c.name][c.judge]; if (w === 'old') oldWins++; if (w === 'new') newWins++
  }
  const sum = (v, k) => cs.reduce((a, c) => a + c[v][k], 0), saving = 1 - sum('new', 'tokens') / sum('old', 'tokens'), faster = 1 - sum('new', 'seconds') / sum('old', 'seconds')
  if (oldWins > newWins) why.push(`Judges preferred the old version, ${oldWins} to ${newWins}`)
  if (saving < MIN_SAVING) why.push(`Only ${(saving * 100).toFixed(0)}% cheaper, needs ${MIN_SAVING * 100}%`)
  return { verdict: why.length ? 'REJECT' : 'KEEP', why, saving, faster, oldWins, newWins }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[3]) { console.error('node decide.mjs results.json key.json'); process.exit(2) }
  let r; try { r = decide(...process.argv.slice(2, 4).map(f => JSON.parse(readFileSync(f, 'utf8')))) } catch (e) { console.error('Could not read the files: ' + e.message); process.exit(1) }
  console.log(r.verdict); for (const w of r.why) console.log('- ' + w)
  if (r.saving != null) console.log(`Tokens ${(r.saving * 100).toFixed(0)}% lower, time ${(r.faster * 100).toFixed(0)}% lower. Judges: new ${r.newWins}, old ${r.oldWins}.`)
}
