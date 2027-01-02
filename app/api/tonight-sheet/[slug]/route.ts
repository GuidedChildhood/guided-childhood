import { NextResponse } from 'next/server'
import { scriptFor } from '@/lib/content/guide-script'
import { problemSheet, sheetGuide, sheetFilename } from '@/lib/problem-sheets/sheets'
import { renderProblemSheet } from '@/lib/problem-sheets/document'

// One tonight sheet as a PDF (2 January 2027). Nothing personal is asked or
// printed, so it is a plain GET anybody can open, and the edge keeps a copy
// for a day. The words to say come from the scripts table when it is made.

export const runtime = 'nodejs'
export const maxDuration = 30

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = sheetGuide(slug)
  if (!guide?.script) return NextResponse.json({ error: 'unknown sheet' }, { status: 404 })
  const sheet = problemSheet(slug, await scriptFor(guide.script.id))
  // No script means no sheet: a page called "say this tonight" with nothing to
  // say is worse than asking the parent to try again.
  if (!sheet) return NextResponse.json({ error: 'try again' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })

  return new NextResponse(new Uint8Array(await renderProblemSheet(sheet)), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${sheetFilename(slug)}"`,
      'Cache-Control': 'public, max-age=300, s-maxage=86400',
      // The guide is the page to find in a search, not its printout.
      'X-Robots-Tag': 'noindex',
    },
  })
}
