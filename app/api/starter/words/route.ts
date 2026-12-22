import { NextRequest, NextResponse } from 'next/server'
import { wordsForWorry } from '@/lib/starter/worry-words'

// The script for the worry a parent ticked, for the stage check result. Public,
// like /say/<id>, and it takes only a worry id and a stage number: nothing
// about the family is sent or kept.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams
  const words = await wordsForWorry((q.get('worry') ?? '').slice(0, 40), Number(q.get('stage')))
  return NextResponse.json({ words }, { headers: { 'Cache-Control': words ? 'public, max-age=300, s-maxage=3600' : 'no-store' } })
}
