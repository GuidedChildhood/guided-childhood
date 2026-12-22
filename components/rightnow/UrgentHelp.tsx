'use client'

import { useState } from 'react'
import { INCIDENTS, INCIDENT_KEYS, type IncidentKey } from '@/lib/digi/incident'
import type { HelpRoute } from '@/lib/rightnow/urgent'

// The fixed help on the Right Now sheet: what to do, in order, then who to
// ring. Calm on purpose, so no red wash: a parent reading this is already
// frightened. The words live in lib/digi/incident.ts and uk-routes.ts.

const eyebrow = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ink-soft)',
} as const

function Bold({ text }: { text: string }) {
  return <>{text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>
}

export function UrgentRoutes({ routes }: { routes: HelpRoute[] }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ ...eyebrow, marginBottom: '8px' }}>Who can help</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {routes.map(r => (
          <a
            key={r.href}
            href={r.href}
            {...(r.href.startsWith('https') ? { target: '_blank', rel: 'noreferrer' } : {})}
            style={{
              display: 'block', textDecoration: 'none', background: 'var(--white)', border: 'var(--edge)',
              borderRadius: 'var(--radius-btn)', padding: '12px 16px', boxShadow: 'var(--lift)',
            }}
          >
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.3 }}>
              {r.name}: <span style={{ textDecoration: 'underline', overflowWrap: 'anywhere' }}>{r.label}</span>
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{r.use}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function UrgentHelp({ steps, routes }: { steps: string[]; routes: HelpRoute[] }) {
  return (
    <>
      <div style={{ ...eyebrow, marginBottom: '8px' }}>The next ten minutes, in order</div>
      <ol style={{ margin: '0 0 20px', padding: 0, listStyle: 'none', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-btn)' }}>
        {steps.map((s, i) => (
          <li key={s} style={{ display: 'flex', gap: '12px', padding: '14px 16px', borderTop: i ? 'var(--edge)' : undefined }}>
            <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>{i + 1}</span>
            <span style={{ fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)' }}><Bold text={s} /></span>
          </li>
        ))}
      </ol>
      <UrgentRoutes routes={routes} />
    </>
  )
}

/** The way in without typing: always on the sheet, under the tiles. */
export function UrgentPicker({ onPick }: { onPick: (key: IncidentKey) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ marginTop: '20px', paddingBottom: '16px' }}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', minHeight: '48px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: '8px 0',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', textDecoration: 'underline',
        }}
      >
        Something serious happened online?
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {INCIDENT_KEYS.map(k => (
            <button
              key={k}
              type="button"
              onClick={() => onPick(k)}
              style={{
                minHeight: '48px', textAlign: 'left', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-btn)',
                padding: '12px 16px', cursor: 'pointer', boxShadow: 'var(--lift)',
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--ink)',
              }}
            >
              {INCIDENTS[k].label}
            </button>
          ))}
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '4px 0 0' }}>
            If a child is in danger right now, call <a href="tel:999" style={{ color: 'var(--ink)', fontWeight: 800 }}>999</a>.
          </p>
        </div>
      )}
    </div>
  )
}
