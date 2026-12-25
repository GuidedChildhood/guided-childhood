#!/usr/bin/env node
// Checks that the master list and the installed skills agree, and that each skill can be found. node check-list.mjs <SKILLS.md> <skills-folder>
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const MAX_LINES = 500 // Anthropic's guide: longer files crowd out the task
const ROOM = 8000 // Claude Code gives the skill list 1% of its memory, about 8,000 characters on a 200,000 token model
export function check(listText, dir, raised = false) {
  const bad = [], ready = new Set(); let chars = 0
  for (const l of listText.split('\n')) { const c = l.split('|').map(x => x.trim()); if (c[2] === 'Ready' && c[4]?.startsWith('This folder')) ready.add(c[3]) }
  const have = fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'SKILL.md'))).map(d => d.name)
  for (const n of have) {
    const t = fs.readFileSync(path.join(dir, n, 'SKILL.md'), 'utf8'), d = t.match(/^description:\s*(.*)$/m)?.[1] || '', name = t.match(/^name:\s*(.*)$/m)?.[1]
    chars += n.length + d.length
    if (!ready.has(n)) bad.push(`${n}: installed but not on the list`)
    if (name !== n) bad.push(`${n}: name inside the file is "${name}"`)
    if (!/\buse (when|whenever|for|this|before|after|to)\b/i.test(d)) bad.push(`${n}: description never says when to use it`)
    if (d.length > 1024) bad.push(`${n}: description over 1,024 characters`)
    if (/: /.test(d) && !/^["']/.test(d)) bad.push(`${n}: colon in the description can stop it loading`)
    if (t.split('\n').length > MAX_LINES) bad.push(`${n}: over ${MAX_LINES} lines`)
  }
  if (chars > ROOM && !raised) bad.push(`Descriptions total ${chars} characters. Past about ${ROOM}, Claude Code can drop the least used ones. Set skillListingBudgetFraction to 0.05 in .claude/settings.json`)
  for (const n of ready) if (!have.includes(n)) bad.push(`${n}: on the list as ready but not installed`)
  return { have, bad }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , l, d] = process.argv; if (!l || !d || !fs.existsSync(l) || !fs.existsSync(d)) { console.error('node check-list.mjs <SKILLS.md> <skills-folder>'); process.exit(2) }
  const set = path.join(d, '..', 'settings.json'), r = check(fs.readFileSync(l, 'utf8'), d, fs.existsSync(set) && /skillListingBudgetFraction/.test(fs.readFileSync(set, 'utf8'))); console.log(r.bad.length ? r.bad.join('\n') : `All ${r.have.length} skills are on the list and easy to find.`); process.exit(r.bad.length ? 1 : 0)
}
