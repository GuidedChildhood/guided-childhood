import QRCode from 'qrcode'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'
import { chartWeekStart } from '@/lib/quests/star-week'
import { chartSectionsFor } from '@/lib/quests/after-school'
import { chartTip } from '@/lib/quests/chart-extras'
import { FAMILY_FIXTURE } from '@/app/dev/after-school/fixture'

// The fridge sheets with fixture data, for the A4 screenshot. Justin's own
// example from 30 November 2026, plus a few everyday jobs so the chart shows
// every section. ?print=1 asks for the dialog, as the real page does.
export default async function DevAfterSchoolPrint({ searchParams }: { searchParams: Promise<{ print?: string; stars?: string; chrome?: string; long?: string; week?: string; picture?: string; real?: string; day?: string }> }) {
  const { print, stars, chrome, long, week: weekParam, picture, real, day } = await searchParams
  // ?week=2026-12-07 shows another week's sheet, for the month's decoration.
  const week = /^\d{4}-\d{2}-\d{2}$/.test(weekParam ?? '') ? weekParam as string : chartWeekStart()
  // ?long=1 adds a child with the most rows a sheet takes (CHART_MAX_ROWS), so
  // the print check proves a full chart still fits one page.
  const longQuests = Array.from({ length: 16 }, (_, i) => ({ ...FAMILY_FIXTURE.quests[i % FAMILY_FIXTURE.quests.length], id: `long${i}`, child_id: 'max', title: `${FAMILY_FIXTURE.quests[i % FAMILY_FIXTURE.quests.length].title} ${i + 1}` }))
  const kids = long === '1' ? [...FAMILY_FIXTURE.kids, { id: 'max', name: 'Maximilian' }] : FAMILY_FIXTURE.kids
  // ?real=1 gives the first child the shape that broke on 1 December 2026:
  // four headed sections, a countdown week and long two line names, which is
  // where the rows came out shorter than their words.
  const ev = { band: 'evening', blocks_screens: false, schedule: 'daily' }
  const realQuests = [
    { title: 'Brush teeth, morning', emoji: '⭐', band: 'morning', blocks_screens: false, schedule: 'daily' }, // design-ok: fixture data, the emoji a family stored as the job's key, never drawn
    { title: 'Shoes, coat and bag away', emoji: '👟', band: 'after_school', blocks_screens: true, schedule: 'weekdays' },
    { title: 'Water bottle by the sink', emoji: '💧', band: 'after_school', blocks_screens: true, schedule: 'weekdays' },
    { title: 'Handwriting', emoji: '✍️', band: 'after_school', blocks_screens: true, schedule: 'weekdays' }, // design-ok: fixture data, the emoji a family stored as the job's key, never drawn
    { title: 'Reading', emoji: '📖', ...ev }, { title: 'Brush teeth, night', emoji: '🦷', ...ev },
    { title: 'Uniform ready for tomorrow', emoji: '👕', ...ev, schedule_days: [0, 1, 2, 3, 4] },
    { title: 'Dirty clothes in the wash basket', emoji: '🧺', ...ev },
    { title: 'Play time, no screens', emoji: '🧩', band: null, blocks_screens: false, schedule: 'weekend' },
    { title: 'An hour outside', emoji: '🌳', band: null, blocks_screens: false, schedule: 'daily', schedule_days: [0, 1, 3, 5], is_bonus: true },
  ].map((q, i) => ({ id: `real${i}`, child_id: 'teo', created_at: String(i).padStart(3, '0'), stars: 1, active: true, ...q }))
  const base = real === '1' ? [...FAMILY_FIXTURE.quests.filter(q => q.child_id !== 'teo'), ...realQuests] : FAMILY_FIXTURE.quests
  const allQuests = long === '1' ? [...base, ...longQuests] : base
  const sheets = await Promise.all(kids.map(async k => ({
    id: k.id,
    name: k.name,
    sections: chartSectionsFor(picture && picture !== '1' ? allQuests.filter(q => q.child_id !== k.id).concat(allQuests.filter(q => q.child_id === k.id).slice(0, Number(picture))) : allQuests, k.id),
    lastWeek: ({ teo: 23, alma: 17 } as Record<string, number>)[k.id] ?? 0,
    tip: chartTip(({ teo: '8-10', alma: '4-7', olga: '11-13' } as Record<string, string>)[k.id] ?? null, week),
    streak: ({ teo: 3, alma: 1 } as Record<string, number>)[k.id] ?? 0,
    starMinutes: 5,
    // ?picture=1 shows the big picture chart; ?picture=8 trims each child to eight jobs first.
    picture: !!picture,
    // ?day=1 shows the day sheet.
    day: day === '1',
    qr: await QRCode.toString(`https://www.guidedchildhood.com/dashboard/quests/after-school?child=${k.id}#photo`, {
      type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1A1A2E', light: '#FFFFFF' }, // hex-ok: QR code SVG string, a custom property cannot reach inside it
    }),
  })))
  const page = <AfterSchoolSheets sheets={sheets} week={week} back="/dev/after-school" autoPrint={print === '1'} stars={stars !== '0'} safariPath="/print/chart?pass=fixture" />
  if (chrome !== '1') return page
  // ?chrome=1 wraps the sheets in stand ins for every piece of the dashboard
  // frame (header, child rail, banner, install prompt, setup bar, tab bar,
  // floating button, the padded main), so the print check proves none of it
  // reaches the paper.
  return (
    <div className="gc-shell gc-dash" style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ height: 64, background: 'var(--butter)' }}>FAKE HEADER</header>
      <nav className="desktop-nav">FAKE NAV</nav>
      <main style={{ flex: 1, paddingBottom: 132 }}>
        <div style={{ padding: 12, background: 'var(--pastel-pink)' }}>FAKE BANNER</div>
        <aside style={{ padding: 12 }}>FAKE CHILD RAIL</aside>
        {page}
        <div style={{ position: 'fixed', inset: 'auto 0 0 0', height: 80, background: 'var(--ink)', color: 'var(--white)' }}>FAKE TAB BAR</div>
      </main>
      <div style={{ position: 'fixed', right: 16, bottom: 100 }}>FAKE FLOATING BUTTON</div>
      <div>FAKE INSTALL PROMPT</div>
      <div>FAKE SETUP BAR</div>
    </div>
  )
}
