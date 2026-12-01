'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

// SET IT UP WITH ME, the walk itself (DiGi feature D).
//
// One step per screen, because a parent doing this has the other phone in
// their other hand. The pattern is Locket's widget setup (one instruction, the
// confirm button at the thumb) and Discord's "2 of 4 steps" with a quiet skip,
// from the Mobbin sweep of 30 November 2026, in our own butter, ink and Nunito.
//
// The path is the hero of each screen: the exact words on their screen, in
// order, so they can match them tap by tap. Under it, what to pick, the choice
// for this child's age, and the family's own agreement line when the step
// carries one out. The maker's page and the day we read it sit at the bottom
// of every step, because a menu path is only as good as when it was checked.
//
// "Not for us yet" is always there. A stepped pathway, never lock everything.

export type WalkStepView = {
  id: string
  title: string
  path: string[]
  detail: string
  forAge: string | null
  agreement: string | null
  source: string
  checked: string
}

type Props = {
  platform: { key: string; name: string; maker: string; youNeed: string; minutes: number; limits: string }
  variants: { key: string; name: string }[] | null
  stepsByVariant: Record<string, WalkStepView[]>
  initial: { done: string[]; skipped: string[]; finished: boolean; variant: string | null } | null
  recheck: boolean
  update: { name: string; source: string } | null
  device: { id: string; label: string } | null
  childId: string | null
  childName: string | null
  underAge: string | null
  appCheckHref: string | null
  /** The dev page answers with no network, so the screens can be recorded with made up data. */
  demo?: boolean
}

type Screen = { kind: 'intro' } | { kind: 'step'; index: number } | { kind: 'end' }

const SOURCE_NAME: Record<string, string> = {
  'support.apple.com': 'Apple',
  'support.google.com': 'Google',
  'en-americas-support.nintendo.com': 'Nintendo',
  'support.microsoft.com': 'Microsoft',
  'www.playstation.com': 'PlayStation',
  'en.help.roblox.com': 'Roblox',
  'www.tiktok.com': 'TikTok',
  'parents.snapchat.com': 'Snapchat',
  'www.bt.com': 'BT',
  'www.sky.com': 'Sky',
  'www.virginmedia.com': 'Virgin Media',
  'help-centre.talktalk.co.uk': 'TalkTalk',
}

function sourceName(url: string): string {
  try { return SOURCE_NAME[new URL(url).host] ?? new URL(url).host } catch { return 'the maker' }
}

