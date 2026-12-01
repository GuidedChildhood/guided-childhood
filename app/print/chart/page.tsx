import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/admin'
import { gatherChartSheets } from '@/lib/quests/chart-sheets'
import { readPrintPass } from '@/lib/quests/print-pass'
import AfterSchoolSheets from '@/components/quests/AfterSchoolSheets'

// The star chart, printable with no login (Justin, 1 December 2026: "Print
// button doesn't work"). An installed iPhone app cannot open a print dialog,
// so the dashboard's Print button hands real Safari a link to this page with
// a short lived signed pass (lib/quests/print-pass.ts). The pass names the
// family by id only; the chart is read here, for that family and nobody else,
// and the page asks for the print dialog as soon as it has drawn.
//
// A pass that is forged, malformed or older than half an hour shows nothing
// but the way back.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Star chart to print', robots: { index: false, follow: false } }

export default async function ChartPrintPage({ searchParams }: { searchParams: Promise<{ pass?: string }> }) {
  const { pass } = await searchParams
  const allowed = readPrintPass(pass)

  if (!allowed) {
    return (
      <main className="gc-shell" style={{ maxWidth: 520, margin: '0 auto', padding: '48px 20px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', letterSpacing: '-0.02em', margin: '0 0 8px' }}>This print link has run out</h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 18px' }}>
          Print links last half an hour, to keep your family&apos;s chart private. Open Jobs and star chart in the app and tap Print again.
        </p>
        <Link href="/dashboard/quests/after-school" className="btn btn-gold" style={{ textDecoration: 'none' }}>Open the chart</Link>
      </main>
    )
  }

  const { sheets, week } = await gatherChartSheets(createAdminClient(), allowed.userId, allowed.childId)
  return (
    <div className="gc-shell">
      <AfterSchoolSheets sheets={sheets} week={week} back="/dashboard/quests/after-school" autoPrint stars={allowed.stars} />
    </div>
  )
}
