'use client'

import HappyIcon from '@/components/kid/HappyIcon'
import { DAY_COLOURS, DAY_TEXT, HappyStar, Star } from '@/components/quests/AfterSchoolChart'
import { jobIconFor } from '@/lib/quests/job-icon'
import { scheduleLabel } from '@/lib/quests/due'
import { CHART_DAYS, CHART_SLOTS, type ChartSection, type ChartSlot } from '@/lib/quests/after-school'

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
  /** The add row and ideas at the foot of a section. */
  renderFoot: (key: ChartSlot) => React.ReactNode
  /** The section whose rows are showing their up and down arrows, if any. */
  ordering: ChartSlot | null
  onOrdering: (key: ChartSlot | null) => void
  /** Move a row one place up (-1) or down (1) within its section. */
  onMove: (key: ChartSlot, rowId: string, dir: -1 | 1) => void
}

// In the order a day runs (Justin, 1 December 2026: "should be time order,
// noting after school, evening"). After school and Any time always show,
// because they are where jobs are added; the other two appear once they
// hold a job (a row's settings can move it there).
const SECTION_LOOK: Record<ChartSlot, { icon: 'sun' | 'lock' | 'bed' | 'star'; tint: string; title: string; sub: string; always: boolean }> = {
  morning: { icon: 'sun', tint: 'var(--tint-blue)', title: 'Before school', sub: 'The start of the day', always: false },
  after: { icon: 'lock', tint: 'var(--butter-lt)', title: 'After school', sub: 'A lock means screens wait for it', always: true },
  evening: { icon: 'bed', tint: 'var(--tint-sage)', title: 'Before bed', sub: 'The end of the day', always: false },
  other: { icon: 'star', tint: 'var(--cream)', title: 'Any time', sub: 'Stars to earn, whenever it suits', always: true },
  bonus: { icon: 'star', tint: 'var(--pastel-pink)', title: 'Bonus stars', sub: 'Extras, any day. Real stars, never a must', always: false },
}

export default function JobsChartBoard({ sections, live, todayIdx, extras, busyKey, openRow, onBox, onOpen, renderSettings, renderFoot, ordering, onOrdering, onMove }: Props) {
  const shown = CHART_SLOTS
    .map(slot => ({ key: slot.key, rows: sections.find(s => s.key === slot.key)?.rows ?? [] }))
    .filter(s => s.rows.length > 0 || SECTION_LOOK[s.key].always)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {shown.map(({ key, rows }) => {
        const look = SECTION_LOOK[key]
        const moving = ordering === key
        return (
          <section key={key} aria-label={look.title} style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift-deep)', overflow: 'hidden' }}>
            <div aria-hidden style={{ height: 8, background: look.tint, borderBottom: 'var(--edge)' }} />
            <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--ink-light)' }}>
              <span aria-hidden style={{ width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: 'var(--butter-lt)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <HappyIcon name={look.icon} size={26} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.15 }}>{look.title}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>{moving ? 'Use the arrows, then tap Done' : look.sub}</span>
              </span>
              {rows.length > 1 && (
                <button
                  type="button" aria-pressed={moving} onClick={() => onOrdering(moving ? null : key)}
                  style={{ flexShrink: 0, minHeight: 44, padding: '8px 14px', borderRadius: 'var(--radius-pill)', border: 'var(--edge)', background: moving ? 'var(--butter)' : 'var(--white)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink)', whiteSpace: 'nowrap' }}
                >
                  {moving ? 'Done' : 'Order'}
                </button>
              )}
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

            {rows.map((r, rowIdx) => {
              const extra = extras[r.id] ?? {}
              const isOpen = openRow === r.id
              const doneCount = r.days.reduce((n, due, i) => n + (due && live[`${r.id}|${i}`] === 'approved' ? 1 : 0), 0)
              const dueCount = r.days.filter(Boolean).length
              return (
                <div key={r.id} style={{ borderTop: '1px solid var(--ink-light)', padding: '8px 12px 12px', background: isOpen ? 'var(--cream)' : 'var(--white)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button" onClick={() => onOpen(isOpen ? null : r.id)} aria-expanded={isOpen} disabled={moving}
                      aria-label={`${r.title}, ${doneCount} of ${dueCount} done this week. Change it`}
                      style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, background: 'none', border: 'none', padding: 0, cursor: moving ? 'default' : 'pointer', textAlign: 'left' }}
                    >
                      <HappyIcon name={jobIconFor(r.emoji, r.title)} size={28} />
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2, overflowWrap: 'anywhere' }}>{r.title}</span>
                        <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                          {scheduleLabel(extra.schedule ?? null, extra.scheduleDays ?? null)} · {doneCount} of {dueCount} this week{extra.blocksScreens ? ' · before screens' : ''}{/* design-ok: a middle dot between facts on one row */}
                        </span>
                      </span>
                      {!moving && <span aria-hidden style={{ fontSize: 'var(--text-lg)', color: 'var(--ink-muted)', transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>›</span>}
                    </button>
                    {moving && ([-1, 1] as const).map(dir => {
                      const off = dir === -1 ? rowIdx === 0 : rowIdx === rows.length - 1
                      return (
                        <button
                          key={dir} type="button" disabled={off || busyKey === 'order'}
                          aria-label={`Move ${r.title} ${dir === -1 ? 'up' : 'down'}`}
                          onClick={() => onMove(key, r.id, dir)}
                          style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'var(--edge)', background: off ? 'var(--cream)' : 'var(--butter)', opacity: off ? 0.4 : 1, cursor: off ? 'default' : 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1 }}
                        >
                          <span aria-hidden>{dir === -1 ? '↑' : '↓'}</span>
                        </button>
                      )
                    })}
                  </div>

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
