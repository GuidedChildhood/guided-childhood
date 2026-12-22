'use client'

// The parent balance graph, redesigned as a family wall: one glanceable state
// for the child at the top (read in a second), then the screen types split into
// two honest groups, the ones to keep in check and the ones to build up, then
// the week total and the off screen effort beside it. When the week needs a
// nudge it offers one tap to a real world activity, so the wall does not just
// report, it guides the child back toward balance. Presentational only: it takes
// a ParentReport (built by lib/balance/parent-report) so any surface drops it in.

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { fmtMins, BUCKET_META, type ParentReport, type TypeGuide, type BucketSummary, type TopState } from '@/lib/balance/parent-report'
import { SCREEN_GUIDE_SOURCES, type BucketStatus } from '@/lib/quests/screen-balance'
import HappyIcon from '@/components/kid/HappyIcon'
import CountUp from '@gc/shared/components/CountUp'

const GOOD = '#4C9F6B'
const OVER = '#D98B45'
const FLAG = '#C4574D'
const GROW = '#B67A2E'

// The look of the one top state, keyed to its tone. Calm greens for a good or
// quiet week, warm amber for a watch or a grow nudge, a clear warm red for the
// flag a parent should actually act on.
const TOP_TONE: Record<TopState['tone'], { bg: string; border: string; fg: string; emoji: string }> = {
  good:  { bg: '#EAF3EC', border: '#CFE6D6', fg: GOOD, emoji: '⭐' },
  quiet: { bg: 'var(--cream)', border: 'var(--ink)', fg: 'var(--ink-soft)', emoji: '🌱' },
  grow:  { bg: '#FBF3E3', border: '#F1E4BE', fg: GROW, emoji: '✏️' },
  watch: { bg: '#FBEEDF', border: '#F1E0C6', fg: OVER, emoji: '👀' },
  flag:  { bg: '#F9E1DB', border: '#EFC9BF', fg: FLAG, emoji: '📱' },
}

// The pill on each bucket row. Builders and keepers read differently: a builder
// under its aim is an invitation (room to grow), never a green pass.
function pillFor(tg: TypeGuide): { label: string; bg: string; fg: string } {
  const s: BucketStatus = tg.status
  if (tg.kind === 'build') {
    return s === 'good'
      ? { label: 'Building well', bg: '#EAF3EC', fg: GOOD }
      : { label: 'Room to grow', bg: '#FBF3E3', fg: GROW }
  }
  if (s === 'good') return { label: 'Good', bg: '#EAF3EC', fg: GOOD }
  if (s === 'watch') return { label: 'Watch', bg: '#FBEEDF', fg: OVER }
  return { label: 'Needs a look', bg: '#F9E1DB', fg: FLAG }
}

// The bar fill colour for a row, from its status and kind.
function fillFor(tg: TypeGuide): string {
  if (tg.status === 'flag') return FLAG
  if (tg.status === 'watch') return OVER
  if (tg.kind === 'build') return tg.status === 'good' ? GOOD : BUCKET_META[tg.bucket].tone
  return BUCKET_META[tg.bucket].tone
}

