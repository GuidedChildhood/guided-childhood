import Link from 'next/link'
import { HAPPY } from '@gc/shared/happy-news'
import { HappyStar, Star } from '@/components/quests/AfterSchoolChart'

// JOBS, SEEN ON THE PASSPORT (Justin, 3 December 2026: "should all reflect on
// passport and easily seen on passport that quests are being done").
//
// The week's jobs were on this page already, but as one number in a grid a
// long way down ("days of jobs in a row"). A parent who had just snapped the
// fridge chart had no way to see it land here. So the week sits straight under
// the passport picture: seven days, a happy star on each day a job was done
// and agreed, how many that day, and the week's total.
//
// It reads the same approved quest_ticks everything else reads, so a tick from
// the parent's app, the child's app or a photo of either paper chart shows
// here the moment it is agreed. It is a record, never a score, and it is not
// part of the stamp rule (lib/pathway/stamped.ts), so it promises nothing the
// code does not check.

export type JobsDay = { count: number; today: boolean; future: boolean }

const LETTER = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const NAME = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function JobsThisWeek({ kid, days, inARow, href }: { kid: string; days: JobsDay[]; inARow: number; href: string }) {
  const total = days.reduce((n, d) => n + d.count, 0)
  const who = kid === 'Your child' ? 'your child' : kid
  const line = total === 0
    ? `Tick a job in Quests, or snap ${who}'s chart, and the stars land here.`
    : inARow > 1 ? `${inARow} days in a row. Every job done and agreed lands here.`
    : 'Every job done and agreed lands here, from the app or a photo of the chart.'
  return (
    <Link
      href={href} data-block="jobs-week" data-track="passport-jobs-week"
      aria-label={`${kid === 'Your child' ? 'Jobs' : `${kid}'s jobs`} this week: ${total} done. Open Quests.`}
      style={{ display: 'block', margin: '0 0 22px', padding: '14px 14px 12px', background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', textDecoration: 'none', color: 'var(--ink)' }}
    >
      <span style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Jobs this week</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', whiteSpace: 'nowrap' }}>
          {total} done <span aria-hidden>›</span>
        </span>
      </span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {days.map((d, i) => (
          <span key={i} aria-label={`${NAME[i]}: ${d.future ? 'still to come' : d.count === 0 ? 'none yet' : `${d.count} done`}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '4px 0 3px', borderRadius: 12, background: d.today ? 'var(--terracotta-lt)' : 'transparent', opacity: d.future ? 0.4 : 1 }}>
            <span aria-hidden style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: d.today ? 'var(--ink)' : 'var(--ink-muted)' }}>{LETTER[i]}</span>
            <span aria-hidden style={{ width: 'clamp(28px, 9vw, 38px)', aspectRatio: '1', display: 'block' }}>
              {d.count > 0 ? <HappyStar fill={HAPPY.butter} /> : <Star colour="var(--ink-light)" />}
            </span>
            <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', lineHeight: 1, minHeight: '1em', color: 'var(--ink)' }}>{d.count > 0 ? d.count : ''}</span>
          </span>
        ))}
      </span>
      <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, marginTop: 8 }}>{line}</span>
    </Link>
  )
}
