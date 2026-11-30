import Link from 'next/link'
import AfterSchoolChart from '@/components/quests/AfterSchoolChart'
import StarCutSheet from '@/components/quests/StarCutSheet'
import PrintChartButton from '@/components/quests/PrintChartButton'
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
}

export default function AfterSchoolSheets({ sheets, week, back, autoPrint = false, stars = true }: { sheets: AfterSchoolSheet[]; week: string; back: string; autoPrint?: boolean; stars?: boolean }) {
  const withJobs = sheets.filter(s => s.sections.some(x => x.key !== 'bonus'))
  return (
    <div className="asl-print-wrap" style={{ maxWidth: 840, margin: '0 auto', padding: '20px 16px 60px' }}>
      <style>{`
        .asl-page { max-width: 794px; margin: 0 auto 28px; border: var(--edge); border-radius: var(--radius-card); box-shadow: var(--lift); overflow: hidden; background: var(--white); }
        @media print {
          @page { size: A4 portrait; margin: 0; }
          header, nav, .bottom-tab-bar, .rightnow-desktop, .desktop-nav, .no-print { display: none !important; }
          html, body, .gc-shell { background: var(--white) !important; }
          body { zoom: 1 !important; }
          .asl-print-wrap { max-width: none !important; padding: 0 !important; margin: 0 !important; }
          .asl-page { width: 210mm; height: 297mm; max-width: none; margin: 0; border: none; border-radius: 0; box-shadow: none; break-after: page; page-break-after: always; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .asl-print-wrap > div:last-child > .asl-page:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>

      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <div>
          <Link href={back} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
            ← After school list
          </Link>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, letterSpacing: '-0.02em', margin: 0 }}>For the fridge</h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '4px 0 0' }}>
            {stars ? 'Plain A4: each chart, then its stars to cut out.' : 'Plain A4, one sheet each.'}
          </p>
        </div>
        {withJobs.length > 0 && <PrintChartButton auto={autoPrint} />}
      </div>

      {withJobs.length === 0 && (
        <p className="no-print" style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)' }}>
          Nothing on the list yet. <Link href={back} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Add a few jobs</Link> and the sheet fills itself.
        </p>
      )}

      {withJobs.map(s => (
        <div key={s.id}>
          <div className="asl-page">
            <AfterSchoolChart name={s.name} sections={s.sections} week={week} qr={s.qr} />
          </div>
          {stars && (
            <div className="asl-page">
              <StarCutSheet name={s.name} sections={s.sections} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