export default function BalanceReport({ report }: { report: ParentReport }) {
  const { childName, bandLabel, totalWeekMins, healthyWeekMins, status, topState, buckets, offscreen, daysSoFar } = report
  const name = childName && childName !== 'Your child' ? childName : 'Your child'

  const usedByBucket = new Map(buckets.map(b => [b.bucket, b]))
  const rows = report.typeGuides.map(tg => ({ tg, summary: usedByBucket.get(tg.bucket) ?? null }))
  const keepRows = rows.filter(r => r.tg.kind === 'keep')
  const buildRows = rows.filter(r => r.tg.kind === 'build')

  // Shared scale across every bar, so the used fill and the guide marker are
  // comparable line to line.
  const scale = Math.max(1, ...rows.map(r => Math.max(r.tg.recommendedWeekMins, r.summary?.minutes ?? 0))) * 1.08

  const over = status === 'over' || status === 'well_over'
  // The guide is a full week's worth however far into the week it is read, so
  // it stays over 7. What the child actually did is averaged over the days
  // that have happened, which on a Monday is one day and not a seventh of one.
  const dailyGuideMins = Math.round(healthyWeekMins / 7)
  const totalDailyAvg = Math.round(totalWeekMins / Math.max(1, daysSoFar))
  // Which week, said out loud. A parent comparing this against the stars on
  // the Quests page needs to know both are counting from Monday, and a parent
  // reading a small total on a Tuesday needs to know it is small because the
  // week is two days old, not because the week went well.
  const weekWindowLine = daysSoFar >= 7
    ? 'The full week, Monday to Sunday.'
    : `Monday to today, ${daysSoFar} ${daysSoFar === 1 ? 'day' : 'days'} of 7.`
  const showAction = topState.tone === 'flag' || topState.tone === 'watch' || topState.tone === 'grow'

  // On a good week the top state emblem gives a small, warm pop, so a balanced
  // week feels earned rather than reading the same as a flagged one in another
  // colour. Never against reduced motion.
  const good = topState.tone === 'good'
  const starRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!good || !starRef.current) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = starRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { scale: 0.5, rotate: -14 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'elastic.out(1, 0.55)', delay: 0.1 })
    })
    return () => ctx.revert()
  }, [good])

  // The bars draw themselves in from the left as the report opens, staggered
  // down the page, the same move PassportBook's area bars make, so a parent
  // watches the week fill rather than reading a finished chart cold. From the
  // Prompt Motion gallery's draw on studies (Justin, 22 October 2026).
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const bars = root.querySelectorAll('.gc-bal-fill')
      if (bars.length) gsap.from(bars, { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.out', delay: 0.15, stagger: 0.06, clearProps: 'transform' })
    }, root)
    return () => ctx.revert()
  }, [])

  const card: React.CSSProperties = {
    background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
    boxShadow: 'var(--lift)', padding: 18, marginBottom: 16,
  }
  const cardTitle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.13em',
    textTransform: 'uppercase', color: 'var(--ink-muted)',
  }
  const groupTitle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 800, letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '4px 0 12px',
  }

  const top = TOP_TONE[topState.tone]

  const renderRow = ({ tg, summary }: { tg: TypeGuide; summary: BucketSummary | null }) => {
    const used = summary?.minutes ?? 0
    const guideWeek = tg.recommendedWeekMins
    const usedDaily = Math.round(used / Math.max(1, daysSoFar))
    const guideDaily = tg.recommendedDailyMins
    const usedPct = Math.min(100, (used / scale) * 100)
    const guidePct = guideWeek > 0 ? Math.min(100, (guideWeek / scale) * 100) : 0
    const pill = pillFor(tg)
    const fill = fillFor(tg)

    const guideText = tg.kind === 'build'
      ? `aim ${fmtMins(Math.max(1, guideDaily))} a day plus`
      : guideDaily > 0 ? `guide ${fmtMins(guideDaily)} a day` : `keep near zero at this age`

    let foot: string
    if (tg.kind === 'build') {
      foot = tg.status === 'good' ? `${fmtMins(used)} so far` : `Only ${fmtMins(used)} so far. A quick win is one making or learning thing.`
    } else if (guideDaily <= 0) {
      foot = used > 0 ? `${fmtMins(used)} so far, best kept near zero for ${bandLabel}` : `None so far, which is right for ${bandLabel}`
    } else {
      foot = `${fmtMins(used)} of ${fmtMins(guideWeek)} so far`
    }

    // Three parts to a row, not four. The per day figure used to sit on its
    // own mono line under the title with the guide opposite it, so every row
    // spent a whole line on two numbers that the bar underneath was already
    // drawing. The figure a parent reads first now sits beside the label
    // where they are looking, and the guide joins the quiet line at the
    // bottom with the rest of the supporting detail.
    return (
      <div key={tg.bucket} style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 7 }}>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>
            {tg.emoji} {tg.label}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase', color: pill.fg, background: pill.bg, padding: '4px 8px', borderRadius: 'var(--radius-pill)', flexShrink: 0 }}>{pill.label}</span>
        </div>
        <div style={{ position: 'relative', height: 14, background: 'var(--cream)', borderRadius: 7 }}>
          <div className="gc-bal-fill" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.max(used > 0 ? 3 : 0, usedPct)}%`, borderRadius: 7, background: fill }} />
          {guidePct > 0 && <div style={{ position: 'absolute', top: -3, bottom: -3, left: `${guidePct}%`, width: 0, borderLeft: `2px dashed ${OVER}`, zIndex: 2 }} />}
        </div>
        {/* A sentence, so it is set like one. Mono is for the labels and the
            eyebrows on this page, not for the plain English under a bar. */}
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.45, marginTop: 6 }}>
          {/* The per day figure leads the line rather than sitting up beside
              the label. Three things on the title row (label, figure, pill)
              wrapped the longest label mid phrase at 390, "Creating and /
              learning 0m a day". Down here it is still the first thing read
              under the bar, still in the row's own colour, and the title row
              is back to a label and a pill. */}
          <b style={{ color: pill.fg, fontWeight: 800 }}>{fmtMins(usedDaily)} a day</b>
          {' · '}{foot} · {guideText}
          {summary && summary.devices.length > 1 && (
            <span style={{ color: 'var(--ink-soft)' }}>{' · '}{summary.devices.map(d => `${d.device} ${fmtMins(d.minutes)}`).join(' · ')}</span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div ref={rootRef}>
      {/* One glanceable state for the whole child, read before any bars. */}
      <div style={{ ...card, background: top.bg, border: 'var(--edge)', display: 'flex', gap: 13, alignItems: 'flex-start' }}>
        <span ref={starRef} style={{ width: 44, height: 44, flexShrink: 0, borderRadius: 'var(--radius-tile)', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xl)' }}>{top.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.25 }}>{topState.label}</div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '4px 0 0' }}>{topState.sub}</p>
        </div>
      </div>

      {/* The detail: screen types split into keep in check and build up. */}
      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <div style={cardTitle}>{name}&apos;s week by type</div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', fontWeight: 700 }}>Ages {bandLabel} · about {fmtMins(dailyGuideMins)} a day</span>
        </div>

        <div style={groupTitle}>Keep in balance</div>
        {keepRows.map(renderRow)}

        <div style={{ ...groupTitle, marginTop: 18 }}>Build up</div>
        {buildRows.map(renderRow)}

        {/* The total, in the shape Apple Health and Opal both use for a week:
            a small quiet label, then the figure alone at display size, then
            everything else in one muted line under it. It used to be two
            right aligned mono lines carrying two ratios, "1h 15m of 11h 5m
            healthy" over "about 11m a day of 1h 35m a day guide", four
            numbers at nearly the same weight with nothing saying which one to
            read. Mono is for labels here, never for the number a parent came
            to see.

            The window is printed, which is the other half of the fix. Two
            screens quoting different totals for "this week" is survivable
            when each says which week it means, and invisible when neither
            does. */}
        <div style={{ marginTop: 6, paddingTop: 14, borderTop: 'var(--edge)' }}>
          <div style={cardTitle}>Screen time so far</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, margin: '7px 0 0', flexWrap: 'wrap' }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-3xl)',
              letterSpacing: '-0.03em', lineHeight: 1, color: over ? OVER : GOOD,
            }}>
              <CountUp n={totalWeekMins} format={fmtMins} immediate />
            </span>
            {/* Deliberately NOT "of 17h 30m healthy".
                A weekly pot with a total beside it reads as a bar to fill, and
                55m of 17h 30m reads as barely started rather than as a good
                week. The honest comparison is the daily one directly below,
                because the guidance this is built on is a daily figure and the
                weekly number is only ever that figure times seven. */}
            <span style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink-soft)' }}>
              this week
            </span>
          </div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.5, marginTop: 6 }}>
            About {fmtMins(totalDailyAvg)} a day against a {fmtMins(dailyGuideMins)} a day guide.
            <br />
            {weekWindowLine}
          </div>
        </div>

        <details style={{ marginTop: 12 }}>
          <summary style={{ cursor: 'pointer', listStyle: 'none', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--terracotta-dark)' }}>
            Where this guide comes from ›
          </summary>
          <ul style={{ margin: '9px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
            {SCREEN_GUIDE_SOURCES.map(src => (
              <li key={`${src.body} ${src.year}`} style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45 }}>
                <b style={{ color: 'var(--ink)' }}>{src.body}</b> ({src.year}): {src.note}
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.45, margin: '8px 0 0' }}>
            {/* Our stance, said as ours. Three of the bodies above word theirs
                as a cap, so this must never read as a summary of them. It also
                must not claim the guide sits under the guidance: the holiday
                uplift takes the oldest band past Canada's figure. */}
            Our guide is our own steer for the age, not a rule to police. Past age 5 only Canada, of these, names a figure, 2 hours for every age up to 17, so the steps in between are our judgement. What we care about most is what screens crowd out: sleep, movement and real play.
          </p>
        </details>
      </div>

      {/* Guide the child onward: one tap to a real world activity, shown only
          when the week actually needs a nudge. */}
      {showAction && (
        <div style={{ ...card, background: 'var(--terracotta-lt)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', marginBottom: 4 }}>
            {topState.tone === 'grow' ? `A quick way to top up ${name}'s making time` : `Bring the week back into balance`}
          </div>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
            The steadiest fix is not less screen, it is more of the other thing. Point {name} at one real world win and the balance follows.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href="/dashboard/quests" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '9px 14px', textDecoration: 'none', boxShadow: 'var(--lift)' }}>Set a quest</a>
            <a href="/dashboard/quests/crafts" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '9px 14px', textDecoration: 'none', boxShadow: 'var(--lift)' }}>Print something to make</a>
          </div>
        </div>
      )}

      {/* Off screen against on screen: the real world total for the week set
          beside the screen total, so the balance reads at a glance. */}
      <div style={{ ...card, marginBottom: 0, background: 'var(--tint-sage)' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span aria-hidden style={{ width: 42, height: 42, flexShrink: 0, borderRadius: 'var(--radius-tile)', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HappyIcon name="wins" size={30} />
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)', margin: 0 }}>
              {name} put in <b>{fmtMins(offscreen.minutes)} on jobs, printables and getting outside</b> this week, against <b>{fmtMins(totalWeekMins)} on screen</b>, earning <b>{offscreen.stars} {offscreen.stars === 1 ? 'star' : 'stars'}</b> across <b>{offscreen.activities}</b> real world {offscreen.activities === 1 ? 'win' : 'wins'}.
            </p>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.5, color: 'var(--ink-soft)', margin: '6px 0 0' }}>
              This counts the offline things that got recorded, jobs done, printables finished and time outside, not their whole day away from a screen.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
