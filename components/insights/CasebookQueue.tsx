'use client'

import { useCallback, useEffect, useState } from 'react'

// The Casebook queue (DiGi plan week 3, Day 13). Founder only: the page that
// renders this checks the email server side, and so does the route.
//
// One case per card, the way Justin reads anything on his phone: the parent's
// message, the answer DiGi would give, why, and two big buttons. The answer
// and the why are editable in place, so a good draft with one wrong line is a
// fix and an approve, not a decline. The route holds the edit to the same
// rules as the drafts (no dashes, no allow or deny, no figure from memory) and
// says plainly what to change if it fails.

type Status = 'draft' | 'approved' | 'declined' | 'retired'
export type Case = {
  id: string; slug: string; from_ref: string | null; age_band: string
  situation: string; reply: string; why: string; evidence: string
  sources: string[]; tags: string[]; status: Status
}

const TABS: { key: Status; label: string }[] = [
  { key: 'draft', label: 'To read' },
  { key: 'approved', label: 'Approved' },
  { key: 'declined', label: 'Declined' },
  { key: 'retired', label: 'Retired' },
]

const EVIDENCE: Record<string, string> = {
  research: 'Research',
  official_guidance: 'Official guidance',
  family_reported: 'What families report',
  professional_judgement: 'Professional judgement',
}

/** '4-7' reads "4 to 7": no dashes in anything Justin reads. */
const bandWords = (b: string) => b.endsWith('+') ? `${b.slice(0, -1)} and over` : b.replace('-', ' to ')

const card: React.CSSProperties = {
  background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
  padding: '18px 18px 20px', marginBottom: 18, boxShadow: 'var(--lift)',
}
const eyebrow: React.CSSProperties = {
  fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: '0.08em',
  textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 6px',
}
const area: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box', font: 'inherit', fontSize: 16, lineHeight: 1.55,
  color: 'var(--ink)', background: 'var(--cream)', border: '2px solid var(--border)',
  borderRadius: 14, padding: '10px 12px', resize: 'vertical',
  // Grows to fit the answer, so the whole thing is read before it is approved.
  fieldSizing: 'content',
} as React.CSSProperties
const button = (primary: boolean): React.CSSProperties => ({
  font: 'inherit', fontWeight: 800, fontSize: 17, minHeight: 48, padding: '10px 20px',
  borderRadius: 16, border: 'var(--edge)', boxShadow: 'var(--lift)', cursor: 'pointer',
  background: primary ? 'var(--terracotta)' : 'var(--white)', color: 'var(--ink)',
})

