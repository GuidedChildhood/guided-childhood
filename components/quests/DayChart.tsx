import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import { HAPPY, CRAYON } from '@gc/shared/happy-news'
import { jobIconFor } from '@/lib/quests/job-icon'
import { dayRowFont, daySizing, dueLabel, jobSections, type ChartSection } from '@/lib/quests/after-school'
import { HappyStar, RainbowTitle, THEME_COLOUR } from '@/components/quests/AfterSchoolChart'
import JobPicture from '@/components/quests/JobPicture'
import ChartDecor from '@/components/quests/ChartDecor'
import { themeForWeek } from '@/lib/quests/chart-extras'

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
// THE HAPPY NEWS LOOK (Justin, 3 December 2026: "super cool happy news paper
// type look"). The same hand as the weekly chart and the Happy News front
// page: a title with a crayon colour a letter, the month's drawings tilted in
// the corners, every group a sticker with a solid ink shadow, the time of day
// on a big colour disc, a different crayon ring round each circle, and a
// Planet Friend at the foot. All of it is our own drawn art and the approved
// character files, never a generated picture: line drawings print sharp on a
// home printer, and a regenerated character is not our character.
//
// Sized in container units like the weekly chart, so one component is the
// small preview in the app and the full A4 on the print page.

const RAIL: Record<ChartSection['key'], HappyIconName> = { morning: 'sun', after: 'bag', evening: 'moon', other: 'star', bonus: 'star' }
const DISC: Record<ChartSection['key'], string> = { morning: HAPPY.butter, after: CRAYON.sky, evening: HAPPY.pink, other: CRAYON.green, bonus: HAPPY.butter }
const RING = [HAPPY.coral, HAPPY.sky, HAPPY.green, HAPPY.butterDark, CRAYON.pink, CRAYON.teal]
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
  /** The star week, for the month's colours and drawings. */
  week: string
  /** The Planet Friend at the foot: the approved character file for this child's stage. */
  friend?: { name: string; img: string }
}

