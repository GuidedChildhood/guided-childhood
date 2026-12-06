import type { ChartTip } from '@/lib/quests/chart-extras'
import { countdownForWeek } from '@/lib/quests/chart-extras'
import Link from 'next/link'
import AfterSchoolChart from '@/components/quests/AfterSchoolChart'
import DayChart from '@/components/quests/DayChart'
import StarCutSheet from '@/components/quests/StarCutSheet'
import PrintChartButton from '@/components/quests/PrintChartButton'
import BackToAppNote from '@/components/quests/BackToAppNote'
import type { ChartSection } from '@/lib/quests/after-school'

// The fridge sheets for the After school list, one A4 per child. Rendered by
// the real print page (app/(dashboard)/dashboard/quests/after-school/print)
// and by the fixture page at /dev/after-school-print, so what is screenshotted
// is what prints. The chart itself is components/quests/AfterSchoolChart.

export type AfterSchoolSheet = {
  id: string
  name: string
  sections: ChartSection[]
  qr: string | null
  /** Jobs done and agreed last week, printed at the top of next week's sheet. */
  lastWeek?: number
  /** Sundays in a row the chart came back as a photo, printed when 2 or more. */
  streak?: number
  /** This week's agreed boxes, filled on a sheet printed mid week. */
  live?: Record<string, 'approved' | 'pending'>
  /** The Planet Friend's weekly bubble for this child's stage. */
  tip?: ChartTip
  /** For the birthday countdown; only the month and day are read. */
  dateOfBirth?: string | null
  /** Minutes of screen time one star is worth for this child. */
  starMinutes?: number
  /** The big picture chart, for a child who cannot read yet (children.chart_style). */
  picture?: boolean
  /** The day sheet: one day, one circle a job, no stars to cut out (chart_style 'day'). */
  day?: boolean
}

// A4 only (Justin, 30 November 2026: "it will have to be A4"). The sheet is
// the printable area inside the margin.
const paper = { page: 'A4', margin: 8 } as const

export default function AfterSchoolSheets({ sheets, week, back, backLabel = 'After school list', autoPrint = false, stars = true, safariPath = null }: {
  sheets: AfterSchoolSheet[]; week: string;
  /** Where the back link goes. Null on the Safari print page, which has no login to go back to. */
  back: string | null; autoPrint?: boolean; stars?: boolean
  /** What the back link is called. The child's app goes back to its Printables. */
  backLabel?: string
  /** The login free print page for these sheets, for an installed iPhone app that cannot print itself. */
  safariPath?: string | null
}) {
  const withJobs = sheets.filter(s => s.sections.some(x => x.key !== 'bonus'))
  return (
    <div className="asl-print-wrap" style={{ maxWidth: 840, margin: '0 auto', padding: '20px 16px 60px' }}>
      <style>{`
        .asl-page { max-width: 794px; margin: 0 auto 28px; border: var(--edge); border-radius: var(--radius-card); box-shadow: var(--lift); overflow: hidden; background: var(--white); }
        @media print {
          /* A margin the printer keeps, not zero: home printers cannot ink the
             last few millimetres, and Safari on an iPhone adds its own margin
             whatever the page asks, which pushed a full bleed sheet onto a
             second page. The sheet is sized to fit INSIDE the margin, so it
             lands on one page either way. */
          @page { size: ${paper.page} portrait; margin: ${paper.margin}mm; }

          /* Everything that is not the sheets, or does not hold them, goes.
             Hiding the dashboard frame piece by piece missed the child rail,
             the banners, the install prompt and the floating button, and any
             of them could land on the fridge chart. */
          body:has(.asl-print-wrap) *:not(:has(.asl-print-wrap)):not(.asl-print-wrap):not(.asl-print-wrap *) { display: none !important; }
          body:has(.asl-print-wrap) :has(.asl-print-wrap) { display: block !important; padding: 0 !important; margin: 0 !important; min-height: 0 !important; height: auto !important; background: var(--white) !important; box-shadow: none !important; border: none !important; }
          .no-print { display: none !important; }
          html, body { background: var(--white) !important; }
          body { zoom: 1 !important; }
          .asl-print-wrap { max-width: none !important; padding: 0 !important; margin: 0 !important; }
          /* Sized by the page it lands on, never in millimetres (Justin, 1
             December 2026, printing from Safari on his iPhone: the chart ran
             off the right and the bottom and took four pages for two). Safari
             on iOS ignores the page size and margin above and prints into its
             own smaller area, so a sheet 194mm wide was simply cut off. The
             sheet is as wide as whatever area it is given and keeps the A4
             shape, so it is always whole and always one page. */
          .asl-page { width: 100%; height: auto; max-width: none; margin: 0 auto; border: none; border-radius: 0; box-shadow: none; overflow: hidden; display: block; break-inside: avoid; page-break-inside: avoid; break-after: page; page-break-after: always; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          /* The whole width on an iPhone too. It was held to 92% in case iOS
             ran short of height; Justin's real print (1 December 2026) showed
             a seventh of the page still empty under the sheet. */
          .asl-page > * { width: 100% !important; }
          .asl-print-wrap > div:last-child > .asl-page:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>

      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <div>
          {back ? (
            <Link href={back} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
              ← {backLabel}
            </Link>
          ) : <BackToAppNote />}
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, letterSpacing: '-0.02em', margin: 0 }}>For the fridge</h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '4px 0 0' }}>
            {`Plain ${paper.page}${stars ? ': each chart, then its stars to cut out.' : ', one sheet each.'}`}
          </p>
        </div>
        {withJobs.length > 0 && <PrintChartButton auto={autoPrint} safariPath={safariPath} shareHint={back === null} />}
      </div>

      {withJobs.length === 0 && (
        <p className="no-print" style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)' }}>
          {backLabel !== 'After school list'
            ? 'No jobs on your chart yet. Ask your grown up to add a few and it fills itself.'
            : <>Nothing on the list yet. {back ? <Link href={back} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Add a few jobs</Link> : 'Add a few jobs in the app'} and the sheet fills itself.</>}
        </p>
      )}

      {withJobs.map(s => (
        <div key={s.id}>
          <div className="asl-page">
            {s.day
              ? <DayChart name={s.name} sections={s.sections} qr={s.qr} week={week} friend={s.tip ? { name: s.tip.friend, img: s.tip.img } : undefined} />
              : <AfterSchoolChart name={s.name} sections={s.sections} week={week} qr={s.qr} lastWeek={s.lastWeek} streak={s.streak} live={s.live} tip={s.tip} dateOfBirth={s.dateOfBirth} starMinutes={s.starMinutes} picture={s.picture} />}
          </div>
          {stars && !s.day && (
            <div className="asl-page">
              <StarCutSheet name={s.name} sections={s.sections} countdown={!!countdownForWeek(week, s.dateOfBirth)} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
