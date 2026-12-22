'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { AppStatus } from '@/lib/apps-in-use/apps-in-use'

// The apps a child uses, and where the settings are for each.
//
// From the Mobbin sweep of 22 December 2026: Reddit's interests screen and
// stoic's tiles, a grid of names you tap, the picked ones filled in, one button
// to go on. In our butter, ink and Nunito. No app logos: they are not ours.
//
// NEVER A SCORE, NEVER A RED WALL, the same rule as the safety plan. An app
// with no settings yet is an offer, and it says how long it takes.

type Pick = { slug: string; name: string; first: boolean }
type Props = {
  childId: string
  childName: string | null
  uses: AppStatus[]
  ask: { slug: string; name: string }[]
  apps: Pick[]
  /** The fixture page saves nothing. */
  demo?: boolean
}

export default function AppsInUse({ childId, childName, uses, ask, apps, demo = false }: Props) {
  const router = useRouter()
  const who = childName ?? 'your child'
  const [picking, setPicking] = useState(uses.length === 0)
  const [picked, setPicked] = useState<Set<string>>(() => new Set(uses.map(u => u.slug)))
  const [all, setAll] = useState(false)
  const [answered, setAnswered] = useState<Record<string, 'uses' | 'not_yet'>>({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function send(body: Record<string, unknown>): Promise<boolean> {
    if (demo) return true
    setBusy(true); setError(null)
    try {
      const r = await fetch('/api/apps-in-use', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ child: childId, ...body }) })
      if (!r.ok) throw new Error()
      router.refresh()
      return true
    } catch {
      setError('That did not save. Please try again.')
      return false
    } finally { setBusy(false) }
  }

  const toggle = (slug: string) => setPicked(p => {
    const next = new Set(p)
    if (next.has(slug)) next.delete(slug)
    else next.add(slug)
    return next
  })
  // An app already ticked is always on show, even from behind "Show every app".
  const shown = apps.filter(a => all || a.first || uses.some(u => u.slug === a.slug))
  const waiting = ask.filter(a => !answered[a.slug])

  return (
    <section>
      <p className="eyebrow" style={{ margin: '0 0 4px' }}>Apps</p>
      <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.4rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 8px' }}>
        {picking ? `Which of these does ${who} use?` : childName ? `${childName}’s apps` : 'Their apps'}
      </h1>
      <p style={{ margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
        {picking
          ? 'Tap the ones you know about. DiGi then shows you the settings for their age, one app at a time.'
          : 'Go through each one side by side. DiGi reminds you when their age changes what fits.'}
      </p>

      {!picking && waiting.map(a => (
        <div key={a.slug} style={{ ...CARD, background: 'var(--tint-butter)', marginTop: 18 }}>
          <p style={{ fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.25, margin: '0 0 4px' }}>Does {who} have {a.name} now?</p>
          <p style={{ margin: '0 0 12px', fontSize: 'var(--text-base)', color: 'var(--ink-soft)' }}>You asked DiGi about it.</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn" disabled={busy} style={{ flex: 1, minHeight: 52 }}
              onClick={async () => { if (await send({ slug: a.slug, answer: 'uses' })) setAnswered(s => ({ ...s, [a.slug]: 'uses' })) }}>Yes</button>
            <button type="button" disabled={busy} style={{ ...QUIET, flex: 1 }}
              onClick={async () => { if (await send({ slug: a.slug, answer: 'not_yet' })) setAnswered(s => ({ ...s, [a.slug]: 'not_yet' })) }}>Not yet</button>
          </div>
        </div>
      ))}

      {picking ? (
        <>
          <div role="group" aria-label={`Apps ${who} uses`} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(148px, 1fr))', gap: 10, marginTop: 20 }}>
            {shown.map(a => {
              const on = picked.has(a.slug)
              return (
                <button key={a.slug} type="button" aria-pressed={on} onClick={() => toggle(a.slug)} style={{
                  minHeight: 60, padding: '10px 12px', borderRadius: 'var(--radius-btn)', border: 'var(--edge)', cursor: 'pointer',
                  background: on ? 'var(--terracotta)' : 'var(--white)', color: 'var(--ink)', boxShadow: 'var(--lift)',
                  font: 'inherit', fontWeight: 800, fontSize: 'var(--text-md)', textAlign: 'left', lineHeight: 1.2,
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                }}>
                  <span style={{ minWidth: 0 }}>{a.name}</span>
                  <span aria-hidden style={{ width: 22, height: 22, borderRadius: 999, border: '2px solid var(--ink)', flexShrink: 0, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 900, background: 'var(--white)' }}>{on ? '✓' : ''}</span>
                </button>
              )
            })}
          </div>
          {!all && (
            <button type="button" onClick={() => setAll(true)} style={{ ...LINK, marginTop: 10 }}>Show every app we cover</button>
          )}
          <button type="button" className="btn" disabled={busy || (picked.size === 0 && uses.length === 0)} style={{ width: '100%', minHeight: 54, marginTop: 14 }}
            onClick={async () => { if (await send({ uses: [...picked] })) setPicking(false) }}>
            {busy ? 'Saving' : 'Show me the settings'}
          </button>
          <p style={{ margin: '14px 0 0', fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
            This is only what you tell us. We cannot see their phone, and we do not look. Not sure? Ask {who} to show you their home screen, together.
          </p>
        </>
      ) : (
        <>
          {uses.length > 0 && (
            <ul style={{ ...CARD, listStyle: 'none', margin: '18px 0 0', padding: '4px 16px' }}>
              {uses.map((u, i) => {
                const settled = u.state === 'set' || u.state === 'agreed'
                return (
                  <li key={u.slug} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < uses.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <span aria-hidden style={{ width: 24, height: 24, borderRadius: 999, flexShrink: 0, display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 13, border: 'var(--edge)', background: settled ? 'var(--terracotta)' : 'var(--white)' }}>{settled ? '✓' : ''}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontWeight: 800, fontSize: 'var(--text-md)' }}>{u.name}</span>
                      <span style={{ display: 'block', fontSize: 'var(--text-sm)', lineHeight: 1.4, color: 'var(--ink-soft)' }}>{u.note}</span>
                    </span>
                    <Link href={`${u.href}&from=apps`} aria-label={`${u.cta}: ${u.name}`} style={{ fontWeight: 800, color: 'var(--ink)', minHeight: 44, display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{u.cta}</Link>
                  </li>
                )
              })}
            </ul>
          )}
          <button type="button" onClick={() => { setPicked(new Set(uses.map(u => u.slug))); setPicking(true) }} style={{ ...QUIET, width: '100%', marginTop: 16 }}>Add or change apps</button>
        </>
      )}
      {error && <p role="alert" style={{ margin: '12px 0 0', fontWeight: 700 }}>{error}</p>}
    </section>
  )
}

const CARD: React.CSSProperties = { background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '16px' }
const QUIET: React.CSSProperties = { minHeight: 52, borderRadius: 'var(--radius-btn)', border: 'var(--edge)', background: 'var(--white)', color: 'var(--ink)', font: 'inherit', fontWeight: 800, fontSize: 'var(--text-md)', cursor: 'pointer' }
const LINK: React.CSSProperties = { minHeight: 44, padding: 0, border: 'none', background: 'none', color: 'var(--ink)', font: 'inherit', fontWeight: 800, fontSize: 'var(--text-md)', textDecoration: 'underline', cursor: 'pointer' }
