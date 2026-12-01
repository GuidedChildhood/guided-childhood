'use client'

import HappyIcon from '@/components/kid/HappyIcon'
import { HAPPY, Sticker } from '@/components/kid/HappyNewsBits'
import { DAY_COLOURS, DAY_TEXT, HappyStar, Star } from '@/components/quests/AfterSchoolChart'
import { jobIconFor } from '@/lib/quests/job-icon'
import { scheduleLabel } from '@/lib/quests/due'
import { CHART_DAYS, type ChartSection } from '@/lib/quests/after-school'

// The one chart, in the app (Justin, 30 November 2026: "we seem to have two
// versions, over complicated, needs to all be one that matches app
// appearance").
//
// Until now the page had a list of jobs AND, further down, a small copy of the
// printed chart. Two pictures of the same week. This is the only one: the
// chart IS the job list. Same sections, same rows, same order and the same day
// colours as the A4 sheet, drawn in the app's own cards and type so it reads
// like the rest of the app rather than a shrunk piece of paper.
//
// Every box says how that day went, whichever way it got done:
//   filled star   done and agreed (the child's tick you said yes to, your own
//                 tap here, or a box the Sunday photo read off the fridge)
//   dashed star   the child ticked it in their app and it is waiting for you
//   outline star  due and not done yet; tap it to mark it done
//   faint star    later this week, not tappable yet
//   short bar     not due that day
// Tap a filled star to take it back (a slip), tap a dashed one to say yes.
// The approve route counts a job once per day, so the app and the fridge can
// both be used in the same week and nothing doubles.

export type BoxState = 'approved' | 'pending'

export type BoardRowExtra = { schedule?: string | null; scheduleDays?: number[] | null; blocksScreens?: boolean | null }

type Props = {
  sections: ChartSection[]
  /** `${questId}|${dayIndex}` to the tick's state, this star week. */
  live: Record<string, BoxState>
  /** Monday 0 to Sunday 6, or -1 when today is outside this star week. */
  todayIdx: number
  extras: Record<string, BoardRowExtra>
  busyKey: string | null
  openRow: string | null
  onBox: (rowId: string, dayIdx: number, state: BoxState | undefined) => void
  onOpen: (rowId: string | null) => void
  /** The settings for an open row, drawn under it. */
  renderSettings: (rowId: string) => React.ReactNode
  /** The add row and ideas at the foot of each section. */
  renderFoot: (key: ChartSection['key']) => React.ReactNode
}

// Each section is a page of the paper (1 December 2026, "make it happy news"):
// white stock, a band of colour across the top and the point of the section on
// a tilted sticker, the same finish as the star chart builder.
const SECTION_LOOK: Record<'after' | 'other', { icon: 'lock' | 'star' | 'jobs'; band: string; accent: 'coral' | 'green'; sticker: string; title: string; sub: string }> = {
  // The sticker used to say "Before screens" over every row, including a job
  // whose Before screens switch was off (Justin's screenshot, 1 December 2026).
  // The section is WHEN, the lock on a row is WHETHER it holds screens.
  after: { icon: 'jobs', band: HAPPY.coral, accent: 'coral', sticker: 'First jobs', title: 'After school', sub: 'A lock holds screens' },
  other: { icon: 'star', band: HAPPY.green, accent: 'green', sticker: 'Stars to earn', title: 'Other jobs', sub: 'No screens held' },
}