function CaseCard({ c, onDone, demo }: { c: Case; onDone: (id: string) => void; demo?: boolean }) {
  const [reply, setReply] = useState(c.reply)
  const [why, setWhy] = useState(c.why)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const edited = reply !== c.reply || why !== c.why

  async function decide(action: 'approve' | 'decline' | 'retire' | 'reopen') {
    setBusy(true); setNote('')
    if (demo) { onDone(c.id); setBusy(false); return }
    try {
      const res = await fetch('/api/admin/digi-casebook', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: c.id, action, ...(action === 'approve' ? { reply, why } : {}) }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok) onDone(c.id)
      else setNote(json.error ?? 'That did not save. Please try again.')
    } catch { setNote('That did not reach the server. Please try again.') } finally { setBusy(false) }
  }

  return (
    <article style={card}>
      <p style={eyebrow}>For ages {bandWords(c.age_band)}, {(EVIDENCE[c.evidence] ?? c.evidence).toLowerCase()}</p>
      <p style={{ fontSize: 18, fontWeight: 800, lineHeight: 1.45, margin: '0 0 14px' }}>&ldquo;{c.situation}&rdquo;</p>

      <p style={eyebrow}>DiGi&rsquo;s answer</p>
      {c.status === 'draft'
        ? <textarea aria-label="DiGi's answer" value={reply} onChange={e => setReply(e.target.value)} rows={Math.max(6, Math.ceil(reply.length / 48))} style={area} />
        : <p style={{ whiteSpace: 'pre-wrap', fontSize: 16, lineHeight: 1.6, margin: 0 }}>{c.reply}</p>}

      <p style={{ ...eyebrow, marginTop: 14 }}>Why it is right</p>
      {c.status === 'draft'
        ? <textarea aria-label="Why it is right" value={why} onChange={e => setWhy(e.target.value)} rows={Math.max(3, Math.ceil(why.length / 48))} style={area} />
        : <p style={{ fontSize: 15, lineHeight: 1.6, margin: 0, color: 'var(--ink-soft)' }}>{c.why}</p>}

      {note && <p role="alert" style={{ fontSize: 15, fontWeight: 700, margin: '12px 0 0' }}>{note}</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
        {c.status === 'draft' && <>
          <button type="button" disabled={busy} onClick={() => decide('approve')} style={button(true)}>{edited ? 'Save and approve' : 'Approve'}</button>
          <button type="button" disabled={busy} onClick={() => decide('decline')} style={button(false)}>Not right</button>
        </>}
        {c.status === 'approved' && <button type="button" disabled={busy} onClick={() => decide('retire')} style={button(false)}>Retire it</button>}
        {(c.status === 'declined' || c.status === 'retired') && <button type="button" disabled={busy} onClick={() => decide('reopen')} style={button(false)}>Read it again</button>}
      </div>
      {c.from_ref && <p style={{ fontSize: 13, color: 'var(--ink-muted)', margin: '12px 0 0' }}>From {c.from_ref}</p>}
    </article>
  )
}

/** fixture: made up cases for the dev page (app/dev/casebook); nothing is fetched or saved. */
export default function CasebookQueue({ fixture }: { fixture?: Case[] } = {}) {
  const [tab, setTab] = useState<Status>('draft')
  const [cases, setCases] = useState<Case[] | null>(null)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [error, setError] = useState('')

  const load = useCallback(async (status: Status) => {
    if (fixture) {
      setCases(fixture.filter(c => c.status === status))
      setCounts(Object.fromEntries(TABS.map(t => [t.key, fixture.filter(c => c.status === t.key).length])))
      return
    }
    setCases(null); setError('')
    try {
      const res = await fetch(`/api/admin/digi-casebook?status=${status}`)
      const json = await res.json()
      if (!res.ok) { setError(json.error ?? 'Could not read the Casebook.'); setCases([]); return }
      setCases(json.cases ?? []); setCounts(json.counts ?? {})
    } catch { setError('Could not reach the Casebook.'); setCases([]) }
  }, [fixture])

  useEffect(() => { load(tab) }, [tab, load])

  function done(id: string) {
    setCases(cs => (cs ?? []).filter(c => c.id !== id))
    setCounts(n => ({ ...n, [tab]: Math.max(0, (n[tab] ?? 1) - 1) }))
  }

  return (
    <div>
      <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '0 0 20px' }}>
        {TABS.map(t => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} type="button" onClick={() => setTab(t.key)}
            style={{ ...button(tab === t.key), fontSize: 15, minHeight: 44, padding: '8px 14px', boxShadow: tab === t.key ? 'var(--lift)' : 'none' }}>
            {t.label}{typeof counts[t.key] === 'number' ? ` ${counts[t.key]}` : ''}
          </button>
        ))}
      </div>
      {error && <p role="alert" style={{ fontSize: 16, fontWeight: 700 }}>{error}</p>}
      {cases === null && <p style={{ color: 'var(--ink-muted)' }}>Loading…</p>}
      {cases && cases.length === 0 && !error && (
        <p style={{ fontSize: 16, color: 'var(--ink-soft)' }}>
          {tab === 'draft' ? 'Nothing waiting. Every draft has been read.' : 'None here yet.'}
        </p>
      )}
      {cases?.map(c => <CaseCard key={c.id} c={c} onDone={done} demo={Boolean(fixture)} />)}
    </div>
  )
}
