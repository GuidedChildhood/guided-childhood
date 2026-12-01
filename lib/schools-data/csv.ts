// A small RFC 4180 CSV reader for the schools data imports (Ofsted MI, the
// requirements register). Quoted fields, doubled quotes, commas and newlines
// inside quotes, CRLF or LF, and a leading byte order mark, which Ofsted's
// files carry. No dependency, so the import scripts and the guard run under
// plain node with type stripping.

export function parseCsv(text: string): string[][] {
  const src = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  for (let i = 0; i < src.length; i++) {
    const c = src[i]
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') { field += '"'; i++ } else quoted = false
      } else field += c
      continue
    }
    if (c === '"') { quoted = true; continue }
    if (c === ',') { row.push(field); field = ''; continue }
    if (c === '\r') continue
    if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; continue }
    field += c
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row) }
  return rows.filter(r => r.length > 1 || r[0] !== '')
}

/** Rows as objects keyed by the header, plus the header itself for strict checks. */
export function parseCsvObjects(text: string): { header: string[]; rows: Record<string, string>[] } {
  const [header = [], ...body] = parseCsv(text)
  return {
    header,
    rows: body.map(r => Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']))),
  }
}
