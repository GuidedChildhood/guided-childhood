import JobsThisWeek from '@/components/passport/JobsThisWeek'
import PassportMini from '@/components/passport/PassportMini'
import PassportSteps from '@/components/passport/PassportSteps'
import PassportPicture, { type PictureStamp } from '@/components/passport/PassportPicture'
import { passportNext } from '@/lib/pathway/passport-next'
import { pageCount } from '@/lib/pathway/page-count'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import { STAGE_STICKERS } from '@/lib/pathway/stage-stickers'
import type { RecordRow } from '@/lib/pathway/record-book-server'

// The passport page's first screen, with fixture data: the small passport, the
// next strip, the picture and the steps card.
//
//   ?v=late   a nine year old who joined late: First steps is a catch up page
//   ?v=quiet  nothing to do this week, so the catch up check is the next step
//   ?v=check  every lesson and talk done, the big check is ready
//   (none)    a seven year old on the first page, a lesson this week
//   ?name=    the example child, so a capture never carries a real one
//   ?mini=all the small passport with all five pages stamped (the film's last shot)

export default async function DevPassportHowTo({ searchParams }: { searchParams: Promise<{ v?: string; name?: string; mini?: string }> }) {
  const { v, name, mini } = await searchParams
  const late = v === 'late' || v === 'quiet'
  const n = late ? 2 : 1
  const kid = name || 'Teo'
  const count = v === 'check'
    ? pageCount({ lessonsDone: 12, lessonsTotal: 12, scriptsDone: 6, scriptsTotal: 6 }, false)
    : pageCount({ lessonsDone: late ? 4 : 3, lessonsTotal: late ? 14 : 12, scriptsDone: 2, scriptsTotal: late ? 8 : 6 }, false)
  const step = passportNext({
    kid, childId: 'c1', stageNum: n, page: STAGE_STICKERS[n - 1].page, count, stamped: false,
    lesson: v === 'check' ? null : { id: 'l1', title: 'How apps keep you watching', heavyWaiting: false },
    weekOpen: v !== 'quiet', opensOn: 'Thursday', script: { id: '7', title: 'The timer goes off' },
    lastPass: v === 'quiet' ? { title: 'Private like a toothbrush', question: 'Can you teach me the four private things?', listenFor: null } : null,
    catchup: v === 'quiet' ? { stageNum: 1, page: STAGE_STICKERS[0].page, friend: STAGE_STICKERS[0].friend } : null,
  })
  const stamps: PictureStamp[] = STAGE_CHARACTERS.map((c, i) => ({
    n: i + 1, page: STAGE_STICKERS[i].page, friend: c.name, img: c.cutout,
    status: i + 1 === n ? 'current' : i + 1 < n ? 'catchup' : 'upcoming',
    fill: i + 1 === n ? count.done / count.total : 0,
    caption: i + 1 === n ? `${count.done} of ${count.total}` : i + 1 < n ? 'One check' : ['Reception', 'Year 3', 'Year 7', 'Year 10', 'Year 12'][i],
    href: '#',
  }))
  const rows: RecordRow[] = [
    ...['The screen never says stop', 'Paws off, ask first', 'Private like a toothbrush', 'How apps keep you watching', 'Kind and safe online'].map((title, i) => (
      { key: `l-${i}`, kind: 'lesson' as const, title, done: i < 3, doneOn: null })),
    ...['The timer goes off', 'Where the phone sleeps tonight'].map((title, i) => (
      { key: `s-${i}`, kind: 'talk' as const, title, done: i < 1, doneOn: null })),
    { key: 'check', kind: 'check', title: 'The big check', done: false, doneOn: null },
  ]
  return (
    <main style={{ background: 'var(--app-bg)', minHeight: '100dvh', padding: '20px 20px 120px' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <header style={{ marginBottom: 10, display: 'flex', gap: 12, alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 2px' }}>Road to sixteen</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', color: 'var(--ink)', margin: 0, lineHeight: 1.15 }}>{kid}&rsquo;s passport</h1>
          </div>
          <PassportMini kid={kid} stamped={mini === 'all' ? [1, 2, 3, 4, 5] : [1]} />
        </header>
        <a href="#steps" style={{
          display: 'flex', gap: 10, alignItems: 'center', minHeight: 48, boxSizing: 'border-box', padding: '10px 14px', margin: '0 0 12px', textDecoration: 'none',
          background: 'var(--terracotta-lt)', border: '1.5px solid var(--terracotta)', borderRadius: 'var(--radius-tile)',
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink)', flexShrink: 0 }}>Next</span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.3 }}>{step.title}</span>
          <span aria-hidden style={{ flexShrink: 0, fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--ink)' }}>›</span>
        </a>
        <PassportPicture kid={kid} stamps={stamps} selected={n} stampedCount={0} milestone={null} />
        <JobsThisWeek kid={kid} inARow={3} href="#" days={[3, 4, 2, 0, 0, 0, 0].map((count, i) => ({ count, today: i === 3, future: i > 3 }))} />
        <PassportSteps
          kid={kid} n={n} count={count} step={step} rows={rows}
          catchups={late ? [{ n: 1, href: '#' }] : []}
        />
      </div>
    </main>
  )
}
