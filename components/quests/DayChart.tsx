import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import { HAPPY, CRAYON } from '@gc/shared/happy-news'
import { jobIconFor } from '@/lib/quests/job-icon'
import { dayRowFont, daySizing, dueLabel, jobSections, type ChartSection } from '@/lib/quests/after-school'
import { HappyStar } from '@/components/quests/AfterSchoolChart'

// The day sheet (Justin, 3 December 2026, choosing between two mock ups:
// "Build best option you think works the best").
//
// One day on one A4 sheet for a child who cannot read yet. The weekly chart
// asks a five year old to find today's column among seven; this asks nothing:
// the day runs down the page, a sun, a school bag and a moon say which part
// of it you are in, and every job is a drawing, a few big words and ONE
// circle. The butter bar under the home from school jobs is the rule the
// timer already keeps (app/api/quests/time/start, 'chores first'), drawn
// where the child meets it.
//
// It is the same jobs in the same order as the weekly chart, so the photo
// reader's rows mean the same thing on both, and a photo of this sheet goes
// through the same confirm and approve path. Nothing new underneath.
//
// Sized in container units like the weekly chart, so one component is the
// small preview in the app and the full A4 on the print page.

const RAIL: Record<ChartSection['key'], HappyIconName> = { morning: 'sun', after: 'bag', evening: 'moon', other: 'star', bonus: 'star' }
const TINT: Record<ChartSection['key'], string> = {
  morning: `color-mix(in srgb, ${CRAYON.sky} 34%, white)`,
  after: HAPPY.butterLt,
  evening: `color-mix(in srgb, ${CRAYON.teal} 34%, white)`,
  other: HAPPY.cream,
  bonus: HAPPY.pink,
}

export type DayChartProps = {
  name: string
  sections: ChartSection[]
  qr: string | null
  /** The weekly chart's live map, keyed `${questId}|${dayIndex}`, Monday 0. Only today's entries are read. */
  live?: Record<string, 'approved' | 'pending'>
  /** Monday 0 to Sunday 6. With `live`, today's done jobs fill their circle. */
  today?: number
}

export default function DayChart({ name, sections, qr, live, today }: DayChartProps) {
  const groups = jobSections(sections)
  const z = daySizing(sections)
  const { rowH, icon, circle } = z
  const edge = '0.4cqw solid var(--ink)'
  const title = `${name}'s`
  return (
    <div className="asc-sheet" style={{ containerType: 'inline-size', width: '100%', aspectRatio: '210 / 297', background: 'var(--white)', boxSizing: 'border-box', padding: '4cqw 4.5cqw 3.5cqw', display: 'flex', flexDirection: 'column', gap: '1.6cqw', overflow: 'hidden' }}>
      <style>{`.asc-ico svg { width: 100% !important; height: 100% !important; display: block; }`}</style>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${Math.min(9, 96 / (title.length + 4))}cqw`, lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', margin: '0 0 0.6cqw', whiteSpace: 'nowrap', color: 'var(--ink)' }}>
        <span style={{ color: HAPPY.coral }}>{title}</span> day
      </h2>

      {groups.map(s => (
        <section key={s.key} aria-label={s.title} style={{ flex: `${s.rows.length + (s.key === 'after' ? 0.8 : 0)} 1 0`, minHeight: 0, maxHeight: `${(s.rows.length + (s.key === 'after' ? 0.8 : 0)) * rowH}cqw`, display: 'flex', background: TINT[s.key], border: edge, borderRadius: '2.6cqw', overflow: 'hidden' }}>
          {/* The time of day, as a picture: the only label a non reader needs. */}
          <div style={{ width: '13cqw', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: edge, background: 'color-mix(in srgb, var(--white) 55%, transparent)' }}>
            <span className="asc-ico" role="img" aria-label={s.title} style={{ width: '9cqw', height: '9cqw', maxHeight: '80%', display: 'inline-flex' }}><HappyIcon name={RAIL[s.key]} size={96} /></span>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            {s.rows.map((r, i) => {
              const state = today === undefined ? undefined : live?.[`${r.id}|${today}`]
              const due = rowH >= 7.5 ? dueLabel(r.days) : null
              const { font, lines } = dayRowFont(r.title, !!due, z)
              return (
                <div key={r.id} style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: '2.2cqw', padding: '0 2.6cqw', borderTop: i ? '0.25cqw dashed var(--ink)' : 'none' }}>
                  <span className="asc-ico" style={{ width: `${icon}cqw`, height: `${icon}cqw`, flexShrink: 0, display: 'inline-flex' }}><HappyIcon name={jobIconFor(r.emoji, r.title)} size={96} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${font}cqw`, lineHeight: 1.1, color: 'var(--ink)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflowWrap: 'anywhere' }}>{r.title}</span>
                    {due && (
                      <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.9cqw', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginTop: '0.3cqw' }}>{due}</span>
                    )}
                  </span>
                  <span
                    aria-label={state === 'approved' ? 'Done' : state === 'pending' ? 'Ticked, waiting for a yes' : 'Not done yet'}
                    style={{ width: `${circle}cqw`, height: `${circle}cqw`, flexShrink: 0, borderRadius: '50%', border: `0.55cqw ${state === 'pending' ? 'dashed' : 'solid'} var(--ink)`, background: 'var(--white)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5cqw' }}
                  >
                    {state === 'approved' && <HappyStar fill={HAPPY.butter} />}
                  </span>
                </div>
              )
            })}
            {s.key === 'after' && (
              <div style={{ flex: 0.8, minHeight: 0, display: 'flex', alignItems: 'center', gap: '2.2cqw', padding: '0 2.6cqw', borderTop: edge, background: HAPPY.butter }}>
                <span className="asc-ico" style={{ width: `${icon * 0.85}cqw`, height: `${icon * 0.85}cqw`, flexShrink: 0, display: 'inline-flex' }}><HappyIcon name="tv" size={96} /></span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${Math.min(z.cap, 4.6)}cqw`, lineHeight: 1.1, color: 'var(--ink)' }}>All done? Screen time</span>
              </div>
            )}
          </div>
        </section>
      ))}

      <div style={{ flex: '0.001 1 0' }} />

      {/* For the grown up, once: how today gets into the app, and how the
          sheet is used again. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2cqw', border: edge, borderRadius: '2.2cqw', padding: '1.2cqw 2cqw', background: HAPPY.butterLt }}>
        <span className="asc-ico" style={{ width: '5.4cqw', height: '5.4cqw', display: 'inline-flex', flexShrink: 0 }}><HappyIcon name="camera" size={40} /></span>
        <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.9cqw', lineHeight: 1.15, color: 'var(--ink)' }}>
          Grown ups: snap this in the app at bedtime.
          <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '2.1cqw', color: 'var(--ink-soft)' }}>Keep it in a plastic wallet, wipe it clean, use it again tomorrow.</span>
        </span>
        {qr && (
          <span
            aria-label="QR code that opens the photo page in the app"
            style={{ width: '8cqw', height: '8cqw', display: 'block', flexShrink: 0 }}
            dangerouslySetInnerHTML={{ __html: qr.replace('<svg', '<svg width="100%" height="100%"') }}
          />
        )}
      </div>
    </div>
  )
}
