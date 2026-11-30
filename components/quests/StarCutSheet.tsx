import { HAPPY } from '@gc/shared/happy-news'
import { CHART_DAYS, chartSizing, starsNeeded, type ChartSection } from '@/lib/quests/after-school'
import { DAY_COLOURS } from '@/components/quests/AfterSchoolChart'

// The stars to cut out, one A4 after each child's chart (Justin, 30 November
// 2026: "printable stars to cut out... will the chart look the best possible,
// happy news style"). One happy star for every box the week needs, in that
// day's colour, grouped by day so a Monday star goes in the Monday column, and
// cut the same size as the chart's boxes (chartSizing is the one copy of that
// size). Gold super stars for the Bonus row. Nothing spare, so there are no
// extra stars to stick on.
//
// The drawn faces and colour live here rather than on the chart, so the chart
// stays plain enough to read across a kitchen and the cutting and sticking is
// the treat. Same container units as the chart, so the preview and the print
// are the same size relative to the sheet.

function HappyStar({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden>
      <path
        d="M20 3.5l4.9 10 11 1.5-8 7.7 2 10.9L20 28.4l-9.9 5.2 2-10.9-8-7.7 11-1.5z"
        fill={fill} stroke={HAPPY.ink} strokeWidth="2" strokeLinejoin="round"
      />
      <circle cx="16.6" cy="19.2" r="1.5" fill={HAPPY.ink} />
      <circle cx="23.4" cy="19.2" r="1.5" fill={HAPPY.ink} />
      <path d="M16.4 23.2c1.9 2.2 5.3 2.2 7.2 0" fill="none" stroke={HAPPY.ink} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function StarRow({ label, colour, count, size, labelText }: { label: string; colour: string; count: number; size: number; labelText: string }) {
  const cell = size + 2.4
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.6cqw', marginBottom: '1.4cqw' }}>
      <span style={{ flexShrink: 0, width: '12cqw', background: colour, color: labelText, borderRadius: '1.6cqw', textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.4cqw', padding: '0.9cqw 0', marginTop: `${(cell - 4.6) / 2}cqw` }}>
        {label}
      </span>
      <span style={{ display: 'flex', flexWrap: 'wrap', flex: 1, minWidth: 0 }}>
        {Array.from({ length: count }, (_, i) => (
          <span key={i} aria-label={`${label} star to cut out`} style={{ width: `${cell}cqw`, height: `${cell}cqw`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '0.25cqw dashed var(--ink-light)', borderRadius: '50%', boxSizing: 'border-box', marginRight: '0.4cqw', marginBottom: '0.4cqw' }}>
            <span style={{ width: `${size}cqw`, height: `${size}cqw`, display: 'block' }}><HappyStar fill={colour} /></span>
          </span>
        ))}
      </span>
    </div>
  )
}

export default function StarCutSheet({ name, sections }: { name: string; sections: ChartSection[] }) {
  const { perDay, bonus } = starsNeeded(sections)
  const supers = bonus
  // The chart's own box size, so each star fits its box. A very long week
  // would run off the page at that size, so it shrinks just enough to fit:
  // a star a little small for its box beats a sheet that loses Friday.
  const { box } = chartSizing(sections)
  const lines = (n: number, s: number) => Math.ceil(n / Math.max(1, Math.floor(77 / (s + 2.8))))
  const height = (s: number) => [...perDay, supers].reduce((h, n) => h + (n ? lines(n, s) * (s + 2.8) + 1.4 : 0), 0)
  let size = box
  while (size > 4 && height(size) > 104) size -= 0.2

  return (
    <div className="asc-sheet" style={{ containerType: 'inline-size', width: '100%', aspectRatio: '210 / 297', background: 'var(--white)', boxSizing: 'border-box', padding: '4.5cqw', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '7cqw', lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', margin: '0 0 1.4cqw', color: 'var(--ink)', overflowWrap: 'anywhere' }}>
        {name}&apos;s <span style={{ color: HAPPY.coral }}>stars</span> to cut out
      </h2>
      <p style={{ fontSize: '2.5cqw', color: 'var(--ink-soft)', textAlign: 'center', lineHeight: 1.4, margin: '0 0 3cqw' }}>
        Cut round the dotted circles. When a job is done, stick that day&apos;s star in its box.
      </p>

      {CHART_DAYS.map((d, i) => perDay[i] > 0 && (
        <StarRow key={d} label={d.toUpperCase()} colour={DAY_COLOURS[i]} labelText={i < 4 ? HAPPY.cream : HAPPY.ink} count={perDay[i]} size={size} />
      ))}
      {supers > 0 && <StarRow label="BONUS" colour={HAPPY.butter} labelText={HAPPY.ink} count={supers} size={size} />}

      <div style={{ flex: 1 }} />
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.6cqw', color: 'var(--ink)', textAlign: 'center', margin: 0 }}>
        Glue stick or a dot of Blu Tack holds them. Photograph the chart in the app and the stars count.
      </p>
    </div>
  )
}