export default function JobsChartBoard({ sections, live, todayIdx, extras, busyKey, openRow, onBox, onOpen, renderSettings, renderFoot }: Props) {
  const shown = (['after', 'other'] as const).map(key => ({ key, rows: sections.find(s => s.key === key)?.rows ?? [] }))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {shown.map(({ key, rows }) => {
        const look = SECTION_LOOK[key]
        return (
          <section key={key} aria-label={`${look.title}, ${look.sticker.toLowerCase()}`} style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift-deep)', overflow: 'hidden' }}>
            <div aria-hidden style={{ height: 8, background: look.band, borderBottom: 'var(--edge)' }} />
            <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--ink-light)' }}>
              <span aria-hidden style={{ width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: 'var(--butter-lt)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <HappyIcon name={look.icon} size={26} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15 }}>{look.title}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>{look.sub}</span>
              </span>
              <Sticker accent={look.accent} rotate={-5} size="sm" style={{ flexShrink: 0 }}>{look.sticker}</Sticker>
            </header>

            {rows.length > 0 && (
              <div aria-hidden style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, padding: '10px 12px 2px' }}>
                {CHART_DAYS.map((d, i) => (
                  <span key={d} style={{
                    background: DAY_COLOURS[i], color: DAY_TEXT[i], borderRadius: 10, textAlign: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xs)', letterSpacing: '0.04em', padding: '5px 0',
                    outline: i === todayIdx ? '2.5px solid var(--ink)' : 'none', outlineOffset: 1,
                  }}>
                    {i === todayIdx ? 'TODAY' : d.toUpperCase()}
                  </span>
                ))}
              </div>
            )}

            {rows.map(r => {
              const extra = extras[r.id] ?? {}
              const isOpen = openRow === r.id
              const doneCount = r.days.reduce((n, due, i) => n + (due && live[`${r.id}|${i}`] === 'approved' ? 1 : 0), 0)
              const dueCount = r.days.filter(Boolean).length
              return (
                <div key={r.id} style={{ borderTop: '1px solid var(--ink-light)', padding: '8px 12px 12px', background: isOpen ? 'var(--cream)' : 'var(--white)' }}>
                  <button
                    type="button" onClick={() => onOpen(isOpen ? null : r.id)} aria-expanded={isOpen}
                    aria-label={`${r.title}, ${doneCount} of ${dueCount} done this week. Change it`}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
                  >
                    <HappyIcon name={jobIconFor(r.emoji, r.title)} size={28} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2, overflowWrap: 'anywhere' }}>{r.title}</span>
                      <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                        {extra.blocksScreens && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, marginRight: 6, verticalAlign: 'middle' }}>
                            <HappyIcon name="lock" size={14} />
                            <span style={{ fontWeight: 700, color: 'var(--ink)' }}>before screens</span>
                          </span>
                        )}
                        {scheduleLabel(extra.schedule ?? null, extra.scheduleDays ?? null)} · {doneCount} of {dueCount}{/* design-ok: a middle dot between two facts on one row */}
                      </span>
                    </span>
                    <span aria-hidden style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>›</span>
                  </button>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginTop: 6 }}>
                    {r.days.map((due, i) => {
                      const state = live[`${r.id}|${i}`]
                      const colour = DAY_COLOURS[i]
                      const box: React.CSSProperties = { height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }
                      if (!due) {
                        return <span key={i} aria-hidden style={box}><span style={{ width: 14, height: 3, borderRadius: 2, background: 'var(--ink-light)' }} /></span>
                      }
                      const future = todayIdx >= 0 && i > todayIdx
                      if (future && !state) {
                        return (
                          <span key={i} aria-hidden style={{ ...box, border: '2px solid var(--ink-light)', opacity: 0.55 }}>
                            <span style={{ width: 22, height: 22, display: 'block' }}><Star colour={colour} /></span>
                          </span>
                        )
                      }
                      const key = `${r.id}|${i}`
                      const label = state === 'approved'
                        ? `${r.title}, ${CHART_DAYS[i]}: done. Tap to take back`
                        : state === 'pending'
                          ? `${r.title}, ${CHART_DAYS[i]}: ticked in the app. Tap to say yes`
                          : `${r.title}, ${CHART_DAYS[i]}: tap to mark done`
                      return (
                        <button
                          key={i} type="button" aria-label={label} aria-pressed={state === 'approved'}
                          disabled={busyKey === key}
                          onClick={() => onBox(r.id, i, state)}
                          style={{
                            ...box, cursor: 'pointer', padding: 0, width: '100%',
                            background: state === 'approved' ? colour : state === 'pending' ? 'var(--butter-lt)' : 'var(--white)',
                            border: state === 'pending' ? '2.5px dashed var(--ink)' : state === 'approved' ? 'var(--edge)' : `2.5px solid ${colour}`,
                            boxShadow: state === 'approved' ? 'none' : '0 3px 0 var(--ink-light)',
                            opacity: busyKey === key ? 0.5 : 1,
                          }}
                        >
                          <span aria-hidden style={{ width: 26, height: 26, display: 'block' }}>
                            {state === 'approved'
                              ? <HappyStar fill="var(--white)" />
                              : <Star colour={state === 'pending' ? 'var(--ink)' : colour} waiting={state === 'pending'} />}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {isOpen && <div style={{ marginTop: 10 }}>{renderSettings(r.id)}</div>}
                </div>
              )
            })}

            {renderFoot(key)}
          </section>
        )
      })}
    </div>
  )
}
