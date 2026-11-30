import HappyIcon from '@/components/kid/HappyIcon'
import { HAPPY, CRAYON } from '@gc/shared/happy-news'
import { jobIconFor } from '@/lib/quests/job-icon'
import { CHART_DAYS, chartSizing, type ChartSection } from '@/lib/quests/after-school'
import { formatWeekBeginning } from '@/lib/quests/star-week'

// One child's star chart on one A4 sheet (the After school list, round 2,
// Justin, 30 November 2026 evening, with a Pinterest "MY STAR CHART" as the
// reference): a big coloured title, a coloured pill for each day, a drawn
// picture beside every job, and a star box in that day's colour. The After
// school section leads because screens wait on it. A day a job is not due is
// a soft blank, never an empty star the child cannot earn.
//
// Everything is sized in container units, so the same sheet renders as the
// small live preview on the list page and as the full A4 on the print page.
// Colours come from the Happy News palette (shared/happy-news), the crayon
// set every printable already uses.

export const DAY_COLOURS = [HAPPY.coral, HAPPY.sky, HAPPY.butterDark, HAPPY.green, CRAYON.pink, CRAYON.teal, HAPPY.butter]
export const DAY_TEXT = [HAPPY.cream, HAPPY.cream, HAPPY.cream, HAPPY.cream, HAPPY.ink, HAPPY.ink, HAPPY.ink]
const TITLE_COLOURS = [HAPPY.coral, HAPPY.sky, HAPPY.butterDark, HAPPY.green, HAPPY.ink]

const SECTION_TINT: Record<ChartSection['key'], string> = {
  after: HAPPY.butterLt,
  other: HAPPY.cream,
  bonus: HAPPY.pink,
}

