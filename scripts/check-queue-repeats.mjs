#!/usr/bin/env node
// Repeats across the queue, not inside one post.
//
// Justin, 17 December 2026: "lets also build a rule as we spotted patterns that
// could be from doing this routine that make it sound like AI ... check the way
// i write things ... to give an idea of changing phrases and adding the human
// touch". The daily loop (Claude writes to Drive, ChatGPT books) can pass every
// per post check and still put the same closer, the same provenance line, the
// same stacked opener and the same tidy three on post after post. A reader of
// the feed sees the pattern even when no single post has a banned phrase.
//
// This reads a batch of posts (the week's pack, the queue, the planner export)
// and reports what repeats ACROSS them, with a swap to try for each. It does
// not ban phrases: the LinkedIn recovery found that a growing phrase list only
// moves the formula to its nearest neighbour (plans/linkedin-recovery/04).
// It warns by default; --strict exits 1 on any finding, for CI or a gate.
//
// The human baseline is Justin's own words (content/brand-story/voice-bible.md
// 5b): he gets to the point in the first words, states the decision and the
// reason in one breath, and uses no preamble, no announced honesty and no tidy
// threes. Each check below is one of those, measured.
//
// Input: any .md or .txt files. A file with "## " headings is read as one post
// per heading (lines starting "**" are notes and skipped, as is anything from a
// "First comment" line on). Otherwise posts are split on lines of "---".
//
// Usage:
//   node scripts/check-queue-repeats.mjs <file> [more files] [--strict]
//   npm run queue-repeats -- <file> [more files]

import { readFileSync } from 'node:fs'

