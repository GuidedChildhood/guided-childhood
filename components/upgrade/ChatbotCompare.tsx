import Image from 'next/image'

// ── A FREE CHATBOT, SIDE BY SIDE WITH US ────────────────────────────────────
//
// Justin, 28 November 2026: "I'm concerned that my service will just be a push
// button on AI as it keeps improving and no one will pay." The upgrade page
// already named what a chatbot cannot do (WhatAChatbotCannot, PR 1328), but as
// the fourth block, under an eleven item parts list, in the same look as
// everything round it. This makes it the argument at the price.
//
// TWO CARDS, NOT A TABLE (22 December 2026). It was seven rows by three
// columns, and on Justin's own iPhone at Larger Text the two headings printed
// over each other and every label broke into four lines. "This page needs to be
// better designed." Now: what a free chatbot gives, then what is only here. It
// holds at any text size because nothing sits beside anything.
//
// FAIR IN BOTH DIRECTIONS. The chatbot gets its tick first, because
// general advice really is free now and a parent knows it. A page that pretends
// otherwise is the first line they stop believing. Every line of ours has the same
// proof path as WhatAChatbotCannot (read its header before changing a line), plus
// the programme row: the five stages and the daily ten minutes are the pathway
// itself (lib/stages, the daily session).

const ONLY_HERE = [
  'Remembers your family and what worked',
  'Checks back in to see how it went',
  'Gives your child their own app',
  'Has a plan for every age to sixteen',
  'Shows whether the worry is getting better',
  'Has scripts from the research, ready to print',
]

function Line({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <li style={{ display: 'grid', gridTemplateColumns: '1.35rem minmax(0, 1fr)', gap: 10, alignItems: 'start' }}>
      <svg aria-hidden viewBox="0 0 24 24" style={{ width: '1.35rem', height: '1.35rem', marginTop: '0.12em' }} fill="none" stroke={strong ? 'var(--ink)' : 'var(--ink-soft)'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7" />
      </svg>
      <span style={{ fontSize: 'var(--text-md)', fontWeight: strong ? 700 : 500, color: 'var(--ink)', lineHeight: 1.4 }}>{children}</span>
    </li>
  )
}

const HEAD: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2, margin: 0,
}
const LIST: React.CSSProperties = { listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 11 }

export default function ChatbotCompare() {
  return (
    <section aria-label="A free chatbot compared with Guided Childhood" style={{ marginBottom: 32 }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)',
        color: 'var(--ink)', lineHeight: 1.12, letterSpacing: '-0.02em', margin: '0 0 16px', textWrap: 'balance',
      }}>
        Advice is free now. The rest is not.
      </h2>
      <div style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '18px 20px', marginBottom: 12 }}>
        <h3 style={HEAD}>A free chatbot</h3>
        <ul style={LIST}><Line>Good general advice, when you ask</Line></ul>
      </div>
      <div style={{ background: 'var(--butter-lt)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-card)', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Image src="/digi-squad/DiGi-star-3d.png" alt="" width={36} height={36} style={{ flexShrink: 0 }} />
          <h3 style={HEAD}>Guided Childhood does that, and</h3>
        </div>
        <ul style={LIST}>{ONLY_HERE.map(l => <Line key={l} strong>{l}</Line>)}</ul>
      </div>
    </section>
  )
}
