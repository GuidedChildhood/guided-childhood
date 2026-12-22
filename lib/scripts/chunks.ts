// Breaks a script's long paragraphs into short lines for the deck, so a card
// reads as a few things to say rather than a block to get through. The words
// stay exactly as written in the scripts table. Only the layout changes.

// Splits on sentence ends, but never inside double quotes, so a quoted line
// like "That was the deal. Well done." stays whole.
export function sentences(text: string): string[] {
  const out: string[] = []
  let cur = ''
  let inQuote = false
  const s = text.replace(/\s+/g, ' ').trim()
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    cur += ch
    if (ch === '"' || ch === '“' || ch === '”') inQuote = ch === '“' ? true : ch === '”' ? false : !inQuote
    if (inQuote) continue
    const end = ch === '.' || ch === '?' || ch === '!' || ((ch === '"' || ch === '”') && /[.?!]/.test(s[i - 1] ?? ''))
    if (end && (s[i + 1] === ' ' || i === s.length - 1)) {
      if (cur.trim()) out.push(cur.trim())
      cur = ''
    }
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

// "Say this" often opens with a stage direction in brackets: when and where to
// have the conversation. That is not something to say, so it comes off the
// front and is shown as its own small line.
export function sayThisParts(text: string): { when: string | null; lines: string[] } {
  const m = text.trim().match(/^\(([^)]+)\)\s*([\s\S]*)$/)
  const when = m ? m[1].trim() : null
  return { when, lines: sentences(m ? m[2] : text) }
}

// "Not this" can hold two versions joined by "Or:". Each is its own line.
export function notThisParts(text: string): string[] {
  return text.split(/\s+Or:\s+/).map(p => p.trim()).filter(Boolean)
}

// "Why it works": the opening sentence is the point, the rest is the evidence
// for anyone who wants it.
export function whyParts(text: string): { lead: string; rest: string[] } {
  const paras = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
  const first = sentences(paras[0] ?? '')
  const lead = first[0] ?? ''
  const tail = first.slice(1).join(' ')
  return { lead, rest: [tail, ...paras.slice(1)].filter(Boolean) }
}

// The words a parent can take in with a child in front of them: whole sentences
// up to about `max` characters, never a cut one, and always at least the first.
// A short script comes back whole rather than hiding one last line.
export function openingWords(text: string, max = 90): { when: string | null; first: string[]; rest: string[] } {
  const { when, lines } = sayThisParts(text)
  if (lines.join(' ').length <= max * 1.4) return { when, first: lines, rest: [] }
  let used = 0
  let n = 0
  while (n < lines.length && (n === 0 || used + 1 + lines[n].length <= max)) {
    used += lines[n].length + (n ? 1 : 0)
    n++
  }
  return { when, first: lines.slice(0, n), rest: lines.slice(n) }
}
