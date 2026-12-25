#!/usr/bin/env node
// Finds jobs done again and again with no skill, from the logs on this computer. Read only, no AI, no cost.
// node find-gaps.mjs [--days 60] [--root ~/.claude/projects] [--show]   (--show prints the start of each request)
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { pathToFileURL } from 'node:url'
const STOP = new Set('about after again also and any are been before build but can could did does done each fix for from get give going good have help here how into its just know let like look make more much need new not now off once one only our out over please read run same see should show some start sure tell than that the them then there these they this those today tool use using want was way week were what when where which will with work would yes you your'.split(' '))
export const words = t => new Set(t.replace(/<[^>]*>|https?:\S+|[\/~][\w.\/-]+/g, ' ').toLowerCase().match(/[a-z]{3,}/g)?.filter(w => !STOP.has(w)).slice(0, 40) || [])
export const alike = (a, b) => { const n = [...a].filter(x => b.has(x)).length; return n >= 2 ? n / Math.min(a.size, b.size) : 0 }
const SAME = 0.4 // share of the shorter request's words that must match. Lower lumps different jobs together

export async function firstAsk(file) {
  let ask = '', task = null, skill = false
  for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
    let o; try { o = JSON.parse(line) } catch { continue }
    const c = o.message?.content
    if (o.type === 'user' && !o.isMeta && !o.isSidechain && !ask) { const t = (typeof c === 'string' ? c : Array.isArray(c) ? c.filter(p => p.type === 'text').map(p => p.text).join(' ') : '').trim(); if (t) { task = t.match(/<scheduled-task name="([^"]+)"/)?.[1] || null; if (task || !t.startsWith('<')) ask = t } }
    if (o.type === 'assistant' && Array.isArray(c)) for (const p of c) if (p.type === 'tool_use' && (p.name === 'Skill' || /skills\/[^/]+\/SKILL\.md$/.test(p.input?.file_path || ''))) skill = true
  }
  return { ask, task, skill }
}
export function gaps(list) {
  const out = [], tasks = {}
  for (const s of list) {
    if (s.skill || !s.ask) continue
    if (s.task) { (tasks[s.task] ||= { name: `Scheduled: ${s.task}`, count: 0, asks: [] }).count++; continue }
    const w = words(s.ask); if (w.size < 2) continue
    let best, top = SAME; for (const g of out) { const a = alike(w, g.words); if (a >= top) { best = g; top = a } }
    if (best) { best.count++; best.asks.push(s.ask); for (const x of w) best.all[x] = (best.all[x] || 0) + 1 } else out.push({ words: w, count: 1, asks: [s.ask], all: Object.fromEntries([...w].map(x => [x, 1])) })
  }
  return [...Object.values(tasks), ...out.map(g => ({ name: Object.entries(g.all).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]).join(', '), count: g.count, asks: g.asks }))].filter(g => g.count > 1).sort((a, b) => b.count - a.count)
}
async function main() {
  const a = process.argv.slice(2), val = (k, d) => a.includes(k) ? a[a.indexOf(k) + 1] : d, days = Number(val('--days', 60)), root = val('--root', path.join(os.homedir(), '.claude', 'projects'))
  if (!(days > 0)) { console.error('--days needs a number above 0'); process.exit(2) }
  if (!fs.existsSync(root)) { console.error(`No Claude Code logs at ${root}. Run this on the computer where Claude Code runs, or pass --root.`); process.exit(1) }
  const all = []
  for (const f of fs.readdirSync(root, { recursive: true })) { const p = path.join(root, String(f)); if (!p.endsWith('.jsonl') || /subagents/.test(p)) continue; try { if (fs.statSync(p).mtimeMs >= Date.now() - days * 864e5) all.push(await firstAsk(p)) } catch (e) { console.error(`Skipped ${f}: ${e.message}`) } }
  const g = gaps(all), no = all.filter(s => s.ask && !s.skill).length
  console.log(`${all.length} sessions in ${days} days, ${no} used no skill. ${g.length} jobs came up more than once.\n`)
  for (const x of g.slice(0, 25)) { console.log(`${x.count} times: ${x.name}`); if (a.includes('--show')) for (const q of x.asks.slice(0, 3)) console.log(`   "${q.replace(/\s+/g, ' ').slice(0, 110)}"`) }
  console.log('\nThese are guesses from matching words. Check SKILLS.md before proposing a new skill.')
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
