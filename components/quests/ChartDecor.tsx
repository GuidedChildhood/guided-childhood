import { HAPPY, CRAYON } from '@gc/shared/happy-news'
import type { DecorMotif } from '@/lib/quests/chart-extras'

// The month's decoration on the star chart (Justin, 1 December 2026: "the
// happy news design needs to be there for each week, so if in December some
// happy news type decoration"). Small drawn things in the Happy News hand:
// one ink line, a crayon fill, nothing shaded. Which three a month gets is in
// lib/quests/chart-extras.ts; this file only knows how to draw them.

const INK = HAPPY.ink
const line = { stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

const DRAW: Record<DecorMotif, React.ReactNode> = {
  snowflake: (
    <g {...line} fill="none" stroke={HAPPY.sky} strokeWidth={2.6}>
      <path d="M20 5v30M7 12.5l26 15M7 27.5l26-15" />
      <path d="M16 8l4 3 4-3M16 32l4-3 4 3" />
    </g>
  ),
  tree: (
    <g {...line}>
      <path d="M20 4l8 10h-4l7 9h-5l7 9H7l7-9H9l7-9h-4z" fill={HAPPY.green} />
      <rect x="17.5" y="32" width="5" height="5" fill={HAPPY.butterDark} />
      <circle cx="20" cy="4.5" r="2.2" fill={HAPPY.butter} />
    </g>
  ),
  bauble: (
    <g {...line}>
      <rect x="17" y="5" width="6" height="4" rx="1" fill={HAPPY.butter} />
      <circle cx="20" cy="23" r="12" fill={HAPPY.coral} />
      <path d="M9.5 19c7 3 14 3 21 0" fill="none" stroke={HAPPY.cream} />
    </g>
  ),
  heart: (
    <path {...line} d="M20 34C8 25 5 19 5 14a7.5 7.5 0 0 1 15-2 7.5 7.5 0 0 1 15 2c0 5-3 11-15 20z" fill={HAPPY.coral} />
  ),
  flower: (
    <g {...line}>
      {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="20" cy="10" rx="5" ry="7" fill={HAPPY.butter} transform={`rotate(${a} 20 20)`} />)}
      <circle cx="20" cy="20" r="4.5" fill={HAPPY.coral} />
    </g>
  ),
  drop: (
    <path {...line} d="M20 5c6 9 10 14 10 20a10 10 0 0 1-20 0c0-6 4-11 10-20z" fill={HAPPY.sky} />
  ),
  sun: (
    <g {...line}>
      <path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M8 32l3.5-3.5M28.5 11.5L32 8" fill="none" />
      <circle cx="20" cy="20" r="8.5" fill={HAPPY.butter} />
    </g>
  ),
  lolly: (
    <g {...line}>
      <rect x="18" y="26" width="4" height="11" rx="1.5" fill={HAPPY.butterLt} />
      <path d="M11 13a9 9 0 0 1 18 0v15H11z" fill={CRAYON.pink} />
      <path d="M11 20h18" fill="none" />
    </g>
  ),
  leaf: (
    <g {...line}>
      <path d="M8 32C6 16 16 6 33 6c1 16-8 27-25 26z" fill={HAPPY.butterDark} />
      <path d="M8 32L26 13" fill="none" />
    </g>
  ),
  pencil: (
    <g {...line}>
      <path d="M8 32l3-9L27 7l6 6-16 16z" fill={HAPPY.butter} />
      <path d="M8 32l9-3-6-6z" fill={HAPPY.cream} />
      <path d="M24 10l6 6" fill="none" />
    </g>
  ),
  pumpkin: (
    <g {...line}>
      <path d="M20 10c2-4 4-5 6-5" fill="none" stroke={HAPPY.green} strokeWidth={2.6} />
      <ellipse cx="20" cy="23" rx="15" ry="12" fill={HAPPY.coral} />
      <path d="M20 11c-5 3-5 21 0 24M20 11c5 3 5 21 0 24" fill="none" />
    </g>
  ),
  sparkle: (
    <g {...line}>
      <path d="M20 4l3.5 12.5L36 20l-12.5 3.5L20 36l-3.5-12.5L4 20l12.5-3.5z" fill={HAPPY.butter} />
    </g>
  ),
  star: (
    <path {...line} d="M20 4.5l4.6 9.6 10.5 1.4-7.7 7.3 1.9 10.4L20 28.2l-9.3 5 1.9-10.4-7.7-7.3 10.5-1.4z" fill={HAPPY.butter} />
  ),
}

/**
 * A row of the month's motifs. `size` is in container widths, like the chart;
 * pass `unit="px"` on an app screen, which has no sheet to measure against.
 */
export default function ChartDecor({ motifs, size = 4, flip = false, unit = 'cqw' }: { motifs: DecorMotif[]; size?: number; flip?: boolean; unit?: 'cqw' | 'px' }) {
  const order = flip ? [...motifs].reverse() : motifs
  return (
    <span aria-hidden style={{ display: 'inline-flex', alignItems: 'center', gap: `${size * 0.3}${unit}` }}>
      {order.map((m, i) => (
        <svg key={i} viewBox="0 0 40 40" style={{ width: `${size}${unit}`, height: `${size}${unit}`, display: 'block', flexShrink: 0, transform: `rotate(${(i - 1) * (flip ? -9 : 9)}deg)` }}>
          {DRAW[m]}
        </svg>
      ))}
    </span>
  )
}
