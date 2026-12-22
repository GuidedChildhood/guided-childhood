// A crisis line that has closed must not be given to a child or a parent.
//
// HOPELINE247 closed in September 2026. DiGi was corrected in November and a
// KS4 lesson was logged as still to do; it was found again on 22 December,
// still telling teachers to read the number to a class. A note in a log did not
// hold it, so this does. When a line closes, add it here.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const CLOSED = [{ name: 'Papyrus HOPELINE247', number: /0?800[ -]?068[ -]?4141/ }]
const WHERE = ['content/modules', 'content/standalone', 'app', 'components', 'lib', 'shared', 'schools', 'emails']
const SKIP = /node_modules|\.next|\.test\.ts$/
const files = []
const walk = p => {
  let s
  try { s = statSync(p) } catch { return }
  if (SKIP.test(p)) return
  if (s.isDirectory()) return readdirSync(p).forEach(f => walk(join(p, f)))
  if (/\.(json|tsx?|mjs|md|html)$/.test(p)) files.push(p)
}
WHERE.forEach(walk)

const bad = []
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n')
  lines.forEach((l, i) => CLOSED.forEach(c => { if (c.number.test(l)) bad.push(`${f}:${i + 1} gives ${c.name}, which has closed`) }))
}
if (files.length < 200) { console.error(`Only ${files.length} files read, so this proved nothing.`); process.exit(1) }
if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
console.log(`closed-helplines: ${files.length} files read, no closed line given.`)
