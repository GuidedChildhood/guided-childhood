#!/usr/bin/env node
// What one commenter has said before, and how we answered.
// Usage: node tools/comment-history.mjs <first name>
import { readFileSync } from 'node:fs'

const name = process.argv.slice(2).join(' ').trim().toLowerCase()
if (!name) {
  console.error('Usage: node tools/comment-history.mjs <first name>')
  process.exit(1)
}
// Instagram handles are never logged, so these lines are many different people.
if (name === 'ig commenter') {
  console.log('Instagram commenters are not named in the log, so there is no history to follow.')
  process.exit(0)
}

const log = new URL('../content/analytics/linkedin-comment-log.jsonl', import.meta.url)
const rows = readFileSync(log, 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .filter((row) => String(row.name).toLowerCase() === name)

if (!rows.length) console.log(`No earlier comments logged for ${name}.`)
for (const r of rows) {
  console.log(`${r.date} | ${r.post ?? 'not our post'} | ${r.role} | ${r.type}`)
  console.log(`  they said: ${r.point ?? 'not recorded'}`)
  console.log(`  our reply: ${r.reply ?? 'not recorded'}${r.repliedBack ? ' (they replied back)' : ''}`)
}
if (new Set(rows.map((r) => r.role)).size > 1) console.log('More than one role: check these are the same person.')
