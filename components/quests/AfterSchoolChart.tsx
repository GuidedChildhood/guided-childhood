import HappyIcon from '@/components/kid/HappyIcon'
import { HAPPY, CRAYON } from '@gc/shared/happy-news'
import { jobIconFor } from '@/lib/quests/job-icon'
import { CHART_DAYS, chartSizing, type ChartSection } from '@/lib/quests/after-school'
import { formatWeekBeginning } from '@/lib/quests/star-week'
import { themeForWeek, countdownForWeek, type ChartTip } from '@/lib/quests/chart-extras'
import ChartDecor from '@/components/quests/ChartDecor'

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
// Each month's title wears its own run of crayon colours (Justin, 1 December
// 2026: "themes for each month"). Which run is in lib/quests/chart-extras.ts.
export const THEME_COLOUR = { coral: HAPPY.coral, sky: HAPPY.sky, butterDark: HAPPY.butterDark, green: HAPPY.green, ink: HAPPY.ink }

const SECTION_ICON: Record<ChartSection['key'], 'sun' | 'lock' | 'bed' | 'star'> = { morning: 'sun', after: 'lock', evening: 'bed', other: 'star', bonus: 'star' }

// THE TIME OF DAY, IN A PICTURE (Justin, 3 December 2026: "make images so
// he knows morning jobs, day and night clear"). On the big picture chart a
// child who cannot read has two tooth drawings and no way to tell them
// apart. So every job before school wears a small sun on its drawing and
// every job before bed a small moon, and each group sits on its own colour:
// sky for the morning, butter for after school, a deeper teal for night.
const TIME_BADGE: Partial<Record<ChartSection['key'], 'sun' | 'moon'>> = { morning: 'sun', evening: 'moon' }