export default function DayChart({ name, sections, qr, live, today, week, friend }: DayChartProps) {
  const groups = jobSections(sections)
  const z = daySizing(sections)
  const { rowH, icon, circle } = z
  const edge = '0.4cqw solid var(--ink)'
  const title = `${name.toUpperCase()}'S DAY`
  const theme = themeForWeek(week)
  const corner = Array.from({ length: 4 }, (_, i) => theme.extras[i % theme.extras.length])
  let n = 0
  return (
    <div className="asc-sheet" style={{ containerType: 'inline-size', width: '100%', aspectRatio: '210 / 297', background: 'var(--white)', boxSizing: 'border-box', padding: '4cqw 4.5cqw 3.5cqw', display: 'flex', flexDirection: 'column', gap: '2.4cqw', overflow: 'hidden', position: 'relative' }}>
      <style>{`.asc-ico svg { width: 100% !important; height: 100% !important; display: block; }`}</style>
      {/* The month in the top corners, tilted, as on the weekly chart. */}
      <span aria-hidden style={{ position: 'absolute', left: '2cqw', top: '1.6cqw', display: 'flex', alignItems: 'flex-start', gap: '0.6cqw', transform: 'rotate(-8deg)' }}>
        <ChartDecor motifs={[corner[0]]} size={9} /><span style={{ marginTop: '5cqw' }}><ChartDecor motifs={[corner[2]]} size={5} /></span>
      </span>
      <span aria-hidden style={{ position: 'absolute', right: '2cqw', top: '1.6cqw', display: 'flex', alignItems: 'flex-start', gap: '0.6cqw', transform: 'rotate(8deg)' }}>
        <span style={{ marginTop: '5cqw' }}><ChartDecor motifs={[corner[3]]} size={5} /></span><ChartDecor motifs={[corner[1]]} size={9} />
      </span>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${Math.min(10.5, 100 / title.length)}cqw`, lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', margin: '0.4cqw 0 0', whiteSpace: 'nowrap' }}>
        <RainbowTitle text={title} colours={theme.title.map(c => THEME_COLOUR[c])} />
      </h2>

      {groups.map(s => (
        <section key={s.key} aria-label={s.title} style={{ flex: `${s.rows.length + (s.key === 'after' ? 0.8 : 0)} 1 0`, minHeight: 0, maxHeight: `${(s.rows.length + (s.key === 'after' ? 0.8 : 0)) * rowH}cqw`, display: 'flex', background: TINT[s.key], border: edge, borderRadius: '2.6cqw', overflow: 'hidden', boxShadow: '0 0.8cqw 0 var(--ink)' }}>
          {/* The time of day, as a picture: the only label a non reader needs. */}
          <div style={{ width: '13cqw', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: edge, background: 'color-mix(in srgb, var(--white) 55%, transparent)' }}>
            <span role="img" aria-label={s.title} style={{ width: `${Math.min(10.4, rowH * s.rows.length * 0.86)}cqw`, aspectRatio: '1', borderRadius: '50%', background: DISC[s.key], border: edge, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="asc-ico" style={{ width: '70%', height: '70%', display: 'inline-flex' }}><HappyIcon name={RAIL[s.key]} size={96} /></span>
            </span>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            {s.rows.map((r, i) => {
              const state = today === undefined ? undefined : live?.[`${r.id}|${today}`]
              const due = rowH >= 9 ? dueLabel(r.days) : null
              const { font, lines } = dayRowFont(r.title, !!due, z)
              const ring = RING[n++ % RING.length]
              return (
                <div key={r.id} style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: '2.2cqw', padding: '0 2.6cqw', borderTop: i ? '0.25cqw dashed var(--ink)' : 'none' }}>
                  <span className="asc-ico" style={{ width: `${icon}cqw`, height: `${icon}cqw`, flexShrink: 0, display: 'inline-flex' }}><JobPicture name={jobIconFor(r.emoji, r.title)} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${font}cqw`, lineHeight: 1.1, color: 'var(--ink)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflowWrap: 'anywhere' }}>{r.title}</span>
                    {due && (
                      <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.9cqw', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginTop: '0.3cqw' }}>{due}</span>
                    )}
                  </span>
                  <span
                    aria-label={state === 'approved' ? 'Done' : state === 'pending' ? 'Ticked, waiting for a yes' : 'Not done yet'}
                    style={{ width: `${circle}cqw`, height: `${circle}cqw`, flexShrink: 0, borderRadius: '50%', border: `0.9cqw ${state === 'pending' ? 'dashed' : 'solid'} ${ring}`, outline: '0.3cqw solid var(--ink)', background: 'var(--white)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.4cqw' }}
                  >
                    {state === 'approved' && <HappyStar fill={ring} />}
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
          sheet is used again. The Planet Friend cheers from the corner. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.6cqw' }}>
        {friend && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={friend.img} alt={friend.name} style={{ width: '11cqw', height: '11cqw', objectFit: 'contain', flexShrink: 0, transform: 'rotate(-6deg)' }} />
        )}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '1.8cqw', border: edge, borderRadius: '2.6cqw', padding: '1.2cqw 2cqw', background: HAPPY.butterLt, boxShadow: '0 0.8cqw 0 var(--ink)' }}>
          <span className="asc-ico" style={{ width: '5.4cqw', height: '5.4cqw', display: 'inline-flex', flexShrink: 0 }}><HappyIcon name="camera" size={40} /></span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.8cqw', lineHeight: 1.15, color: 'var(--ink)' }}>
            Grown ups: snap this in the app at bedtime.
            <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '2cqw', color: 'var(--ink-soft)' }}>Keep it in a plastic wallet, wipe it clean, use it again tomorrow.</span>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6cqw', color: HAPPY.coral, marginTop: '0.2cqw' }}>You&apos;re doing amazing!</span>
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
      <div style={{ height: '0.4cqw' }} />
    </div>
  )
}
