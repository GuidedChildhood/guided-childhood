import Image from 'next/image'

// ── A FREE CHATBOT, SIDE BY SIDE WITH US ────────────────────────────────────
//
// Justin, 28 November 2026: "I'm concerned that my service will just be a push
// button on AI as it keeps improving and no one will pay." The upgrade page
// already named what a chatbot cannot do (WhatAChatbotCannot, PR 1328), but as
// the fourth block, under an eleven item parts list, in the same look as
// everything round it. This makes it the argument at the price.
//
// The shape is the Brilliant and Insight Timer paywalls on Mobbin: two columns,
// the paid one lifted and tinted, a tick or a cross per row, so the difference
// reads in one glance. Ours in butter and ink.
//
// FAIR IN BOTH DIRECTIONS. The first row gives the chatbot its tick, because
// general advice really is free now and a parent knows it. A table that pretends
// otherwise is the first line they stop believing. Every other row has the same
// proof path as WhatAChatbotCannot (read its header before changing a line), plus
// the programme row: the five stages and the daily ten minutes are the pathway
// itself (lib/stages, the daily session).

type Row = { label: string; chatbot: boolean }

const ROWS: Row[] = [
  { label: 'Good general advice', chatbot: true },
  { label: 'Remembers your family and what worked', chatbot: false },
  { label: 'Checks back in to see how it went', chatbot: false },
  { label: 'Your child gets their own app', chatbot: false },
  { label: 'A plan for every age to sixteen', chatbot: false },
  { label: 'Shows the worry moving, week by week', chatbot: false },
  { label: 'Scripts from the research, ready to print', chatbot: false },
]

function Mark({ yes, label }: { yes: boolean; label: string }) {
  return yes ? (
    <span role="img" aria-label={`${label}: yes`} style={{
      width: 28, height: 28, borderRadius: 14, display: 'inline-grid', placeItems: 'center',
      background: 'var(--butter)', border: '1.5px solid var(--butter-dark)', color: 'var(--ink)',
      fontWeight: 900, fontSize: 15, lineHeight: 1,
    }}>✓</span>
  ) : (
    <span role="img" aria-label={`${label}: no`} style={{
      width: 28, height: 28, borderRadius: 14, display: 'inline-grid', placeItems: 'center',
      background: 'var(--cream)', border: '1.5px solid var(--border)', color: 'var(--ink-muted)',
      fontWeight: 800, fontSize: 14, lineHeight: 1,
    }}>✕</span>
  )
}

// Fixed at 86px, but never more than a quarter of the table, so the columns give
// way at the largest text size instead of pushing the page off the screen.
const COL = 'min(86px, 26%)'

export default function ChatbotCompare() {
  return (
    <section aria-label="A free chatbot compared with Guided Childhood" style={{
      background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)',
      borderRadius: 'var(--radius-card)', padding: '20px 18px 8px', marginBottom: '24px',
    }}>
      <p className="eyebrow" style={{ color: 'var(--terracotta-dark)', marginBottom: '6px' }}>
        Why not just ask a chatbot?
      </p>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)',
        color: 'var(--ink)', lineHeight: 1.15, letterSpacing: '-0.01em', margin: '0 0 6px',
      }}>
        Advice is free now. The rest is not.
      </h2>
      <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 16px' }}>
        A chatbot waits for your next question. This is built around one family, your child takes part, and it checks back in.
      </p>

      <div role="table" style={{ position: 'relative' }}>
        {/* The lifted column behind our ticks, as the paid column on the best
            paywalls is: one tinted card running the full height of the table. */}
        <div aria-hidden style={{
          position: 'absolute', top: 0, bottom: 8, right: 0, width: COL,
          background: 'var(--butter-lt)', border: '1.5px solid var(--butter)', borderRadius: 'var(--radius-tile)',
        }} />
        <div role="row" style={{ display: 'grid', gridTemplateColumns: `minmax(0, 1fr) ${COL} ${COL}`, alignItems: 'end', position: 'relative', paddingBottom: 8 }}>
          <span role="columnheader" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>What you get</span>
          <span role="columnheader" style={{ gridColumn: 2, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: 'var(--ink-muted)', lineHeight: 1.3, overflowWrap: 'break-word' }}>
            A free chatbot
          </span>
          <span role="columnheader" style={{ gridColumn: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 10, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: 'var(--ink)', lineHeight: 1.3, textAlign: 'center', overflowWrap: 'break-word', minWidth: 0 }}>
            <Image src="/digi-squad/DiGi-star-3d.png" alt="" width={26} height={26} />
            Guided Childhood
          </span>
        </div>
        {ROWS.map(r => (
          <div role="row" key={r.label} style={{ display: 'grid', gridTemplateColumns: `minmax(0, 1fr) ${COL} ${COL}`, alignItems: 'center', position: 'relative', borderTop: '1px solid var(--border)', padding: '12px 0' }}>
            <span role="cell" style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 600, lineHeight: 1.4, paddingRight: 10, overflowWrap: 'anywhere', minWidth: 0 }}>{r.label}</span>
            <span role="cell" style={{ textAlign: 'center' }}><Mark yes={r.chatbot} label="A free chatbot" /></span>
            <span role="cell" style={{ textAlign: 'center' }}><Mark yes label="Guided Childhood" /></span>
          </div>
        ))}
      </div>
    </section>
  )
}
