#!/usr/bin/env node
// Finds skills and scheduled tasks that waste tokens, from the logs Claude Code already keeps. Read only, no AI, no cost.
// node find-waste.mjs [--days 14] [--root ~/.claude/projects] [--json]
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { pathToFileURL } from 'node:url'

// Relative API prices, so a cheap cached read is not counted like fresh text
const W = { input: 1, cw5m: 1.25, cw1h: 2, read: 0.1, output: 5 }
const BIG = 20000 // characters, about 5,000 tokens: larger than most answers need

export async function readSession(file, since = 0, seen = new Set()) {
  const s = { label: null, skills: new Set(), cost: 0, turns: 0, first: 0, last: 0, reads: {}, failed: 0, big: {}, tools: {} }
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })
  let sawUser = false
  for await (const line of rl) {
    let o; try { o = JSON.parse(line) } catch { continue } // a half-written last line is normal in a live session
    const ts = Date.parse(o.timestamp || 0) || 0; if (ts && ts < since) continue
    const parts = Array.isArray(o.message?.content) ? o.message.content : []
    if (o.type === 'user') {
      if (!sawUser) { sawUser = true; s.label = line.match(/<scheduled-task name=\\"([^\\"]+)\\"/)?.[1] || null }
      for (const p of parts) if (p.type === 'tool_result') {
        if (p.is_error) s.failed++
        const n = JSON.stringify(p.content ?? '').length, t = s.tools[p.tool_use_id]
        if (n > BIG && t) s.big[t] = Math.max(s.big[t] || 0, n)
      }
    }
    if (o.type !== 'assistant' || !o.message) continue
    for (const p of parts) if (p.type === 'tool_use') {
      s.tools[p.id] = p.name
      const f = p.input?.file_path || ''
      if (p.name === 'Skill' && p.input?.skill) s.skills.add(p.input.skill)
      if (p.name === 'Read') { const m = f.match(/skills\/([^/]+)\/SKILL\.md$/); if (m) s.skills.add(m[1]); const k = `${f}:${p.input.offset || 0}`; s.reads[k] = (s.reads[k] || 0) + 1 }
    }
    const u = o.message.usage
    if (!u || seen.has(o.message.id) || o.message.model === '<synthetic>') continue // one message spans several log lines
    seen.add(o.message.id)
    const h1 = u.cache_creation?.ephemeral_1h_input_tokens || 0, m5 = Math.max(0, (u.cache_creation_input_tokens || 0) - h1)
    s.cost += (u.input_tokens || 0) * W.input + m5 * W.cw5m + h1 * W.cw1h + (u.cache_read_input_tokens || 0) * W.read + (u.output_tokens || 0) * W.output
    s.turns++; if (ts) { s.first ||= ts; s.last = ts }
  }
  return s
}

export function group(sessions) {
  const g = {}
  for (const s of sessions) {
    if (!s.turns) continue
    const names = s.label ? [`task: ${s.label}`] : [...s.skills].map(x => `skill: ${x}`)
    for (const n of names.length ? names : ['no skill used']) {
      const r = g[n] ||= { name: n, runs: 0, cost: 0, minutes: 0, turns: 0, rereads: 0, failed: 0, big: {}, shared: 0 }
      r.runs++; r.cost += s.cost / Math.max(1, names.length); r.minutes += (s.last - s.first) / 6e4; r.turns += s.turns; r.failed += s.failed
      r.rereads += Object.values(s.reads).reduce((a, n) => a + n - 1, 0); if (names.length > 1) r.shared++
      for (const [t, c] of Object.entries(s.big)) r.big[t] = Math.max(r.big[t] || 0, c)
    }
  }
  return Object.values(g).sort((a, b) => b.cost - a.cost)
}

async function main() {
  const a = process.argv.slice(2), val = (k, d) => a.includes(k) ? a[a.indexOf(k) + 1] : d
  const days = Number(val('--days', 14)), root = val('--root', path.join(os.homedir(), '.claude', 'projects'))
  if (!(days > 0)) { console.error('--days needs a number above 0'); process.exit(2) }
  if (!fs.existsSync(root)) { console.error(`No Claude Code logs at ${root}. Run this on the computer where Claude Code runs, or pass --root.`); process.exit(1) }
  const since = Date.now() - days * 864e5, seen = new Set(), all = []
  for (const f of fs.readdirSync(root, { recursive: true })) {
    const p = path.join(root, String(f)); if (!p.endsWith('.jsonl')) continue
    try { if (fs.statSync(p).mtimeMs >= since) all.push(await readSession(p, since, seen)) } catch (e) { console.error(`Skipped ${f}: ${e.message}`) }
  }
  const rows = group(all)
  if (a.includes('--json')) return console.log(JSON.stringify(rows, null, 2))
  if (!rows.length) return console.log(`No runs in the last ${days} days.`)
  const k = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : Math.round(n / 1e3) + 'k'
  console.log(`Last ${days} days, most expensive first. Cost is in weighted tokens.\n`)
  for (const r of rows.slice(0, 15)) {
    console.log(`${r.name}\n  ${r.runs} runs, ${k(r.cost)} total, ${k(r.cost / r.runs)} a run, ${(r.minutes / r.runs).toFixed(0)} min a run`)
    const w = []; if (r.rereads) w.push(`${r.rereads} repeat file reads`); if (r.failed) w.push(`${r.failed} failed steps`); for (const [t, c] of Object.entries(r.big).sort((x, y) => y[1] - x[1]).slice(0, 2)) w.push(`${t} returned ${k(c)} characters`)
    if (w.length) console.log(`  Look at: ${w.join('; ')}`)
    if (r.shared) console.log(`  ${r.shared} of these used other skills too, so the cost is split evenly and only a guide`)
  }
  console.log('\nThis does not see tasks that run in the cloud. Check those on their own page.')
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