export default function SetupWalk(props: Props) {
  const { platform, variants, stepsByVariant, device, childId, childName } = props
  const [variant, setVariant] = useState<string | null>(props.initial?.variant ?? (variants ? null : ''))
  const steps = useMemo(() => (variant === null ? [] : stepsByVariant[variant] ?? []), [variant, stepsByVariant])
  const [done, setDone] = useState<Set<string>>(new Set(props.recheck ? [] : props.initial?.done ?? []))
  const [skipped, setSkipped] = useState<Set<string>>(new Set(props.recheck ? [] : props.initial?.skipped ?? []))
  const [finishedNow, setFinishedNow] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rechecking, setRechecking] = useState(props.recheck)

  const firstOpen = (d: Set<string>, s: Set<string>) => {
    const i = steps.findIndex(x => !d.has(x.id) && !s.has(x.id))
    return i === -1 ? steps.length : i
  }
  const startedBefore = Boolean(props.initial && (props.initial.done.length || props.initial.skipped.length)) && !props.recheck
  const [screen, setScreen] = useState<Screen>(() => {
    if (props.initial?.finished && !props.recheck) return { kind: 'end' }
    return { kind: 'intro' }
  })

  // "Set up Home broadband filter" reads wrong; the one thing that is not a
  // named product gets "your".
  const what = device?.label ?? (platform.key === 'home_broadband' ? 'Your broadband filter' : platform.name)
  const who = childName ?? 'your child'

  async function send(body: Record<string, unknown>): Promise<boolean> {
    if (props.demo) return true
    setSaving(true); setError(null)
    try {
      const res = await fetch('/api/devices/walk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform: platform.key, device: device?.id ?? null, child: childId, variant: variant || null, ...body }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) { setError(json.error ?? 'That did not save. Try again in a moment.'); return false }
      if (json.justFinished) setFinishedNow(true)
      return true
    } catch {
      setError('That did not save. Check your connection and try again.')
      return false
    } finally {
      setSaving(false)
    }
  }

  async function answer(index: number, action: 'done' | 'skip') {
    const step = steps[index]
    if (rechecking && index === 0 && done.size === 0 && skipped.size === 0) {
      if (!(await send({ action: 'recheck' }))) return
      setRechecking(false)
    }
    if (!(await send({ step: step.id, action }))) return
    const d = new Set(done); const s = new Set(skipped)
    d.delete(step.id); s.delete(step.id)
    if (action === 'done') d.add(step.id); else s.add(step.id)
    setDone(d); setSkipped(s)
    const next = firstOpen(d, s)
    if (next >= steps.length) { if (props.demo) setFinishedNow(true); setScreen({ kind: 'end' }) }
    else setScreen({ kind: 'step', index: next })
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }

  // ── Under the maker's own minimum age ──────────────────────────────────
  if (props.underAge && screen.kind === 'intro') {
    return (
      <section>
        <p className="eyebrow" style={{ marginBottom: 6 }}>Set it up with me</p>
        <h1 style={H1}>{platform.name}</h1>
        <div style={{ ...CARD, marginTop: 16 }}>
          <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.55, margin: 0 }}>{props.underAge}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
          {props.appCheckHref && <Link href={props.appCheckHref} className="btn" style={{ width: '100%' }}>Read our {platform.name} guide</Link>}
          <button type="button" onClick={() => setScreen({ kind: 'step', index: 0 })} style={QUIET}>Show me the settings anyway</button>
        </div>
      </section>
    )
  }

  // ── The intro, and the provider question when there is one ─────────────
  if (screen.kind === 'intro') {
    return (
      <section>
        <p className="eyebrow" style={{ marginBottom: 6 }}>Set it up with me</p>
        <h1 style={H1}>{device ? `Set up ${device.label}` : platform.key === 'home_broadband' ? 'Set up your broadband filter' : `Set up ${platform.name}`}</h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '8px 0 18px' }}>
          One step at a time, matched to {who}&rsquo;s age. Tick each one as you go, and stop whenever you like: it saves as you go.
        </p>

        {variants && (
          <div style={{ marginBottom: 18 }}>
            <p style={{ fontWeight: 800, fontSize: 'var(--text-md)', margin: '0 0 10px' }}>Who is your broadband with?</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {variants.map(v => (
                <button key={v.key} type="button" aria-pressed={variant === v.key}
                  onClick={() => { setVariant(v.key); setDone(new Set()); setSkipped(new Set()) }}
                  style={{ ...CHOICE, background: variant === v.key ? 'var(--tint-butter)' : 'var(--white)', borderColor: variant === v.key ? 'var(--ink)' : 'var(--border)' }}>
                  {v.name}
                </button>
              ))}
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '10px 0 0' }}>
              With someone else? Their help pages are the place to start; we only show steps we have checked at the provider.
            </p>
          </div>
        )}

        <div style={CARD}>
          <Row label="You need" text={platform.youNeed} />
          <Row label="Time" text={`About ${platform.minutes} minutes${variant !== null ? `, ${steps.length} steps` : ''}`} />
          {variant !== null && startedBefore && (
            <Row label="So far" text={`${done.size} done, ${skipped.size} left for now`} />
          )}
        </div>

        <button type="button" className="btn" disabled={variant === null || steps.length === 0}
          onClick={() => setScreen({ kind: 'step', index: Math.min(firstOpen(done, skipped), Math.max(steps.length - 1, 0)) })}
          style={{ width: '100%', marginTop: 20, minHeight: 56, fontSize: 'var(--text-md)', opacity: variant === null ? 0.5 : 1 }}>
          {startedBefore ? 'Carry on where I left off' : 'Start'}
        </button>
      </section>
    )
  }

  // ── The end ────────────────────────────────────────────────────────────
  if (screen.kind === 'end') {
    const checkBack = new Date(Date.now() + 21 * 86_400_000).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
    return (
      <section>
        <p className="eyebrow" style={{ marginBottom: 6 }}>Set it up with me</p>
        <h1 style={H1}>{what} is set up</h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '8px 0 16px' }}>
          {done.size} of {steps.length} done{skipped.size ? `, ${skipped.size} left for later on purpose` : ''}. You can loosen any of it at your next review, which is the point: it grows with {who}.
        </p>

        {props.update && (
          <div style={{ ...CARD, background: 'var(--tint-butter)', marginBottom: 16 }}>
            <p style={{ fontWeight: 800, margin: '0 0 4px' }}>{props.update.name} is out since you did this</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', margin: '0 0 12px', lineHeight: 1.5 }}>
              Big updates can move menus. A recheck takes a few minutes.
            </p>
            <button type="button" className="btn" style={{ width: '100%' }}
              onClick={() => { setRechecking(true); setDone(new Set()); setSkipped(new Set()); setScreen({ kind: 'step', index: 0 }) }}>
              Recheck the settings
            </button>
          </div>
        )}

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, ...CARD }}>
          {steps.map(s => (
            <li key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span aria-hidden style={{
                width: 28, height: 28, borderRadius: 999, flexShrink: 0, display: 'grid', placeItems: 'center', fontWeight: 900,
                background: done.has(s.id) ? 'var(--terracotta)' : 'var(--white)', border: 'var(--edge)',
              }}>{done.has(s.id) ? '✓' : ''}</span>
              <span style={{ flex: 1, fontSize: 'var(--text-md)', fontWeight: 700 }}>
                {s.title}
                {!done.has(s.id) && <span style={{ display: 'block', fontWeight: 500, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>Not for us yet</span>}
              </span>
              <button type="button" onClick={() => setScreen({ kind: 'step', index: steps.findIndex(x => x.id === s.id) })} style={{ ...QUIET, minHeight: 44 }}>Change</button>
            </li>
          ))}
        </ul>

        <div style={{ ...CARD, marginTop: 16 }}>
          <p style={{ fontWeight: 800, margin: '0 0 4px' }}>What these settings do not do</p>
          <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.55, margin: 0, color: 'var(--ink-soft)' }}>{platform.limits}</p>
        </div>

        {(finishedNow || props.demo) && (
          <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.5, margin: '18px 0 0' }}>
            <strong>DiGi will check back around {checkBack}</strong> to ask how the settings are holding up, and whether anything feels too tight.
          </p>
        )}

        <Link href="/dashboard/devices" className="btn" style={{ width: '100%', marginTop: 20 }}>Back to devices</Link>
        <Link href={`/dashboard/safety-plan${childId ? `?child=${childId}` : ''}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 48, marginTop: 6, fontWeight: 800, color: 'var(--ink)' }}>
          See {childName ? `${childName}\u2019s` : 'your'} online safety plan
        </Link>
      </section>
    )
  }

  // ── One step ───────────────────────────────────────────────────────────
  const index = Math.min(screen.index, steps.length - 1)
  const step = steps[index]
  if (!step) return null
  return (
    <section>
      <div style={{ display: 'flex', gap: 4, marginBottom: 12 }} aria-hidden>
        {steps.map((s, i) => (
          <span key={s.id} style={{
            flex: 1, height: 6, borderRadius: 999,
            background: done.has(s.id) ? 'var(--terracotta)' : skipped.has(s.id) ? 'var(--ink-light)' : i === index ? 'var(--ink)' : 'var(--border)',
          }} />
        ))}
      </div>
      <p className="eyebrow" style={{ marginBottom: 6 }}>Step {index + 1} of {steps.length}, {what}</p>
      <h1 style={H1}>{step.title}</h1>

      <ol aria-label="Where to find it" style={{ listStyle: 'none', padding: 0, margin: '16px 0 0', ...CARD }}>
        {step.path.map((label, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 0' }}>
            <span aria-hidden style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)', width: 18, textAlign: 'right' }}>{i + 1}</span>
            <span style={{ fontWeight: 800, fontSize: 'var(--text-lg)', lineHeight: 1.3 }}>{label}</span>
          </li>
        ))}
      </ol>

      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.6, margin: '16px 0 0' }}>{step.detail}</p>
      {step.forAge && (
        <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.5, margin: '10px 0 0', fontWeight: 700 }}>{step.forAge}</p>
      )}
      {step.agreement && (
        <div style={{ marginTop: 14, padding: '12px 14px', background: 'var(--tint-butter)', borderRadius: 'var(--radius-tile)', border: 'var(--edge)' }}>
          <p className="eyebrow" style={{ margin: '0 0 4px' }}>Your family agreement says</p>
          <p style={{ margin: 0, fontSize: 'var(--text-md)', fontWeight: 700 }}>&ldquo;{step.agreement}&rdquo;</p>
          <p style={{ margin: '4px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>This setting is how the device keeps it, so you do not have to.</p>
        </div>
      )}

      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '16px 0 0', lineHeight: 1.5 }}>
        From <a href={step.source} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink-soft)' }}>{sourceName(step.source)}&rsquo;s own help page</a>, checked {step.checked}. If your screen looks different, the maker may have moved it since.
      </p>

      {error && <p role="alert" style={{ color: 'var(--terracotta-dark)', fontWeight: 700, margin: '14px 0 0' }}>{error}</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 20 }}>
        <button type="button" className="btn" disabled={saving} onClick={() => answer(index, 'done')} style={{ width: '100%', minHeight: 56, fontSize: 'var(--text-md)' }}>
          {done.has(step.id) ? 'Done, next' : 'I have done this'}
        </button>
        <button type="button" disabled={saving} onClick={() => answer(index, 'skip')} style={QUIET}>Not for us yet</button>
        {index > 0 && (
          <button type="button" onClick={() => setScreen({ kind: 'step', index: index - 1 })} style={{ ...QUIET, color: 'var(--ink-muted)' }}>Back a step</button>
        )}
      </div>
    </section>
  )
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <div style={{ padding: '8px 0' }}>
      <p className="eyebrow" style={{ margin: '0 0 2px' }}>{label}</p>
      <p style={{ margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.5 }}>{text}</p>
    </div>
  )
}

const H1: React.CSSProperties = {
  fontSize: 'clamp(1.75rem, 6vw, 2.25rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1, margin: 0,
}
const CARD: React.CSSProperties = {
  background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '12px 16px',
}
const QUIET: React.CSSProperties = {
  background: 'none', border: 'none', padding: '12px 8px', minHeight: 48, fontFamily: 'var(--font-body)',
  fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer',
}
const CHOICE: React.CSSProperties = {
  minHeight: 56, borderRadius: 'var(--radius-btn)', border: '2px solid', fontFamily: 'var(--font-body)',
  fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', cursor: 'pointer',
}