/** The drawn happy star: the cut out sheet, and a done box on the live chart. */
export function HappyStar({ fill }: { fill: string }) {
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

/** The outline star: an empty box on the chart, dashed while it waits on a yes. */
export function Star({ colour, waiting = false }: { colour: string; waiting?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden>
      <path
        d="M20 4.5l4.6 9.6 10.5 1.4-7.7 7.3 1.9 10.4L20 28.2l-9.3 5 1.9-10.4-7.7-7.3 10.5-1.4z"
        fill="none" stroke={colour} strokeWidth={waiting ? 3.4 : 2.6} strokeLinejoin="round" strokeDasharray={waiting ? '4 3' : undefined}
      />
    </svg>
  )
}

/** The title, one colour per letter, the way the reference chart does it. */
function RainbowTitle({ text }: { text: string }) {
  let n = 0
  return (
    <>
      {[...text].map((ch, i) => {
        if (ch === ' ') return <span key={i}> </span>
        const colour = TITLE_COLOURS[n++ % TITLE_COLOURS.length]
        return <span key={i} style={{ color: colour }}>{ch}</span>
      })}
    </>
  )
}

export type AfterSchoolChartProps = {
  name: string
  sections: ChartSection[]
  week: string
  qr: string | null
  /**
   * The live chart in the app (Justin, 30 November 2026: "a live version on
   * app that mirrors printable"). Keyed `${questId}|${dayIndex}`, Monday 0:
   * approved boxes fill with the happy star, ticks waiting on a yes go dashed.
   * Left out, the chart is the blank one that prints.
   */
  live?: Record<string, 'approved' | 'pending'>
  /** Monday 0 to Sunday 6, ringed on the live chart. */
  today?: number
  /**
   * Jobs done and agreed last week. Next week's sheet opens with it (Justin:
   * "print next week's, which has the previous update"). A count of real
   * ticks, never a score.
   */
  lastWeek?: number
  /** Sundays in a row the chart has come back as a photo (migration 416). */
  streak?: number
}

// The two small wins at the top of next week's sheet.
const PILL: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: '1cqw', background: HAPPY.butterLt, border: '0.3cqw solid var(--ink)', borderRadius: '5cqw', padding: '0.6cqw 2.2cqw', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.4cqw', color: 'var(--ink)', margin: 0 }

export default function AfterSchoolChart({ name, sections, week, qr, live, today, lastWeek, streak }: AfterSchoolChartProps) {
  // Room for the job rows once the title, day pills, section bands and the
  // footer have taken theirs, in container widths. A short list gets big
  // friendly rows; a long one shrinks to fit rather than spill onto page two.
  const { rowH, box } = chartSizing(sections)
  // Two lines only when two lines fit the row; a tight chart drops to one
  // line, so a long job name never runs into the row below it.
  const lines = rowH >= 5.5 ? 2 : 1
  const label = Math.min(rowH >= 7 ? 3.1 : 2.6, (rowH - 0.8) / (lines * 1.12))
  const title = `${name.toUpperCase()}'S STAR CHART`

  return (
    <div className="asc-sheet" style={{ containerType: 'inline-size', width: '100%', aspectRatio: '210 / 297', background: 'var(--white)', boxSizing: 'border-box', padding: '4.5cqw 4.5cqw 3.5cqw', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <style>{`.asc-ico svg { width: 100% !important; height: 100% !important; display: block; }`}</style>

      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${Math.min(8.6, 140 / title.length)}cqw`, lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', margin: '0 0 1.2cqw', whiteSpace: 'nowrap' }}>
        <RainbowTitle text={title} />
      </h2>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1.9cqw', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)', textAlign: 'center', margin: '0 0 2.4cqw' }}>
        Week beginning {formatWeekBeginning(week)}
      </p>
      {((lastWeek ?? 0) > 0 || (streak ?? 0) >= 2) && (
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.2cqw', margin: '-1.2cqw 0 2cqw' }}>
          {(lastWeek ?? 0) > 0 && (
            <p style={PILL}>
              <span className="asc-ico" style={{ width: '3cqw', height: '3cqw', display: 'inline-flex' }}><HappyIcon name="star" size={24} /></span>
              Last week: {lastWeek} job{lastWeek === 1 ? '' : 's'} done. Brilliant!
            </p>
          )}
          {(streak ?? 0) >= 2 && (
            <p style={{ ...PILL, background: HAPPY.pink }}>
              <span className="asc-ico" style={{ width: '3cqw', height: '3cqw', display: 'inline-flex' }}><HappyIcon name="camera" size={24} /></span>
              {streak} Sundays in a row!
            </p>
          )}
        </div>
      )}

      {/* Day pills, one colour each. The first column is the job. */}
      <div style={{ display: 'grid', gridTemplateColumns: '34% repeat(7, 1fr)', columnGap: '0.8cqw', marginBottom: '1cqw' }}>
        <span />
        {CHART_DAYS.map((d, i) => (
          <span key={d} aria-current={live && today === i ? 'date' : undefined} style={{ background: DAY_COLOURS[i], color: DAY_TEXT[i], borderRadius: '1.6cqw 1.6cqw 0.6cqw 0.6cqw', textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.3cqw', padding: '0.9cqw 0', letterSpacing: '0.04em', boxShadow: live && today === i ? '0 0 0 0.5cqw var(--ink)' : undefined }}>
            {d.toUpperCase()}
          </span>
        ))}
      </div>

      {sections.map(s => (
        <section key={s.key} aria-label={s.title} style={{ marginBottom: '0.8cqw' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.4cqw', background: SECTION_TINT[s.key], border: '0.3cqw solid var(--ink)', borderRadius: '1.6cqw', padding: '0.7cqw 1.6cqw', margin: '0.6cqw 0 0.6cqw' }}>
            {s.key !== 'other' && <span className="asc-ico" style={{ width: '3.4cqw', height: '3.4cqw', display: 'inline-flex', flexShrink: 0 }}><HappyIcon name={s.key === 'after' ? 'lock' : 'star'} size={28} /></span>}
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6cqw', color: 'var(--ink)', letterSpacing: '0.02em' }}>
              {s.title}
            </span>
          </div>
          {s.rows.map(r => (
            <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '34% repeat(7, 1fr)', columnGap: '0.8cqw', alignItems: 'center', height: `${rowH}cqw`, borderBottom: '0.15cqw dashed var(--ink-light)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '1.3cqw', minWidth: 0 }}>
                <span className="asc-ico" style={{ width: `${Math.min(6, rowH - 1.6)}cqw`, height: `${Math.min(6, rowH - 1.6)}cqw`, flexShrink: 0, display: 'inline-flex' }}>
                  <HappyIcon name={jobIconFor(r.emoji, r.title)} size={40} />
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: `${label}cqw`, lineHeight: 1.12, color: 'var(--ink)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflowWrap: 'anywhere' }}>
                  {r.title}
                </span>
              </span>
              {r.days.map((due, i) => (
                <span key={i} style={{ display: 'flex', justifyContent: 'center' }}>
                  {due ? (() => {
                    const state = live?.[`${r.id}|${i}`]
                    return (
                      <span
                        aria-label={`${CHART_DAYS[i]} star${state === 'approved' ? ', done' : state === 'pending' ? ', ticked, waiting for a yes' : ''}`}
                        style={{ width: `${box}cqw`, height: `${box}cqw`, display: 'block' }}
                      >
                        {state === 'approved' ? <HappyStar fill={DAY_COLOURS[i]} /> : <Star colour={DAY_COLOURS[i]} waiting={state === 'pending'} />}
                      </span>
                    )
                  })() : (
                    <span aria-label={`${CHART_DAYS[i]}, not today's job`} style={{ width: `${box * 0.5}cqw`, height: '0.5cqw', borderRadius: 4, background: 'var(--ink-light)', opacity: 0.45 }} />
                  )}
                </span>
              ))}
            </div>
          ))}
        </section>
      ))}

      <div style={{ flex: 1, minHeight: '1cqw' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '2.6cqw', border: '0.4cqw solid var(--ink)', borderRadius: '2.4cqw', background: 'var(--butter)', padding: '2cqw 2.8cqw' }}>
        <span style={{ display: 'inline-flex', gap: '1cqw', flexShrink: 0 }}>
          {(['tv', 'lock'] as const).map(icon => (
            <span key={icon} className="asc-ico" style={{ width: '7.6cqw', height: '7.6cqw', background: 'var(--white)', border: '0.3cqw solid var(--ink)', borderRadius: '1.8cqw', padding: '0.9cqw', boxSizing: 'border-box', display: 'inline-flex' }}>
              <HappyIcon name={icon} size={40} />
            </span>
          ))}
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '4.8cqw', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
          All done? Screens unlocked
        </span>
      </div>

      {/* How the paper week gets back into the app, said on the paper itself
          (Justin, 30 November 2026: "make sure the chart says to photo upload
          and we will add results to the app"). Three steps a child can follow,
          and the honest reason to do the third: the stars on paper only turn
          into screen time once the photo is in. */}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: '1.6cqw', marginTop: '2.2cqw' }}>
        {([
          { icon: 'star', head: 'Job done?', text: 'Colour a star in or stick one on.' },
          { icon: 'camera', head: 'Every Sunday', text: 'Take a photo of this chart in the app.' },
          { icon: 'tv', head: 'We add your stars', text: 'They land in the app, ready to spend as screen time.' },
        ] as const).map((step, i) => (
          <div key={step.head} style={{ flex: 1, minWidth: 0, display: 'flex', gap: '1.2cqw', alignItems: 'flex-start', border: '0.3cqw solid var(--ink)', borderRadius: '1.8cqw', padding: '1.3cqw 1.4cqw', background: i === 1 ? HAPPY.butterLt : 'var(--white)' }}>
            <span className="asc-ico" style={{ width: '4.6cqw', height: '4.6cqw', flexShrink: 0, display: 'inline-flex' }}><HappyIcon name={step.icon} size={32} /></span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.3cqw', color: 'var(--ink)', lineHeight: 1.1 }}>{i + 1}. {step.head}</span>
              <span style={{ display: 'block', fontSize: '1.95cqw', color: 'var(--ink-soft)', lineHeight: 1.3, marginTop: '0.4cqw' }}>{step.text}</span>
            </span>
          </div>
        ))}
        {qr && (
          <span style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5cqw' }}>
            <span
              aria-label="QR code that opens the photo page in the app"
              style={{ width: '10cqw', height: '10cqw', display: 'block' }}
              dangerouslySetInnerHTML={{ __html: qr.replace('<svg', '<svg width="100%" height="100%"') }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.6cqw', fontWeight: 700, color: 'var(--ink-soft)' }}>Scan to snap</span>
          </span>
        )}
      </div>
      <p style={{ display: 'flex', justifyContent: 'space-between', gap: '2cqw', fontSize: '2cqw', color: 'var(--ink-soft)', margin: '1.4cqw 0 0' }}>
        <span>Then print next week&apos;s chart. It shows how this week went.</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: HAPPY.coral, flexShrink: 0 }}>You&apos;re doing amazing!</span>
      </p>
    </div>
  )
}
