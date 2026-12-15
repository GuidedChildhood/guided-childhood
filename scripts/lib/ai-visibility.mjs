// The pure half of the AI visibility checker (scripts/ai-visibility.mjs):
// reading one engine answer for the brand, totting up a run, and comparing it
// with the last one. No network and no client details here, so the tests can
// run it and another brand can reuse it with its own config file.

const host = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase() } catch { return '' }
}

/** One answer, read for the brand. `named`: the brand appears in the words.
 *  `cited`: one of its domains is among the sources. `instead`: the other
 *  domains cited, most frequent first, so we can see who is chosen over us. */
export function readAnswer({ text = '', urls = [] }, brand) {
  const lower = text.toLowerCase()
  const named = brand.names.some(n => lower.includes(n.toLowerCase()))
    || brand.domains.some(d => lower.includes(d.toLowerCase()))
  const hosts = urls.map(host).filter(Boolean)
  const ours = (h) => brand.domains.some(d => h === d || h.endsWith(`.${d}`))
  const cited = hosts.some(ours)
  const counts = new Map()
  for (const h of hosts) if (!ours(h)) counts.set(h, (counts.get(h) ?? 0) + 1)
  const instead = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([h]) => h)
  return { named, cited, instead }
}

/** Per engine and overall: how many questions named us, cited us, and which
 *  domains were cited instead most often. Errors are counted, never scored. */
export function summarise(results) {
  const by = {}
  const others = new Map()
  for (const r of results) {
    const e = (by[r.engine] ??= { asked: 0, named: 0, cited: 0, errors: 0 })
    if (r.error) { e.errors++; continue }
    e.asked++
    if (r.named) e.named++
    if (r.cited) e.cited++
    for (const h of r.instead ?? []) others.set(h, (others.get(h) ?? 0) + 1)
  }
  const topInstead = [...others.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10)
  return { byEngine: by, topInstead }
}

/** What moved since the last run: per engine named and cited counts, and the
 *  questions that newly name us or stopped naming us. */
export function compare(prev, cur) {
  const key = (r) => `${r.engine}:${r.id}`
  const before = new Map((prev?.results ?? []).filter(r => !r.error).map(r => [key(r), r]))
  const gained = []
  const lost = []
  for (const r of cur.results.filter(r => !r.error)) {
    const p = before.get(key(r))
    if (!p) continue
    const was = p.named || p.cited
    const now = r.named || r.cited
    if (now && !was) gained.push(key(r))
    if (was && !now) lost.push(key(r))
  }
  const engines = {}
  const a = prev ? summarise(prev.results).byEngine : {}
  const b = summarise(cur.results).byEngine
  for (const e of Object.keys(b)) {
    engines[e] = { named: [a[e]?.named ?? null, b[e].named], cited: [a[e]?.cited ?? null, b[e].cited] }
  }
  return { since: prev?.date ?? null, engines, gained, lost }
}

/** Calls and the most this run can cost, before anything is sent. */
export function estimate(engines, questions) {
  const rows = Object.entries(engines).map(([name, e]) => ({ name, calls: questions, usd: +(questions * e.usdPerCall).toFixed(2) }))
  return { rows, usd: +rows.reduce((s, r) => s + r.usd, 0).toFixed(2) }
}
