import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// The letterbox address as a contact card.
//
// Justin, 1 December 2026, having asked for a one tap connect button like the
// one another app uses: "it is complicated to set up, can they just not
// connect their email."
//
// WHY THIS AND NOT A CONNECT BUTTON. A connect button means OAuth into the
// parent's mailbox, which needs Google's restricted scope review and hands us
// a token that can read everything they have ever been sent. The letterbox is
// the opposite promise, written on the card itself: we never see your inbox.
// So the job is not to get into their mail, it is to make forwarding out of it
// take one tap.
//
// WHY A CONTACT CARD IS THAT ONE TAP, AND A mailto: LINK IS NOT. No link can
// forward an email that already exists; mailto only opens a blank compose. The
// actual friction is different: a parent is standing in their mail app looking
// at a letter from school, and our address is back in another app behind a
// Copy button. Saved as a contact, it is simply there: hit Forward, type DiGi,
// tap the name. On every forward after this one too, not only the first.
//
// Served as a route rather than a blob built in the browser because iOS is
// unreliable with blob downloads and completely reliable with a real URL that
// answers text/vcard. This screen is one a parent meets once, so it gets the
// path that works rather than the one with less code.

export const dynamic = 'force-dynamic'

const INBOUND_DOMAIN = process.env.SCHOOL_INBOUND_DOMAIN ?? 'in.guidedchildhood.com'

// vCard 3.0, because it is what every phone's contacts app reads without
// argument. CRLF line endings are required by the spec and iOS does enforce it.
function vcard(address: string): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Letterbox;DiGi School;;;',
    'FN:DiGi School Letterbox',
    'ORG:Guided Childhood',
    `EMAIL;TYPE=INTERNET:${address}`,
    'NOTE:Forward a school email here and DiGi turns it into a reminder.',
    'END:VCARD',
    '',
  ].join('\r\n')
}

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { data } = await supabase
    .from('school_connections')
    .select('forward_token')
    .eq('user_id', user.id)
    .maybeSingle()

  // No letterbox yet means nothing to save. The screen only offers this button
  // once an address exists, so reaching here is a stale tab rather than a bug.
  if (!data?.forward_token) {
    return NextResponse.json({ error: 'no_letterbox' }, { status: 404 })
  }

  return new NextResponse(vcard(`school+${data.forward_token}@${INBOUND_DOMAIN}`), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="digi-school-letterbox.vcf"',
      // The address is this family's private token. Never cached anywhere.
      'Cache-Control': 'no-store, private',
    },
  })
}
