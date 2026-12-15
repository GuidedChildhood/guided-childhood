// AI visibility checker (Justin, 14 December 2026, plans/2026-12-14-growth-system-plan.md item 1).
//
// Asks the real answer engines (ChatGPT, Claude, Gemini, Perplexity), each with
// web search on, the top 20 parent questions in config/ai-visibility.json,
// and logs whether the brand is named or cited, and which sites are cited
// instead. Saves a dated JSON and a short markdown note beside the weekly
// ai-search-scout logs, with what moved since the last run.
//
// Until now every check went through a WebSearch stand in because no engine
// key was saved, so we had never actually asked ChatGPT about ourselves.
//
// SAFE BY DEFAULT. Without --live it sends nothing and prints the engines it
// would ask, the questions and the most the run can cost. With --live it
// refuses to start if that estimate is over maxUsdPerRun (raise it with
// --max-usd only on purpose). Engines without a key are skipped and said so.
//
// Keys: OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, PERPLEXITY_API_KEY.
// In a cloud session the network proxy can add the key itself; then run with
// AI_VIS_PROXY_KEYS=chatgpt,claude (the engines whose key the proxy holds).
//
// Usage:
//   npm run ai-visibility                      dry run: engines, questions, cost
//   npm run ai-visibility -- --live            ask every engine with a key
//   npm run ai-visibility -- --live --engines=claude,perplexity --limit=5
//
// Reuse for another brand: copy config/ai-visibility.json, change the brand,
// prompts file and output folder, run with --config=<that file>. Nothing about
// Guided Childhood is in this script.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { readAnswer, summarise, compare, estimate } from './lib/ai-visibility.mjs'

const arg = (name, dflt) => {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`))
  return hit ? hit.slice(name.length + 3) : dflt
}
const LIVE = process.argv.includes('--live')
const cfg = JSON.parse(readFileSync(arg('config', 'config/ai-visibility.json'), 'utf8'))
const prompts = JSON.parse(readFileSync(cfg.promptsFile, 'utf8')).prompts
const byId = new Map(prompts.map(p => [p.id, p]))
const missing = cfg.top.filter(id => !byId.has(id))
if (missing.length) { console.error(`ai-visibility: questions not in ${cfg.promptsFile}: ${missing.join(', ')}`); process.exit(1) }
const limit = Number(arg('limit', cfg.top.length))
const questions = cfg.top.slice(0, limit).map(id => byId.get(id))
const want = arg('engines', '') ? arg('engines', '').split(',') : Object.keys(cfg.engines)
const proxied = (process.env.AI_VIS_PROXY_KEYS ?? '').split(',').filter(Boolean)
const keyFor = (name) => process.env[cfg.engines[name].env] || (proxied.includes(name) ? 'proxy-added' : '')

const engines = {}
const skipped = []
for (const name of want) {
  if (!cfg.engines[name]) { console.error(`ai-visibility: unknown engine ${name}`); process.exit(1) }
  if (keyFor(name)) engines[name] = cfg.engines[name]
  else skipped.push(`${name} (no ${cfg.engines[name].env})`)
}

const est = estimate(engines, questions.length)
const cap = Number(arg('max-usd', cfg.maxUsdPerRun))
console.log(`ai-visibility: ${questions.length} questions x ${Object.keys(engines).length} engines`)
for (const r of est.rows) console.log(`  ${r.name.padEnd(11)} ${r.calls} calls, about $${r.usd}`)
for (const s of skipped) console.log(`  skipped    ${s}`)
console.log(`  most this run can cost: about $${est.usd} (cap $${cap})`)
if (!LIVE) { console.log('Dry run. Nothing sent. Add --live to ask.'); process.exit(0) }
if (!Object.keys(engines).length) { console.error('ai-visibility: no engine has a key, nothing to ask.'); process.exit(1) }
if (est.usd > cap) { console.error(`ai-visibility: estimate $${est.usd} is over the cap $${cap}. Lower --limit or raise --max-usd on purpose.`); process.exit(1) }

// ── The engines. Each returns { text, urls }. ────────────────────────────────

async function post(url, headers, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(90_000) })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(`${res.status} ${json?.error?.message ?? JSON.stringify(json).slice(0, 200)}`)
  return json
}

const ask = {
  // OpenAI Responses API with its web search tool.
  async chatgpt(q, e) {
    const j = await post('https://api.openai.com/v1/responses', { authorization: `Bearer ${keyFor('chatgpt')}` },
      { model: e.model, input: q, tools: [{ type: 'web_search' }] })
    let text = ''
    const urls = []
    for (const item of j.output ?? []) {
      for (const c of item.content ?? []) {
        if (c.type === 'output_text') {
          text += c.text
          for (const a of c.annotations ?? []) if (a.url) urls.push(a.url)
        }
      }
    }
    return { text, urls }
  },

  // Claude through the official SDK, with the server web search tool.
  async claude(q, e) {
    const { default: Anthropic } = await import('@anthropic-ai/sdk')
    const client = new Anthropic({ apiKey: keyFor('claude') })
    const msg = await client.messages.create({
      model: e.model,
      max_tokens: 1024,
      messages: [{ role: 'user', content: q }],
      tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: 3 }],
    })
    let text = ''
    const urls = []
    for (const b of msg.content) {
      if (b.type === 'text') {
        text += b.text
        for (const c of b.citations ?? []) if (c.type === 'web_search_result_location') urls.push(c.url)
      }
      if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) {
        for (const r of b.content) if (r.type === 'web_search_result') urls.push(r.url)
      }
    }
    return { text, urls }
  },

  // Gemini with Google Search grounding. Its source links are redirects, so
  // the site name it gives as the title is used as the host.
  async gemini(q, e) {
    const j = await post(`https://generativelanguage.googleapis.com/v1beta/models/${e.model}:generateContent`, { 'x-goog-api-key': keyFor('gemini') },
      { contents: [{ parts: [{ text: q }] }], tools: [{ google_search: {} }] })
    const cand = j.candidates?.[0]
    const text = (cand?.content?.parts ?? []).map(p => p.text ?? '').join('')
    const urls = (cand?.groundingMetadata?.groundingChunks ?? []).map(c => {
      const u = c.web?.uri ?? ''
      return /vertexaisearch|google\.com\/grounding/.test(u) && c.web?.title ? `https://${c.web.title}` : u
    }).filter(Boolean)
    return { text, urls }
  },

  // Perplexity's Agent API (the old /chat/completions Sonar endpoint was
  // retired in December 2026). Search is a tool now, and the sources come back
  // as their own output item beside the message.
  async perplexity(q, e) {
    const j = await post('https://api.perplexity.ai/v1/responses', { authorization: `Bearer ${keyFor('perplexity')}` },
      { model: e.model, input: q, tools: [{ type: 'web_search' }] })
    let text = ''
    const urls = []
    for (const item of j.output ?? []) {
      if (item.type === 'search_results') for (const r of item.results ?? []) if (r.url) urls.push(r.url)
      for (const c of item.content ?? []) {
        if (c.type === 'output_text') {
          text += c.text
          for (const an of c.annotations ?? []) if (an.url) urls.push(an.url)
        }
      }
    }
    return { text, urls: [...new Set(urls)] }
  },
}