const words = (t) => String(t).toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9%]+/).filter(Boolean)
const sentences = (t) => String(t).replace(/\s+/g, ' ').split(/(?<=[.!?])\s+(?=["“A-Z0-9])/).map((s) => s.trim()).filter(Boolean)
const jaccard = (a, b) => { const A = new Set(words(a)), B = new Set(words(b)); if (!A.size || !B.size) return 0; let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n) }

export function parsePosts(text, file = 'input') {
  const posts = []
  if (/^## /m.test(text)) {
    const parts = text.split(/^## /m).slice(1)
    for (const p of parts) {
      const [head, ...rest] = p.split('\n')
      const body = []
      for (const line of rest) {
        if (/^\*\*first comment|^first comment/i.test(line)) break
        if (/^\*\*|^---\s*$|^#/.test(line)) continue
        body.push(line)
      }
      const t = body.join('\n').trim()
      if (t.split(/\s+/).length >= 15) posts.push({ id: head.trim().slice(0, 40), text: t })
    }
  } else {
    text.split(/^\s*---\s*$/m).forEach((t, i) => { t = t.trim(); if (t.split(/\s+/).length >= 15) posts.push({ id: `${file} #${i + 1}`, text: t }) })
  }
  return posts
}

const openerKind = (t) => {
  const s = sentences(t)
  const first = s[0] || ''
  if (s.length > 1 && words(first).length <= 5 && words(s[1]).length <= 5) return 'stacked fragments'
  if (/\?$/.test(first)) return 'question'
  if (/\b(study|review|report|survey|ofcom|esafety|regulator|researchers|published|journal)\b/i.test(first)) return 'named source first'
  if (/\d/.test(words(first).slice(0, 10).join(' '))) return 'number first'
  return 'statement'
}
const TRIPLET = /\b([\w’' ]{2,40}),\s+([\w’' ]{2,40}),?\s+and\s+([\w’' ]{2,40})\b/gi
const ANNOUNCED = /\b(here'?s the (thing|truth|honest part)|the honest (answer|truth|part)|the truth is|let me be (clear|honest)|i'?ll be honest|to be clear|make no mistake)\b/i

export function check(posts) {
  const findings = []
  const add = (kind, ids, detail, swap) => findings.push({ kind, ids, detail, swap })
  const n = posts.length

  // 1. The same closer on several posts.
  const closers = posts.map((p) => ({ id: p.id, s: sentences(p.text).slice(-1)[0] || '' }))
  const seen = new Set()
  for (let i = 0; i < closers.length; i++) {
    if (seen.has(i)) continue
    const group = [i]
    for (let j = i + 1; j < closers.length; j++) if (jaccard(closers[i].s, closers[j].s) >= 0.6) group.push(j)
    if (group.length >= 2) {
      group.forEach((g) => seen.add(g))
      add('same closer', group.map((g) => closers[g].id), `"${closers[i].s}"`, 'End on the last real point of each post. If a call to action is needed, put it in the first comment, and never the same words twice in a week.')
    }
  }

  // 2. A phrase of five words or more in three or more posts (house tics, provenance lines).
  const gramPosts = new Map()
  posts.forEach((p) => { const w = words(p.text); const local = new Set(); for (let i = 0; i + 5 <= w.length; i++) local.add(w.slice(i, i + 5).join(' ')); for (const g of local) gramPosts.set(g, (gramPosts.get(g) || new Set()).add(p.id)) })
  const tics = [...gramPosts].filter(([, ids]) => ids.size >= Math.max(3, Math.ceil(n * 0.3)))
  const shown = []
  for (const [g, ids] of tics.sort((a, b) => b[1].size - a[1].size)) { if (shown.some((s) => s.includes(g.split(' ').slice(1, 4).join(' ')))) continue; shown.push(g); if (shown.length > 6) break; add('repeated phrase', [...ids], `"${g}" in ${ids.size} of ${n} posts`, 'Say it once this week. Elsewhere, say what this post adds in plain words, or cut the line.') }

  // 3. Openings of one kind, two running or most of the batch.
  const kinds = posts.map((p) => openerKind(p.text))
  for (let i = 1; i < n; i++) if (kinds[i] === kinds[i - 1] && kinds[i] !== 'statement') add('same opening twice running', [posts[i - 1].id, posts[i].id], kinds[i], 'Change one opening: start with what happened, what he thinks, or the thing itself.')
  const counts = kinds.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {})
  for (const [k, c] of Object.entries(counts)) if (n >= 4 && c / n > 0.4 && k !== 'statement') add('one opening kind dominates', posts.filter((_, i) => kinds[i] === k).map((p) => p.id), `${k}: ${c} of ${n}`, 'Mix the openings across the week. Justin gets to the point in the first words, without a build up.')
  const stacked = posts.filter((_, i) => kinds[i] === 'stacked fragments')
  if (stacked.length >= 2) add('stacked short openers', stacked.map((p) => p.id), `${stacked.length} posts open on two clipped fragments`, 'Write the first line as one full sentence, the way he talks.')

  // 4. Tidy threes.
  const triplets = posts.map((p) => ({ id: p.id, c: [...p.text.matchAll(TRIPLET)].length }))
  const heavy = triplets.filter((t) => t.c >= 2)
  if (heavy.length) add('tidy threes in one post', heavy.map((t) => t.id), heavy.map((t) => `${t.id}: ${t.c}`).join('; '), 'Keep the one item that matters and drop the other two.')
  const withAny = triplets.filter((t) => t.c >= 1)
  if (n >= 4 && withAny.length / n > 0.5) add('tidy threes across the batch', withAny.map((t) => t.id), `${withAny.length} of ${n} posts list three things`, 'Voice bible 5b: no tidy threes. Two, or one, reads like a person.')

  // 5. Colon reveals.
  const colon = posts.map((p) => ({ id: p.id, c: (p.text.match(/:\s*\n|:\s+[A-Z][^.!?\n]{0,60}[.!?](\s|$)/g) || []).length }))
  const colonPosts = colon.filter((c) => c.c >= 1)
  if (n >= 3 && colonPosts.length / n > 0.34) add('colon reveals', colonPosts.map((c) => c.id), `${colonPosts.length} of ${n} posts set up a reveal with a colon`, 'Say it straight in one sentence. Keep a colon only to introduce a quote or a script.')

  // 6. Announced honesty.
  const announced = posts.filter((p) => ANNOUNCED.test(p.text))
  if (announced.length) add('announced honesty', announced.map((p) => p.id), 'a line that announces the honesty instead of being honest', 'Delete the announcement and keep the sentence after it.')

  // 7. Questions as the last line.
  const q = posts.filter((p) => /\?["”]?$/.test((sentences(p.text).slice(-1)[0] || '').trim()))
  if (n >= 3 && q.length / n > 0.34) add('question endings', q.map((p) => p.id), `${q.length} of ${n} posts end on a question`, 'At most one post in three. End the others on the point itself.')

  return findings
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  const strict = args.includes('--strict')
  const files = args.filter((a) => !a.startsWith('--'))
  if (!files.length) { console.log('usage: node scripts/check-queue-repeats.mjs <file> [more files] [--strict]'); process.exit(2) }
  const posts = files.flatMap((f) => parsePosts(readFileSync(f, 'utf8'), f))
  const findings = check(posts)
  console.log(`check-queue-repeats: ${posts.length} posts read from ${files.length} file(s)`)
  if (!findings.length) { console.log('PASS  nothing repeats across the batch'); process.exit(0) }
  for (const f of findings) console.log(`\nWARN  ${f.kind}: ${f.detail}\n      posts: ${f.ids.join(', ')}\n      try: ${f.swap}`)
  console.log(`\n${findings.length} pattern(s) repeat across the batch. Each is a suggestion; the founder voice review decides.`)
  process.exit(strict ? 1 : 0)
}
