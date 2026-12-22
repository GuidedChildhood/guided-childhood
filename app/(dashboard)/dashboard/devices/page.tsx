import Link from 'next/link'
import { getChildren } from '@/lib/children/server'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import BackTo from '@/components/nav/BackTo'
import { redirect } from 'next/navigation'
import type { AgeBand } from '@/lib/content/stages'
import { loadAppsInUse } from '@/lib/apps-in-use/load'
import DeviceHub from './DeviceHub'
import DeviceSweepCard from '@/components/devices/DeviceSweepCard'
import type { DeviceGuide } from './DeviceList'

type ProgressRow = { device_key: string; status?: string; family_device_id?: string | null; agreed_note?: string | null }

const STAGE_MAP: Record<string, { id: string; label: string }> = {
  '4-7':   { id: 'foundation',  label: 'Foundation · Ages 4 to 7' },
  '8-10':  { id: 'builder',     label: 'Builder · Ages 8 to 10' },
  '11-13': { id: 'explorer',    label: 'Explorer · Ages 11 to 13' },
  '13-15': { id: 'shaper',      label: 'Shaper · Ages 13 to 15' },
  '16+':   { id: 'independent', label: 'Independent · Ages 16 and above' },
}

export default async function DevicesPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; child?: string; guide?: string }>
}) {
  // Where the parent came from, so the way out goes back there.
  //
  // This page is reached from Home, the passport and DiGi, and the exit always
  // said Home whichever door was used. A parent working through the passport
  // tapped "Set up the devices", did it, pressed the only way back and landed
  // somewhere they had not been, with their place in the passport lost.
  //
  // Read from the link rather than the referrer: a referrer is stripped by
  // enough browsers and privacy settings that the back button would silently
  // change meaning depending on the reader's setup.
  const { from, child: childParam, guide } = await searchParams
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  // Which child this page is about: the ?child= param when the parent has
  // switched, the primary child otherwise. See lib/children/server.ts.
  const { child } = await getChildren<{
    id: string; name: string | null; age_band: string | null; is_primary: boolean | null
  }>(supabase, user.id, childParam, 'name, age_band')

  const ageBand = (child?.age_band as AgeBand) ?? '11-13'
  const stage = STAGE_MAP[ageBand] ?? STAGE_MAP['11-13']
  const childAge = { '4-7': 6, '8-10': 9, '11-13': 12, '13-15': 14, '16+': 16 }[ageBand] ?? 12

  // Progress comes back in two scopes now: rows about a GUIDE, which is what
  // the coverage board and the catalogue read, and rows about a SCREEN, added
  // by migration 169 because one guide covers more than one screen and ticking
  // the iPhone was ticking the iPad with it.
  //
  // Read in its own guarded pair rather than folded into the query below,
  // because naming a column that does not exist yet fails the WHOLE query it
  // is part of, and migrations here are run by hand. perDevice false means 169
  // has not landed, and the page then behaves exactly as it did before.
  async function readProgress(): Promise<{ rows: ProgressRow[]; perDevice: boolean }> {
    // agreed_note arrived with 306 and is asked for first, on the same rule:
    // name it and the whole query fails on an environment that is one migration
    // behind, so the widest read is tried and each fallback drops one column.
    const withNote = await supabase
      .from('device_setup_progress')
      .select('device_key, status, family_device_id, agreed_note')
      .eq('user_id', user!.id)
    if (!withNote.error) return { rows: (withNote.data ?? []) as ProgressRow[], perDevice: true }

    const withDevice = await supabase
      .from('device_setup_progress')
      .select('device_key, status, family_device_id')
      .eq('user_id', user!.id)
    if (!withDevice.error) return { rows: (withDevice.data ?? []) as ProgressRow[], perDevice: true }

    const legacy = await supabase
      .from('device_setup_progress')
      .select('device_key, status')
      .eq('user_id', user!.id)
    return { rows: (legacy.data ?? []) as ProgressRow[], perDevice: false }
  }

  const [{ data: devicesData }, { data: stageNote }, progress, appsInUse] = await Promise.all([
    supabase
      .from('device_guides')
      .select('device_key, name, category, emoji, min_age, subtitle, why, steps, note, sort_order')
      .order('sort_order', { ascending: true }),
    supabase
      .from('device_stage_notes')
      .select('desc_text, science')
      .eq('stage_id', stage.id)
      .maybeSingle(),
    readProgress(),
    loadAppsInUse(supabase, user.id, child ?? null).catch(() => null),
  ])

  const devices = (devicesData ?? []) as DeviceGuide[]
  // status is done (settings in place) or not_owned (we do not have this yet).
  // Before migration 090 there is no status column, so a missing value reads
  // as done, exactly as it did before.
  const guideRows = progress.rows.filter(p => !p.family_device_id)
  const completedKeys = guideRows.filter(p => (p.status ?? 'done') !== 'not_owned').map(p => p.device_key)
  const notOwnedKeys = guideRows.filter(p => p.status === 'not_owned').map(p => p.device_key)
  // null, not an empty list, when 169 is not there. The two mean different
  // things downstream: no screens ticked, versus we cannot tell yet.
  //
  // A screen is counted when its status is anything but not_owned, which since
  // 306 means done OR agreed. This is the same rule progress.ts, journey.ts and
  // passport-sections.ts have always used, and it is what makes an agreed
  // screen unlock the stage. What differs is only how it READS, which is the
  // two lists below.
  const doneDeviceIds = progress.perDevice
    ? progress.rows.filter(p => p.family_device_id && (p.status ?? 'done') !== 'not_owned').map(p => p.family_device_id as string)
    : null
  // Agreed rather than set up, and the words the family used. The row says
  // Agreed instead of Settings in place off the back of these, so nobody can
  // glance at this page and think controls are on when they are not.
  const agreedDeviceIds = progress.perDevice
    ? progress.rows.filter(p => p.family_device_id && p.status === 'agreed').map(p => p.family_device_id as string)
    : null
  const agreedKeys = guideRows.filter(p => p.status === 'agreed').map(p => p.device_key)
  const agreedNotes: Record<string, string> = {}
  for (const row of progress.rows) {
    if (row.status !== 'agreed' || !row.agreed_note) continue
    agreedNotes[row.family_device_id ?? row.device_key] = row.agreed_note
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 20px 48px' }}>
      {/* A way back. This page is reached from Home, the passport and DiGi, so
          the exit has to match where the parent actually came from. Shared with
          the other four passport destinations rather than written out five
          times, which is how four of them ended up without one. */}
      <BackTo from={from} />

      <div style={{ marginBottom: '20px' }}>
        <p className="eyebrow" style={{ marginBottom: '4px' }}>Device Safety Hub</p>
        {/* THE NAME ON THE THING ITSELF. From the Mobbin sweep: Greenlight
            heads the section "___'s tasks" rather than relying on the switcher
            above to say whose. It is the same principle as Justin's passport
            complaint, a figure needs an owner ON the figure, and it is the one
            that survives a parent scrolling past the switcher. */}
        <h1 style={{ fontSize: 'clamp(1.9rem, 6vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '8px' }}>
          {child?.name && child.name !== 'Your child'
            ? `${child.name}'s devices`
            : 'Set up every device the right way'}
        </h1>
        <p style={{ color: 'var(--ink)', fontSize: 'var(--text-md)' }}>
          Step by step guides for every device{child?.name && child.name !== 'Your child' ? ` ${child.name} uses` : ' your family uses'}, matched to age.
        </p>
      </div>

      <DeviceSweepCard />

      {/* One list of screens, each carrying its own guide and its own status,
          then the layers the list cannot show, then the catalogue folded away.
          The old shape put the family's own devices and our whole catalogue
          side by side as two lists, which is the confusion Justin reported. */}
      <DeviceHub
        devices={devices}
        childAge={childAge}
        childName={child?.name ?? null}
        initialCompleted={completedKeys}
        initialNotOwned={notOwnedKeys}
        initialDoneDevices={doneDeviceIds}
        initialAgreed={agreedKeys}
        initialAgreedDevices={agreedDeviceIds}
        initialAgreedNotes={agreedNotes}
        from={from ?? null}
        initialGuide={guide ?? null}
      />

      {/* The apps on those screens (22 December 2026). A screen's settings and
          an app's settings are two jobs, so this is a door to the second one
          and not another list here. Hidden until migration 443 is run. */}
      {appsInUse?.ready && child && (
        <Link href={`/dashboard/apps?child=${child.id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, background: 'var(--tint-butter)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '16px 18px', marginTop: '20px', color: 'var(--ink)', textDecoration: 'none' }}>
          <span>
            <span style={{ display: 'block', fontWeight: 900, fontSize: 'var(--text-lg)', lineHeight: 1.25 }}>
              {appsInUse.uses.length === 0 ? `Which apps does ${child.name && child.name !== 'Your child' ? child.name : 'your child'} use?` : 'The apps on them'}
            </span>
            <span style={{ display: 'block', fontSize: 'var(--text-base)', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
              {appsInUse.uses.length === 0 ? 'Tell DiGi, and get the settings for each one at this age.' : appsInUse.uses.slice(0, 3).map(a => a.name).join(', ') + (appsInUse.uses.length > 3 ? ` and ${appsInUse.uses.length - 3} more` : '')}
            </span>
          </span>
          <span style={{ fontWeight: 800, textDecoration: 'underline', flexShrink: 0 }}>{appsInUse.uses.length === 0 ? 'Pick' : 'Open'}</span>
        </Link>
      )}

      {/* The stage's research, AFTER the screens (25 September 2026). It used
          to open the page, so a parent sent here to set up their devices read
          a card of research before reaching a single device of their own.
          Justin: "present them with devices ... so they know which ones they
          have and if they set up relevant settings". The list is the job;
          this is the why, for anyone who wants it. */}
      {stageNote && (
        <div style={{ background: 'var(--stage-3)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '18px 20px', marginTop: '20px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--terracotta)', marginBottom: '6px' }}>
            {stage.label}
          </div>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.6, marginBottom: '12px' }}>
            {stageNote.desc_text}
          </p>
          <div style={{ background: '#fff', border: 'var(--edge)', borderRadius: '10px', padding: '12px 14px', borderLeft: '3px solid var(--terracotta)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terracotta)', marginBottom: '4px' }}>
              What the research says at this age
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.6 }}>
              {stageNote.science}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