const SECTION_TINT: Record<ChartSection['key'], string> = {
  morning: `color-mix(in srgb, ${CRAYON.sky} 32%, white)`,
  after: HAPPY.butterLt,
  evening: `color-mix(in srgb, ${CRAYON.teal} 32%, white)`,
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
export function RainbowTitle({ text, colours }: { text: string; colours: string[] }) {
  let n = 0
  return (
    <>
      {[...text].map((ch, i) => {
        if (ch === ' ') return <span key={i}> </span>
        const colour = colours[n++ % colours.length]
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
  /**
   * The Planet Friend's bubble: one "I can..." line from the child's own stage
   * of the lessons, new each week (lib/quests/chart-extras.ts). Left out on a
   * long chart, which needs the room for rows.
   */
  tip?: ChartTip
  /** For the birthday countdown; only the month and day are read. */
  dateOfBirth?: string | null
  /**
   * Minutes of screen time one star is worth for this child, so the paper
   * says what a star earns (Justin, 1 December 2026: "should explain this
   * giving time on device and stars").
   */
  starMinutes?: number
  /**
   * The big picture chart, for a child who cannot read yet: the job's drawing
   * and its words up to twice the size, and one line at the foot in place of
   * the three written steps (lib/quests/after-school.ts, chartSizing).
   */
  picture?: boolean
}

// The two small wins at the top of next week's sheet.
const PILL: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: '1cqw', background: HAPPY.butterLt, border: '0.3cqw solid var(--ink)', borderRadius: '5cqw', padding: '0.6cqw 2.2cqw', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.4cqw', color: 'var(--ink)', margin: 0 }

export default function AfterSchoolChart({ name, sections, week, qr, live, today, lastWeek, streak, tip, dateOfBirth, starMinutes, picture = false }: AfterSchoolChartProps) {
  // Room for the job rows once the title, day pills, section bands and the
  // footer have taken theirs, in container widths. A short list gets big
  // friendly rows; a long one shrinks to fit rather than spill onto page two.
  const countdown = countdownForWeek(week, dateOfBirth)
  const { rowH, box, compact, lines, font, labelCol, icon } = chartSizing(sections, !!countdown, (lastWeek ?? 0) > 0 || (streak ?? 0) >= 2, picture)
  const theme = themeForWeek(week)
  const decor = theme.motifs
  // Six drawings for the corners and the foot, in a fixed order.
  const corner = Array.from({ length: 6 }, (_, i) => theme.extras[i % theme.extras.length])
  const grid = `${labelCol}% repeat(7, 1fr)`
  const title = `${name.toUpperCase()}'S STAR CHART`

  return (
    <div className="asc-sheet" style={{ containerType: 'inline-size', width: '100%', aspectRatio: '210 / 297', background: 'var(--white)', boxSizing: 'border-box', padding: '4.5cqw 4.5cqw 3.5cqw', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      <style>{`.asc-ico svg { width: 100% !important; height: 100% !important; display: block; }`}</style>

      {/* The month in the top corners, either side of the title: the bigger
          drawings of the month, tilted, the way the Happy News front page
          scatters its stars and hearts. They sit in the margin the title
          leaves, so they cost the chart no room. */}
      <span aria-hidden style={{ position: 'absolute', left: '2cqw', top: '1.6cqw', display: 'flex', alignItems: 'flex-start', gap: '0.6cqw', transform: 'rotate(-8deg)' }}>
        <ChartDecor motifs={[corner[0]]} size={8} /><span style={{ marginTop: '4.6cqw' }}><ChartDecor motifs={[corner[2]]} size={4.6} /></span>
      </span>
      <span aria-hidden style={{ position: 'absolute', right: '2cqw', top: '1.6cqw', display: 'flex', alignItems: 'flex-start', gap: '0.6cqw', transform: 'rotate(8deg)' }}>
        <span style={{ marginTop: '4.6cqw' }}><ChartDecor motifs={[corner[3]]} size={4.6} /></span><ChartDecor motifs={[corner[1]]} size={8} />
      </span>

      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: `${Math.min(7.6, 112 / title.length)}cqw`, lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', margin: '0.6cqw 0 1.4cqw', whiteSpace: 'nowrap' }}>
        <RainbowTitle text={title} colours={theme.title.map(c => THEME_COLOUR[c])} />
      </h2>
      {/* The week, with this month's Happy News decoration either side. */}
      <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2.4cqw', fontFamily: 'var(--font-mono)', fontSize: '2.1cqw', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', margin: '0 0 2.4cqw' }}>
        <ChartDecor motifs={decor} size={5.4} />
        <span>Week beginning {formatWeekBeginning(week)}</span>
        <ChartDecor motifs={decor} size={5.4} flip />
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
      <div style={{ display: 'grid', gridTemplateColumns: grid, columnGap: '0.8cqw', marginBottom: '1cqw' }}>
        <span aria-hidden style={{ display: 'flex', alignItems: 'center', paddingLeft: '0.6cqw' }}>
          <ChartDecor motifs={[corner[4], corner[5], corner[0], corner[1]].slice(0, labelCol > 44 ? 4 : 3)} size={3.4} />
        </span>
        {CHART_DAYS.map((d, i) => (
          <span key={d} aria-current={live && today === i ? 'date' : undefined} style={{ background: DAY_COLOURS[i], color: DAY_TEXT[i], borderRadius: '1.6cqw 1.6cqw 0.6cqw 0.6cqw', textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.3cqw', padding: '0.9cqw 0', letterSpacing: '0.04em', boxShadow: live && today === i ? '0 0 0 0.5cqw var(--ink)' : undefined }}>
            {d.toUpperCase()}
          </span>
        ))}
      </div>

      {/* The countdown: sleeps left on each day of this week. */}
      {countdown && (
        <div aria-label={countdown.label} style={{ display: 'grid', gridTemplateColumns: grid, columnGap: '0.8cqw', alignItems: 'center', height: '4.2cqw', marginBottom: '0.8cqw' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '1cqw', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5cqw', color: 'var(--ink)', whiteSpace: 'nowrap' }}>
            <ChartDecor motifs={[countdown.motif]} size={3.8} />
            {countdown.label}
          </span>
          {countdown.days.map((n, i) => (
            <span key={i} style={{ display: 'flex', justifyContent: 'center' }}>
              {n === null ? null : n === 0 ? (
                <ChartDecor motifs={[countdown.motif]} size={3.8} />
              ) : (
                <span style={{ minWidth: '4.6cqw', textAlign: 'center', border: `0.35cqw solid ${DAY_COLOURS[i]}`, borderRadius: '5cqw', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.4cqw', lineHeight: '3.2cqw', color: 'var(--ink)' }}>{n}</span>
              )}
            </span>
          ))}
        </div>
      )}

      {sections.map(s => (
        <section key={s.key} aria-label={s.title} style={{ marginBottom: '0.8cqw', display: 'flex', flexDirection: 'column', flex: '0 1 auto', minHeight: 0 }}>
          {s.key !== 'bonus' && picture && s !== sections[0] && (
            <div aria-hidden style={{ height: '0.5cqw', margin: '0.5cqw 0 0.3cqw' }} />
          )}
          {s.key !== 'bonus' && !picture && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.4cqw', background: SECTION_TINT[s.key], border: '0.3cqw solid var(--ink)', borderRadius: '1.6cqw', padding: '0.7cqw 1.6cqw', margin: '0.6cqw 0 0.6cqw' }}>
              <span className="asc-ico" style={{ width: '3.6cqw', height: '3.6cqw', display: 'inline-flex', flexShrink: 0 }}><HappyIcon name={SECTION_ICON[s.key]} size={28} /></span>
              <span style={{ flex: 1, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.8cqw', color: 'var(--ink)', letterSpacing: '0.01em' }}>
                {s.title}
              </span>
              {/* The promise, on the section it belongs to. */}
              {s.key === 'after' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8cqw', background: 'var(--butter)', border: '0.3cqw solid var(--ink)', borderRadius: '5cqw', padding: '0.3cqw 1.6cqw', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.2cqw', color: 'var(--ink)', whiteSpace: 'nowrap' }}>
                  <span className="asc-ico" style={{ width: '2.8cqw', height: '2.8cqw', display: 'inline-flex' }}><HappyIcon name="tv" size={24} /></span>
                  All done? Screens unlocked
                </span>
              )}
            </div>
          )}
          {s.rows.map(r => (
            <div key={r.id} style={{ display: 'grid', gridTemplateColumns: grid, columnGap: '0.8cqw', alignItems: 'center', flex: `0 1 ${rowH}cqw`, minHeight: 0, ...(s.key === 'bonus' ? { background: SECTION_TINT.bonus, border: '0.3cqw solid var(--ink)', borderRadius: '1.6cqw', padding: '0 1.2cqw', marginTop: '1cqw', boxSizing: 'border-box' as const } : picture
                ? { background: SECTION_TINT[s.key], borderRadius: '1.6cqw', padding: '0 1cqw 0 2.2cqw', marginBottom: '0.3cqw', boxSizing: 'border-box' as const }
                : { borderBottom: '0.15cqw dashed var(--ink-light)' }) }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '1.3cqw', minWidth: 0 }}>
                <span className="asc-ico" style={{ position: 'relative', width: `${icon}cqw`, height: `${icon}cqw`, flexShrink: 0, display: 'inline-flex' }}>
                  <HappyIcon name={jobIconFor(r.emoji, r.title)} size={96} />
                  {picture && TIME_BADGE[s.key] && (
                    <span aria-hidden className="asc-ico" style={{ position: 'absolute', top: '-6%', left: '-16%', width: '62%', height: '62%', display: 'inline-flex', background: 'var(--white)', borderRadius: '50%' }}>
                      <HappyIcon name={TIME_BADGE[s.key] as 'sun' | 'moon'} size={48} />
                    </span>
                  )}
                </span>
                {/* One size for every job on the chart; the column is as
                    wide as the longest name needs (chartSizing). */}
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: `${font}cqw`, lineHeight: 1.12, color: 'var(--ink)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflowWrap: 'anywhere' }}>
                  {s.key === 'bonus' ? `Bonus: ${r.title.toLowerCase()}` : r.title}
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

      {/* The Planet Friend's bubble: one thing to be able to say this week,
          from the child's own stage of the lessons. */}
      {tip && !compact && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.6cqw', marginBottom: '1.8cqw' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tip.img} alt={tip.friend} style={{ width: '11cqw', height: '11cqw', objectFit: 'contain', flexShrink: 0 }} />
          <div style={{ position: 'relative', flex: 1, minWidth: 0, background: HAPPY.butterLt, border: '0.4cqw solid var(--ink)', borderRadius: '3cqw', padding: '1.5cqw 2.4cqw' }}>
            <span aria-hidden style={{ position: 'absolute', left: '-1.5cqw', top: '50%', width: '2.4cqw', height: '2.4cqw', background: HAPPY.butterLt, borderLeft: '0.4cqw solid var(--ink)', borderBottom: '0.4cqw solid var(--ink)', transform: 'translateY(-50%) rotate(45deg)' }} />
            <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '1.8cqw', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
              {tip.friend}&apos;s online challenge this week
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '3.3cqw', lineHeight: 1.15, color: 'var(--ink)', marginTop: '0.4cqw' }}>
              &ldquo;{tip.line}&rdquo;
            </span>
            <span style={{ display: 'block', fontSize: '2cqw', color: 'var(--ink-soft)', marginTop: '0.4cqw' }}>
              Can you say it yet? Show a grown up how.
            </span>
          </div>
        </div>
      )}

      {/* How the paper week gets back into the app, said on the paper itself
          (Justin, 30 November 2026: "make sure the chart says to photo upload
          and we will add results to the app"). Three steps a child can read
          from across the kitchen: few words, big type (1 December 2026, "text
          seems cramped, needs to be super friendly"). */}
      {compact ? (
        /* A full chart's foot, and the big picture chart's: one line a grown
           up reads once and a smaller code, so the rows keep the room. */
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8cqw', border: '0.3cqw solid var(--ink)', borderRadius: '2cqw', padding: '0.8cqw 1.6cqw', background: HAPPY.butterLt }}>
          <span className="asc-ico" style={{ width: '5cqw', height: '5cqw', display: 'inline-flex', flexShrink: 0 }}><HappyIcon name="star" size={40} /></span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.9cqw', lineHeight: 1.15, color: 'var(--ink)' }}>
            Job done? Colour a star.
            <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '2.1cqw', color: 'var(--ink-soft)' }}>Grown ups: snap the chart in the app and the stars land.</span>
          </span>
          {qr && (
            <span
              aria-label="QR code that opens the photo page in the app"
              style={{ width: '7.5cqw', height: '7.5cqw', display: 'block', flexShrink: 0 }}
              dangerouslySetInnerHTML={{ __html: qr.replace('<svg', '<svg width="100%" height="100%"') }}
            />
          )}
        </div>
      ) : (
      <div style={{ display: 'flex', alignItems: 'stretch', gap: '1.4cqw' }}>
        {([
          { icon: 'star', head: 'Job done?', text: 'Colour a star or stick one on' },
          { icon: 'camera', head: 'Snap it', text: 'Photo of this chart in the app' },
          { icon: 'tv', head: 'Stars land', text: 'Ready to spend as screen time' },
        ] as const).map((step, i) => (
          <div key={step.head} style={{ flex: 1, minWidth: 0, display: 'flex', gap: '1.2cqw', alignItems: 'center', border: '0.3cqw solid var(--ink)', borderRadius: '2cqw', padding: '1.4cqw 1.5cqw', background: i === 1 ? HAPPY.butterLt : 'var(--white)' }}>
            <span style={{ flexShrink: 0, width: '4.4cqw', height: '4.4cqw', borderRadius: '50%', background: 'var(--ink)', color: 'var(--white)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6cqw' }}>{i + 1}</span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.7cqw', color: 'var(--ink)', lineHeight: 1.1 }}>{step.head}</span>
              <span style={{ display: 'block', fontSize: '2.15cqw', color: 'var(--ink-soft)', lineHeight: 1.25, marginTop: '0.3cqw' }}>{step.text}</span>
            </span>
          </div>
        ))}
        {qr && (
          <span style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5cqw' }}>
            <span
              aria-label="QR code that opens the photo page in the app"
              style={{ width: '9cqw', height: '9cqw', display: 'block' }}
              dangerouslySetInnerHTML={{ __html: qr.replace('<svg', '<svg width="100%" height="100%"') }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.7cqw', fontWeight: 700, color: 'var(--ink-soft)' }}>Scan to snap</span>
          </span>
        )}
      </div>
      )}
      {/* The last line, with the month's drawings at both ends of the foot. */}
      <p style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.6cqw', fontSize: '2.1cqw', color: 'var(--ink-soft)', margin: '1.2cqw 0 0' }}>
        <ChartDecor motifs={[corner[2], corner[4]]} size={3.8} />
        <span style={{ flex: 1, minWidth: 0 }}>{starMinutes ? <><b style={{ color: 'var(--ink)' }}>1 star = {starMinutes} minutes of screen time.</b> Snap it any day.</> : 'Snap it any day. Print a fresh chart each week.'}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6cqw', color: HAPPY.coral, flexShrink: 0 }}>You&apos;re doing amazing!</span>
        <ChartDecor motifs={[corner[5], corner[3]]} size={3.8} flip />
      </p>
    </div>
  )
}
