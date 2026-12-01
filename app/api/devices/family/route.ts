import { platformForGuide, offerForNewDevice } from '@/lib/setup-with-me/walk'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isDeviceKind, toFamilyDevice, type FamilyDeviceRow } from '@/lib/devices/family'
import { sendEmail } from '@/lib/email'
import { CONTACT } from '@/lib/content/contact'

// The family's own device list. Read it, add to it when something new arrives
// in the house, rename it, retire it when it is sold or broken.
//
// Nothing here is destructive. Retiring sets a date rather than deleting the
// row, because months of timer sessions point at it and a sold iPad should not
// take last spring's screen time record with it.

export const dynamic = 'force-dynamic'

const MAX_DEVICES = 30

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const [{ data, error }, { data: profile }] = await Promise.all([
    // THIS child's devices plus the household's. Justin, 19 August 2026: "I
    // added devices for Tray and it duplicated them, already added for Jody,
    // should it not be independent?" Migration 217 made a device a per child
    // label; this is the read half. A row with no child is from before the
    // migration, or genuinely everyone's, and shows for every child.
    (() => {
      const q = supabase.from('family_devices')
        .select('id, label, kind, guide_key, shared, retired_at, child_id')
        .eq('user_id', user.id)
      const childParam = new URL(req.url).searchParams.get('child')
      return (childParam ? q.or(`child_id.eq.${childParam},child_id.is.null`) : q)
        .order('created_at', { ascending: true })
    })(),
    supabase.from('profiles').select('devices_asked_at').eq('id', user.id).maybeSingle(),
  ])
  // Before migration 106 the table is not there yet. The list reads as empty
  // and never asked, which is exactly how the app behaved before it existed.
  if (error) return NextResponse.json({ devices: [], askedAt: null })

  return NextResponse.json({
    devices: ((data ?? []) as FamilyDeviceRow[]).map(toFamilyDevice),
    askedAt: (profile as { devices_asked_at?: string | null } | null)?.devices_asked_at ?? null,
  })
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  // Adding nothing is a real answer: a family with no devices to list has
  // still told us, and should stop being asked.
  const incoming: unknown[] = Array.isArray(body.devices) ? body.devices : [body]
  // A device we do not list, named by the parent. Justin, 14 September 2026:
  // "Other, please add, that messages hello@". The name and the kind go to
  // the contact inbox so the catalogue grows from real homes. Nothing that
  // identifies the family travels with it: no name, no email, no id.
  const others = incoming
    .map(d => d as { label?: unknown; kind?: unknown; other?: unknown })
    .filter(d => d.other === true && typeof d.label === 'string' && d.label.trim() && isDeviceKind(d.kind))
    .map(d => ({ label: String(d.label).trim().slice(0, 60), kind: String(d.kind) }))
  const rows = incoming
    .map(d => d as { label?: unknown; kind?: unknown; guideKey?: unknown; shared?: unknown })
    .filter(d => typeof d.label === 'string' && d.label.trim().length > 0 && isDeviceKind(d.kind))
    .slice(0, MAX_DEVICES)
    .map(d => ({
      user_id: user.id,
      // Whose device this is. Checked below before insert; null stays the
      // household's, which every pre 217 row already means.
      child_id: typeof body.child_id === 'string' && body.child_id ? body.child_id : null,
      label: String(d.label).trim().slice(0, 60),
      kind: d.kind as string,
      guide_key: typeof d.guideKey === 'string' && d.guideKey ? d.guideKey : null,
      shared: d.shared === true,
    }))

  // Checked, not trusted: a child id that is not this parent's becomes the
  // household rather than an error, the same soft landing every other write
  // takes.
  if (rows.length > 0 && rows[0].child_id) {
    const { data: owned } = await supabase
      .from('children').select('id').eq('id', rows[0].child_id).eq('parent_id', user.id).maybeSingle()
    if (!owned) for (const r of rows) r.child_id = null
  }

  let added: unknown[] = []
  if (rows.length > 0) {
    const { data, error } = await supabase.from('family_devices')
      .insert(rows).select('id, label, kind, guide_key, shared, retired_at')
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    added = ((data ?? []) as FamilyDeviceRow[]).map(toFamilyDevice)

    // SET IT UP WITH ME (DiGi feature D). A device we have a verified walk for
    // brings an offer from DiGi to set it up together, on Home and in
    // Notifications. Two at most, so adding the whole house at once is one or
    // two kind offers rather than a wall of them. Best effort: the device is
    // saved either way.
    const offers = ((data ?? []) as FamilyDeviceRow[])
      .map(d => ({ d, platform: platformForGuide(d.guide_key) }))
      .filter(x => x.platform)
      .slice(0, 2)
      .map(({ d, platform }) => ({
        user_id: user.id,
        child_id: rows[0]?.child_id ?? null,
        reason: 'A device was added that DiGi has a set up walk for.',
        ...offerForNewDevice({ platform: platform!, deviceLabel: d.label, deviceId: d.id, childId: rows[0]?.child_id ?? null }),
      }))
    if (offers.length > 0) {
      try { await supabase.from('digi_prompts').insert(offers) } catch { /* best effort */ }
    }
  }

  // Stamp the ask so the passport switches from our catalogue to their home,
  // and the prompts stop. Best effort: the devices are saved either way.
  if (body.markAsked === true) {
    await supabase.from('profiles').update({ devices_asked_at: new Date().toISOString() }).eq('id', user.id)
  }

  // Best effort and after the save, so a mail hiccup can never cost a family
  // their device. Sent to the contact inbox, which is where Justin reads.
  if (others.length > 0) {
    try {
      await sendEmail({
        to: CONTACT.email,
        subject: `A device we do not list: ${others.map(o => o.label).join(', ')}`,
        html: `<p>A family added a device that is not in the add a device list.</p><ul>${others.map(o => `<li><strong>${escapeHtml(o.label)}</strong> (${escapeHtml(o.kind)})</li>`).join('')}</ul><p>Worth a suggestion chip and a guide if it comes up again. No family details are attached to this note.</p>`,
        kind: 'operational',
        key: 'device-other',
      })
    } catch { /* the device is saved either way */ }
  }

  return NextResponse.json({ ok: true, devices: added })
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
}

export async function PATCH(req: NextRequest) {
  const { id, label, retired } = await req.json().catch(() => ({}))
  if (!id || typeof id !== 'string') return NextResponse.json({ error: 'bad request' }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const patch: Record<string, unknown> = {}
  if (typeof label === 'string' && label.trim()) patch.label = label.trim().slice(0, 60)
  if (retired === true) patch.retired_at = new Date().toISOString()
  if (retired === false) patch.retired_at = null
  if (Object.keys(patch).length === 0) return NextResponse.json({ error: 'nothing to change' }, { status: 400 })

  // RLS scopes this to their own rows, and the explicit user_id makes that
  // true of the query as well as the policy.
  const { error } = await supabase.from('family_devices')
    .update(patch).eq('id', id).eq('user_id', user.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true })
}
