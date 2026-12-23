import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { sessionUser } from '@/lib/supabase/session'
import { redirect } from 'next/navigation'
import ParentDeviceTime from '@/components/quests/ParentDeviceTime'
import ShareQrButton from '@/components/quests/ShareQrButton'
import HappyIcon from '@/components/kid/HappyIcon'
import { getStarBanks } from '@/lib/quests/bank'
import { questDueToday } from '@/lib/quests/due'
import { phoneAgeBand } from '@/lib/handover/settled'

// The screen timer, on its own page.
//
// It was a card at the top of Balance and stats, which meant starting twenty
// minutes of TV required opening a page about weekly averages and scrolling
// past a chart. Justin asked for it as its own button and its own page, and he
// is right: starting a timer is a thing you do in the moment with a child
// standing next to you, and reading the week is a thing you do sitting down.
// They do not belong on the same screen.

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Screen timer · Guided Childhood' }

export default async function TimerPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')

  // ── AND IF THEY DO HAVE A PHONE, A WAY TO SET IT UP ──────────────────────
  //
  // Justin, 16 August 2026: "where it says 'no phone of their own' it should
  // have the link 'set it up here' and take them to the QR code."
  //
  // The line below has always opened by naming the case where a child has no
  // device, which is right, and then left the other case with nowhere to go. A
  // parent whose child DOES have a phone read a page explaining the workaround
  // for not having one, with no route to the thing they actually wanted. That
  // is why this page came back reported as broken: it is not broken, it is a
  // dead end.
  //
  // Ordered rather than .eq('is_primary', true).maybeSingle(), because
  // is_primary is not unique and maybeSingle ERRORS on more than one row: four
  // of five children on the live account carried the flag. See lib/setup/flags.
  const { data: kids } = await supabase
    .from('children').select('id, name, age_band, is_primary, created_at')
    .eq('parent_id', user.id)
    .order('is_primary', { ascending: false })
    .order('created_at', { ascending: true })
    .limit(1)
  const child = (kids ?? [])[0] as { id: string; name: string | null; age_band: string | null } | undefined

  // Only offer it when there is nothing to offer yet. A family already handed
  // over does not need a second invitation on a page about the timer.
  const { data: links } = await supabase
    .from('kid_links').select('child_id').eq('user_id', user.id)
  const alreadyLinked = (links ?? []).some(l => l.child_id === child?.id)

  // TIME ALLOWED, FIRST (Justin, 1 December 2026: "super easy to run and see
  // time allowed"). One row per child before anything else on the page: the
  // minutes their agreed stars are worth right now, and whether a before
  // screens job is still holding the timer. The same bank the spend route
  // charges and the same gate the start route applies, read here so the
  // answer is on screen before a parent touches a control. Best effort: if a
  // read fails the page is simply the timer, as it was.
  type Allowed = { id: string; name: string; minutes: number; stars: number; holding: number }
  let allowed: Allowed[] = []
  try {
    const { data: everyone } = await supabase
      .from('children').select('id, name, age_band').eq('parent_id', user.id).order('created_at')
    const ids = (everyone ?? []).map(k => k.id as string)
    if (ids.length > 0) {
      const today = new Date().toISOString().slice(0, 10)
      const [banks, { data: gated }, { data: doneToday }] = await Promise.all([
        getStarBanks(supabase, user.id, ids, Object.fromEntries((everyone ?? []).map(k => [k.id as string, (k.age_band as string | null) ?? null]))),
        supabase.from('family_quests').select('id, child_id, schedule, schedule_days')
          .eq('user_id', user.id).eq('active', true).eq('blocks_screens', true),
        supabase.from('quest_ticks').select('quest_id, child_id')
          .eq('user_id', user.id).eq('status', 'approved').eq('tick_date', today),
      ])
      const done = new Set((doneToday ?? []).map(t => `${t.quest_id}|${t.child_id}`))
      allowed = (everyone ?? []).map(k => {
        const bank = banks.find(b => b.child_id === k.id)
        const holding = (gated ?? []).filter(q =>
          (q.child_id === k.id || q.child_id === null) && q.schedule !== 'once'
          && questDueToday(q.schedule as string, (q.schedule_days as number[] | null) ?? null)
          && !done.has(`${q.id}|${k.id}`)).length
        return { id: k.id as string, name: (k.name as string) || 'Your child', minutes: bank?.minutes ?? 0, stars: bank?.balance ?? 0, holding }
      })
    }
  } catch { allowed = [] }

  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: '22px 20px 48px' }}>
      <Link href="/dashboard/quests" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', margin: '-10px 0 6px' }}>
        ← Quests
      </Link>
      <p className="eyebrow" style={{ marginBottom: 4 }}>Screen timer</p>
      <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 6px' }}>
        Start some screen time
      </h1>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 20px' }}>
        {/* The rule, for every family, not only the phone free ones (25
            September 2026). Justin: remind parent and child "it is the way to
            use the system, by requesting on the app or asking, so the system
            runs checks and records". */}
        Every screen goes through the timer. Your child asks on their app, or asks you and you start it here. Either way the jobs are checked, you both see the countdown, and the minutes count in the balance.
      </p>

      {allowed.length > 0 && (
        <section aria-label="Time allowed" style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--lift)', overflow: 'hidden', marginBottom: 18 }}>
          <p className="eyebrow" style={{ margin: 0, padding: '12px 16px 4px' }}>Time allowed</p>
          {allowed.map((k, i) => (
            <div key={k.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px 12px', borderTop: i === 0 ? 'none' : '1px solid var(--ink-light)' }}>
              <span aria-hidden style={{ width: 44, height: 44, borderRadius: 'var(--radius-tile)', background: k.holding > 0 ? 'var(--butter-lt)' : 'var(--tint-green)', border: 'var(--edge)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <HappyIcon name={k.holding > 0 ? 'lock' : 'tv'} size={28} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', lineHeight: 1.2 }}>
                  {k.name}: {k.minutes} minute{k.minutes === 1 ? '' : 's'} ready
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
                  {k.holding > 0
                    ? `${k.holding} before screens job${k.holding === 1 ? '' : 's'} still to do today`
                    : k.stars > 0 ? `From ${k.stars} star${k.stars === 1 ? '' : 's'} agreed this week. Good to go.` : 'No stars to spend yet this week. A job done earns some.'}
                </span>
              </span>
              <Link href={`/dashboard/quests/after-school?child=${k.id}`} style={{ flexShrink: 0, minHeight: 44, display: 'inline-flex', alignItems: 'center', padding: '0 4px', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--terracotta-dark)', textDecoration: 'none' }}>
                Jobs
              </Link>
            </div>
          ))}
        </section>
      )}

      {/* From eleven only, like every other place we bring up a child's own
          phone (lib/handover/settled.ts). A younger family finds the code in Jobs. */}
      {child && !alreadyLinked && phoneAgeBand(child.age_band) && (
        <div style={{
          background: 'var(--terracotta-lt)', border: 'var(--edge)', boxShadow: 'var(--lift)',
          borderRadius: 'var(--radius-btn)', padding: '14px 16px', marginBottom: 18,
        }}>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.5, margin: '0 0 10px', fontWeight: 600 }}>
            {child.name && child.name !== 'Your child' ? child.name : 'Your child'} does have their own phone? Set it up here and they can start their own time, on the same countdown.
          </p>
          <ShareQrButton
            childId={child.id}
            childName={child.name}
            label="Set it up here"
            style={{ fontSize: 'var(--text-base)', padding: '11px 18px', boxShadow: '0 4px 0 var(--terracotta-dark)' }}
          />
        </div>
      )}

      <ParentDeviceTime userId={user.id} />

      {/* WHY EVERY TIME (Justin, 22 November 2026: "show importance of using
          timer system, make sure it is explained on the right page and show
          the benefits"). Below the timer, so starting one is never pushed
          down. Every line is something the product really does: the cron in
          app/api/cron/device-time tells both phones and, at most twice a week,
          sends the parent the words; the balance is on /dashboard/stats. */}
      <details style={{ marginTop: 26, background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '4px 16px 12px' }}>
        <summary style={{ minHeight: 48, display: 'flex', alignItems: 'center', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
          Why use the timer every time
        </summary>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
          {[
            ['The clock says stop, not you', 'When time is up, their own device tells them as well as you. The argument is with the timer, which is much easier to accept.'],
            ['The words arrive with it', 'If stopping is hard, the alert that tells you time is up can carry the line to say. At most twice a week, so it stays useful.'],
            ['Stars become real minutes', 'Jobs are checked before it starts, and every minute counts in the week and the balance, so earning stars means something.'],
            ['Fair and the same for everyone', 'One countdown on both phones. No guessing how long it has been, and no "you said twenty".'],
          ].map(([head, body]) => (
            <li key={head}>
              <span>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>{head}</span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>{body}</span>
              </span>
            </li>
          ))}
        </ul>
      </details>

      <Link
        href="/dashboard/stats"
        className="btn btn-outline"
        style={{ display: 'flex', justifyContent: 'center', marginTop: 22, padding: '15px 20px', fontSize: 'var(--text-md)', textDecoration: 'none' }}
      >
        See the week and the balance →
      </Link>
    </div>
  )
}
