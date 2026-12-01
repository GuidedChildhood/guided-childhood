import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { loadRegister, loadSchool } from '@/lib/checker/data'
import { buildChecklistPdf } from '@/lib/checker/pdf'

// A school's Requirement checklist as a PDF (spec section 3). Public on
// purpose: it holds no personal data, only public rules for a public school
// record, the same lines /check/<urn> shows. The emailed copy is built by the
// same function (lib/checker/drain.ts).

export const dynamic = 'force-dynamic'
export const maxDuration = 30

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get('urn') ?? ''
  if (!/^\d{5,7}$/.test(raw)) return NextResponse.json({ error: 'urn wanted' }, { status: 400 })
  try {
    const supabase = createAdminClient()
    const school = await loadSchool(supabase, Number(raw))
    if (!school) return NextResponse.json({ error: 'no such school in the checker' }, { status: 404 })
    const register = await loadRegister(supabase)
    const bytes = await buildChecklistPdf(school, register)
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="requirement-checklist-${school.urn}.pdf"`,
        'Cache-Control': 'public, max-age=3600',
        'X-Robots-Tag': 'noindex',
      },
    })
  } catch (e) {
    console.error('[checker] pdf:', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'could not build the pdf' }, { status: 500 })
  }
}
