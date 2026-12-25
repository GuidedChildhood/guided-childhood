#!/usr/bin/env node
// Turns results.json into the owner's report, and refuses if any check is missing or unproven. node make-report.mjs results.json > report.md
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { CHECKS } from './checks.mjs'
const R = ['fail', 'advisory', 'pass', 'not checked']
export function report(d) {
  const bad = [], by = new Map((d.checks || []).map(c => [c.id, c]))
  if (by.size !== (d.checks || []).length) bad.push('A check number appears twice')
  if (!d.app || !d.date) bad.push('app and date are needed')
  CHECKS.forEach((n, i) => { const c = by.get(i + 1); if (!c) return bad.push(`${i + 1}. ${n}: no result`); if (!R.includes(c.result)) bad.push(`${i + 1}. ${n}: result must be ${R.join(', ')}`); if (!c.evidence?.trim()) bad.push(`${i + 1}. ${n}: no evidence`); if (['fail', 'advisory'].includes(c.result) && !c.fix?.trim()) bad.push(`${i + 1}. ${n}: no fix`) })
  if (bad.length) throw new Error(bad.join('\n'))
  const get = r => CHECKS.map((n, i) => ({ n, ...by.get(i + 1) })).filter(c => c.result === r), f = get('fail'), a = get('advisory'), p = get('pass'), x = get('not checked')
  const item = (c, i) => `${i + 1}. **${c.n}.** ${c.evidence}\n   **Fix:** ${c.fix}${c.effort ? ` (${c.effort})` : ''}`
  return `# App MOT: ${d.app}\n\n${d.date}${d.tester ? `, checked by ${d.tester}` : ''}\n\n**${f.length} to fix first, ${a.length} to plan, ${p.length} passed${x.length ? `, ${x.length} not checked` : ''}.**\n\n## Fix first\n\n${f.map(item).join('\n') || 'Nothing. That is unusual, and good.'}\n\n## Plan for the next month\n\n${a.map(item).join('\n') || 'Nothing.'}\n\n## Passed\n\n${p.map(c => `- ${c.n}`).join('\n') || '- None'}\n${x.length ? `\n## Not checked\n\n${x.map(c => `- ${c.n}: ${c.evidence}`).join('\n')}\n` : ''}\nThis covers 24 common faults. It is not a full penetration test or legal advice, and it cannot promise that nothing else is wrong.\n`
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) { console.error('node make-report.mjs results.json'); process.exit(2) }
  try { process.stdout.write(report(JSON.parse(readFileSync(process.argv[2], 'utf8')))) } catch (e) { console.error('Not ready:\n' + e.message); process.exit(1) }
}
