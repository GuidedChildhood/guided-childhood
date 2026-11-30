import Link from 'next/link'
import HappyIcon from '@/components/kid/HappyIcon'
import { PrintBrandFooter } from '@gc/shared/components/PrintBrand'
import { jobIconFor } from '@/lib/quests/job-icon'
import { formatWeekBeginning } from '@/lib/quests/star-week'
import { WEEKDAYS } from '@/lib/quests/after-school'
import PrintButton from '@/app/(dashboard)/dashboard/quests/print/PrintButton'

// The fridge sheets for the After school list, one A4 per child. Rendered by
// the real print page (app/(dashboard)/dashboard/quests/after-school/print)
// and by the fixture page at /dev/after-school-print, so what is screenshotted
// is what prints.

export type AfterSchoolSheet = {
  id: string
  name: string
  list: { id: string; title: string; emoji?: string | null }[]
  qr: string | null
}

function Star() {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden>
      <path
        d="M20 4.5l4.6 9.6 10.5 1.4-7.7 7.3 1.9 10.4L20 28.2l-9.3 5 1.9-10.4-7.7-7.3 10.5-1.4z"
        fill="none" stroke="var(--ink-light)" strokeWidth="2" strokeLinejoin="round"
      />
    </svg>
  )
}

export default function AfterSchoolSheets({ sheets, week, back }: { sheets: AfterSchoolSheet[]; week: string; back: string }) {
  const withJobs = sheets.filter(s => s.list.length > 0)
  return (
    <div className="asl-print-wrap" style={{ maxWidth: 840, margin: '0 auto', padding: '20px 16px 60px' }}>
      <style>{`
        .asl-sheet { width: 100%; max-width: 794px; aspect-ratio: 210 / 297; margin: 0 auto 28px; background: var(--white); border: var(--edge); border-radius: var(--radius-card); box-shadow: var(--lift); padding: 5.5%; box-sizing: border-box; display: flex; flex-direction: column; container-type: inline-size; }
        .asl-name { font-family: var(--font-display); font-weight: 900; font-size: 9.5cqw; line-height: 1; letter-spacing: -0.03em; color: var(--ink); margin: 0; overflow-wrap: anywhere; }
        .asl-grid { width: 100%; border-collapse: separate; border-spacing: 0 1.2cqw; table-layout: fixed; }
        .asl-grid th { font-family: var(--font-mono); font-size: 2cqw; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-soft); padding-bottom: 0.6cqw; }
        .asl-job { font-family: var(--font-display); font-weight: 800; font-size: 3.1cqw; color: var(--ink); line-height: 1.15; padding-right: 1.5cqw; }
        .asl-ico svg { width: 100% !important; height: 100% !important; display: block; }
        .asl-box { width: 100%; aspect-ratio: 1; border: 0.35cqw solid var(--ink); border-radius: 1.6cqw; padding: 1.1cqw; box-sizing: border-box; background: var(--white); }
        @media print {
          @page { size: A4 portrait; margin: 0; }
          header, nav, .bottom-tab-bar, .rightnow-desktop, .desktop-nav, .no-print { display: none !important; }
          html, body, .gc-shell { background: var(--white) !important; }
          body { zoom: 1 !important; }
          .asl-print-wrap { max-width: none !important; padding: 0 !important; margin: 0 !important; }
          .asl-sheet { width: 210mm; max-width: none; height: 297mm; aspect-ratio: auto; margin: 0; border: none; border-radius: 0; box-shadow: none; padding: 12mm; break-after: page; page-break-after: always; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .asl-sheet:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>

      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <div>
          <Link href={back} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
            ← After school list
          </Link>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, letterSpacing: '-0.02em', margin: 0 }}>For the fridge</h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '4px 0 0' }}>
            Week beginning {formatWeekBeginning(week)}. Plain A4, one sheet each.
          </p>
        </div>
        {withJobs.length > 0 && <PrintButton />}
      </div>

      {withJobs.length === 0 && (
        <p className="no-print" style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)' }}>
          Nothing on the list yet. <Link href={back} style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Add a few jobs</Link> and the sheet fills itself.
        </p>
      )}

      {withJobs.map(s => (
        <section key={s.id} className="asl-sheet" aria-label={`${s.name}'s after school list`}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '3cqw', marginBottom: '3cqw' }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '2.1cqw', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', margin: '0 0 1cqw' }}>
                After school, before screens
              </p>
              <h2 className="asl-name">{s.name}</h2>
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '2cqw', color: 'var(--ink-soft)', margin: 0, textAlign: 'right', whiteSpace: 'nowrap' }}>
              Week beginning<br /><strong style={{ color: 'var(--ink)' }}>{formatWeekBeginning(week)}</strong>
            </p>
          </div>

          <table className="asl-grid">
            <colgroup>
              <col style={{ width: '40%' }} />
              {WEEKDAYS.map(d => <col key={d} style={{ width: '12%' }} />)}
            </colgroup>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: 'left' }}>Job</th>
                {WEEKDAYS.map(d => <th key={d} scope="col">{d.slice(0, 3)}</th>)}
              </tr>
            </thead>
            <tbody>
              {s.list.map(q => (
                <tr key={q.id}>
                  <td className="asl-job">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '1.6cqw' }}>
                      <span className="asl-ico" style={{ width: '5.4cqw', height: '5.4cqw', flexShrink: 0, display: 'inline-flex' }}>
                        <HappyIcon name={jobIconFor(q.emoji, q.title)} size={40} />
                      </span>
                      <span style={{ overflowWrap: 'anywhere' }}>{q.title}</span>
                    </span>
                  </td>
                  {WEEKDAYS.map(d => (
                    <td key={d} style={{ padding: '0 0.8cqw' }}>
                      <div className="asl-box" aria-label={`${d} star box`}><Star /></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ flex: 1 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '3cqw', border: '0.45cqw solid var(--ink)', borderRadius: '2.6cqw', background: 'var(--butter)', padding: '2.6cqw 3.2cqw', marginTop: '3cqw' }}>
            <span style={{ display: 'inline-flex', gap: '1cqw', flexShrink: 0 }}>
              <span style={{ width: '9cqw', height: '9cqw', background: 'var(--white)', border: '0.35cqw solid var(--ink)', borderRadius: '2cqw', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '1cqw', boxSizing: 'border-box' }} className="asl-ico">
                <HappyIcon name="tv" size={44} />
              </span>
              <span style={{ width: '9cqw', height: '9cqw', background: 'var(--white)', border: '0.35cqw solid var(--ink)', borderRadius: '2cqw', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '1cqw', boxSizing: 'border-box' }} className="asl-ico">
                <HappyIcon name="lock" size={44} />
              </span>
            </span>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '5.6cqw', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--ink)', margin: 0 }}>
              All done? Screens unlocked
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '3cqw', marginTop: '3cqw' }}>
            {s.qr && (
              <span
                aria-label="QR code to update the stars in the app"
                style={{ width: '13cqw', height: '13cqw', flexShrink: 0, display: 'block' }}
                dangerouslySetInnerHTML={{ __html: s.qr.replace('<svg', '<svg width="100%" height="100%"') }}
              />
            )}
            <p style={{ fontSize: '2.4cqw', color: 'var(--ink-soft)', lineHeight: 1.4, margin: 0, flex: 1 }}>
              Take a photo of this chart in the app and we will update the stars. Scan the code to open {s.name}&apos;s page, or tick the jobs there by hand.
            </p>
          </div>
          <div style={{ marginTop: '2cqw' }}><PrintBrandFooter /></div>
        </section>
      ))}
    </div>
  )
}
