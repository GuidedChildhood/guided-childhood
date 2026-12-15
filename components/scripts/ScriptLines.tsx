import type { CSSProperties } from 'react'
import { sayThisParts, notThisParts, sentences } from '@/lib/scripts/chunks'

// A script's words as short lines, one sentence to a line, for every screen
// that is not the deck (the reader, the moment card, the printed fridge card).
//
// Justin, 15 December 2026, on the script screens: "ours looks a bit texty".
// The deck was done first; this carries the same split to the rest so a script
// reads the same wherever it is opened. Layout only. The words come from the
// scripts table and are never changed here, only broken where a sentence ends.
//
// Each screen passes its own type styles, because a phone card, a reader and
// a sheet of A4 share the split and nothing else.

type Styles = {
  line: CSSProperties
  // The small "When" stage direction and the "Or" between two versions.
  label: CSSProperties
  note?: CSSProperties
  gap?: number | string
}

export function SayLines({ text, line, label, note, gap = 10 }: Styles & { text: string }) {
  const { when, lines } = sayThisParts(text)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {when && (
        <p style={{ margin: 0, ...note }}>
          <span style={label}>When </span>{when}
        </p>
      )}
      {lines.map((l, i) => <p key={i} style={{ margin: 0, ...line }}>{l}</p>)}
    </div>
  )
}

export function NotLines({ text, line, label, gap = 6 }: Styles & { text: string }) {
  const parts = notThisParts(text)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {parts.map((p, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', gap }}>
          {i > 0 && <span style={label}>Or</span>}
          <p style={{ margin: 0, ...line }}>{p}</p>
        </div>
      ))}
    </div>
  )
}

// The before action as steps. A number only inside this one block, where the
// sentences really are done in order.
export function StepLines({ text, line, num, gap = 10 }: { text: string; line: CSSProperties; num: CSSProperties; gap?: number | string }) {
  const steps = sentences(text)
  if (steps.length < 2) return <p style={{ margin: 0, ...line }}>{text}</p>
  return (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap }}>
      {steps.map((s, i) => (
        <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span aria-hidden style={num}>{i + 1}</span>
          <p style={{ margin: 0, ...line }}>{s}</p>
        </li>
      ))}
    </ol>
  )
}