// ── The run. ─────────────────────────────────────────────────────────────────

const results = []
for (const [name, e] of Object.entries(engines)) {
  for (const p of questions) {
    try {
      const answer = await ask[name](p.q, e)
      const read = readAnswer(answer, cfg.brand)
      // A short excerpt only, never the whole answer: enough to see the
      // framing, small enough that the log stays readable in git.
      results.push({ engine: name, model: e.model, id: p.id, kind: p.kind, q: p.q, ...read, excerpt: answer.text.replace(/\s+/g, ' ').slice(0, 280) })
      process.stdout.write(read.named || read.cited ? '+' : '.')
    } catch (err) {
      results.push({ engine: name, model: e.model, id: p.id, kind: p.kind, q: p.q, error: String(err.message ?? err).slice(0, 200) })
      process.stdout.write('x')
    }
  }
}
process.stdout.write('\n')

const date = new Date().toISOString().slice(0, 10)
mkdirSync(cfg.outDir, { recursive: true })
const prevFile = readdirSync(cfg.outDir).filter(f => /^\d{4}-\d{2}-\d{2}-engines\.json$/.test(f) && !f.startsWith(date)).sort().pop()
const prev = prevFile ? JSON.parse(readFileSync(join(cfg.outDir, prevFile), 'utf8')) : null
const run = { date, skipped, estimateUsd: est.usd, results }
const sum = summarise(results)
const diff = compare(prev, run)
writeFileSync(join(cfg.outDir, `${date}-engines.json`), JSON.stringify(run, null, 2) + '\n')

const n = (v) => (v === null ? 'none' : v)
const lines = [
  `# AI engines check, ${date}`,
  '',
  `Asked ${questions.length} questions of ${Object.keys(engines).join(', ')} with web search on. Estimated cost about $${est.usd}.${skipped.length ? ` Skipped: ${skipped.join(', ')}.` : ''}`,
  '',
  '| Engine | Named | Cited | Errors | Named last time | Cited last time |',
  '|---|---|---|---|---|---|',
  ...Object.entries(sum.byEngine).map(([k, v]) => `| ${k} | ${v.named} of ${v.asked} | ${v.cited} of ${v.asked} | ${v.errors} | ${n(diff.engines[k]?.named[0])} | ${n(diff.engines[k]?.cited[0])} |`),
  '',
  `Compared with: ${diff.since ?? 'nothing yet, this is the first run'}.`,
  diff.gained.length ? `Newly naming or citing us: ${diff.gained.join(', ')}.` : 'Newly naming or citing us: none.',
  diff.lost.length ? `Stopped naming or citing us: ${diff.lost.join(', ')}.` : 'Stopped naming or citing us: none.',
  '',
  '## Cited instead, most often',
  '',
  ...(sum.topInstead.length ? sum.topInstead.map(([h, c]) => `- ${h}: ${c}`) : ['- none recorded']),
  '',
  `Full answers' excerpts and every source are in \`${date}-engines.json\`.`,
  '',
]
writeFileSync(join(cfg.outDir, `${date}-engines.md`), lines.join('\n'))
console.log(`ai-visibility: wrote ${join(cfg.outDir, `${date}-engines.md`)} and the JSON beside it.`)
