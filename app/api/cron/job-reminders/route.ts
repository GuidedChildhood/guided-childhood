import { withHeartbeat } from '@/lib/ops/heartbeat'
import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { pushToChild } from '@/lib/quests/kid-push'
import { sendPush } from '@/lib/push/send'
import { bandForQuest, isBand, bandLabelOn, type JobBand } from '@/lib/quests/job-time'
import { isRegion, DEFAULT_REGION } from '@/lib/learning/region'
import { questDueToday } from '@/lib/quests/due'
import { isChildVisible, isHeldForHolidays } from '@/lib/school/child-items'

// A nudge on the child's own phone, at the hour the job can still be done.
//
// Justin: "jobs still outstanding but around job time, either before school or
// after school, so clever enough that bed not made before, clothes ready for
// tomorrow, so looks at job type and works out timely reminder."
//
// Three firings a day, one per band, and the band is worked out from the job's
// own words (lib/quests/job-time.ts). Telling a child at 8pm that their bed is
// not made is worse than saying nothing: the moment has gone and all it does is
// end the day on a telling off. Telling them at 7:15 is a help.
//
// The restraint here is deliberate and is the difference between a reminder and
// a nag:
//   - ONE push per child per band, however many jobs are outstanding. A child
//     with five things left gets one message, not five.
//   - Nothing at all when nothing is outstanding, so a child who is on top of
//     it never hears from us. Being quiet when there is nothing to say is what
//     makes the message mean something when it arrives.
//   - Only children with their own app and a push subscription. There is no
//     fallback to the parent, because chasing a parent about their child's bed
//     is the nagging this product exists to replace.
//
// This is a child facing notification, so it stays a plain factual reminder
// about a thing they agreed to. No streaks at risk, no countdowns, nothing
// engineered to pull them back into the app. The ICO Children's Code is
// explicit that nudges must not be used to keep a child engaged, and a reminder
// that a job is undone is a different thing from a reminder that we miss them.

export const dynamic = 'force-dynamic'

type Quest = { id: string; title: string; user_id: string; child_id: string | null; schedule: string | null; schedule_days: number[] | null; band: string | null }

/**
 * Does this quest fall today? One rule, shared with the board and the child's
 * list, rather than a third copy kept in step by hand. A reminder chasing a job
 * that is not due today is the worst version of this feature.
 */
function dueToday(q: Quest, dow: number): boolean {
  const d = new Date()
  d.setDate(d.getDate() + ((dow - d.getDay() + 7) % 7))
  return questDueToday(q.schedule ?? 'daily', q.schedule_days, d)
}

async function handler(request: Request) {
  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const url = new URL(request.url)
  const raw = url.searchParams.get('band')
  if (!isBand(raw)) {
    return NextResponse.json({ error: 'band must be morning, after_school or evening' }, { status: 400 })
  }
  const band: JobBand = raw

  const admin = createAdminClient()
  const now = new Date()
  const today = now.toISOString().slice(0, 10)
  const dow = now.getDay()

  // Only children who actually have their own app. No link, no push, and no
  // point in the parent hearing about it either.
  const { data: links } = await admin.from('kid_links').select('child_id, user_id')
  if (!links || links.length === 0) return NextResponse.json({ ok: true, sent: 0, reason: 'no linked children' })

  const childIds = links.map(l => l.child_id as string)
  const userIds = [...new Set(links.map(l => l.user_id as string))]

  const [{ data: questRows }, { data: tickRows }, { data: kidRows }, { data: profileRows }] = await Promise.all([
    admin.from('family_quests').select('id, title, user_id, child_id, schedule, schedule_days, band').eq('active', true).in('user_id', userIds),
    admin.from('quest_ticks').select('quest_id, child_id, status, user_id').eq('tick_date', today).in('user_id', userIds),
    admin.from('children').select('id, name').in('id', childIds),
    // The family's own school calendar. Scottish and US terms differ enough
    // that "after school" would be wrong for weeks at a time if we assumed
    // England for everyone.
    admin.from('profiles').select('id, school_region').in('id', [...new Set(links.map(l => l.user_id as string))]),
  ])

  const quests = (questRows ?? []) as Quest[]
  // Anything ticked today counts as handled, pending included: the child has
  // done their part and is waiting on a grown up, so chasing them would be
  // wrong and would read as us not noticing.
  const handled = new Set((tickRows ?? []).filter(t => t.status !== 'rejected').map(t => `${t.child_id}|${t.quest_id}`))
  const handledAny = new Set((tickRows ?? []).filter(t => t.status !== 'rejected').map(t => t.quest_id as string))
  const nameOf = new Map((kidRows ?? []).map(k => [k.id as string, (k.name as string) ?? 'you']))
  const regionOf = new Map((profileRows ?? []).map(p => [p.id as string, isRegion(p.school_region) ? p.school_region : DEFAULT_REGION]))

  let sent = 0
  for (const link of links) {
    const childId = link.child_id as string
    const userId = link.user_id as string

    const outstanding = quests.filter(q =>
      // Their own jobs, and the family's jobs set for everyone (child_id
      // null), which were never read here and so were never reminded.
      (q.child_id === childId || (q.child_id === null && q.user_id === userId)) &&
      dueToday(q, dow) &&
      // The band the family chose, falling back to the guess from the title
      // for every job written before they could choose.
      bandForQuest(q) === band &&
      !handled.has(`${childId}|${q.id}`) &&
      // A shared job holds one tick a day for the whole family, whoever made it.
      !(q.child_id === null && handledAny.has(q.id))
    )
    if (outstanding.length === 0) continue

    // One message, naming one job. Naming the actual job is what makes it
    // useful rather than a number a child learns to swipe away.
    const first = outstanding[0].title
    const more = outstanding.length - 1
    const name = nameOf.get(childId)
    const title = outstanding.length === 1 ? 'One job left' : `${outstanding.length} jobs left`
    // What to call the slot TODAY, not what it is called in term time. On a
    // Saturday or in the holidays "after school" is simply false, and a child
    // reading something obviously untrue learns to stop reading it.
    const whenLabel = bandLabelOn(band, now, regionOf.get(userId) ?? DEFAULT_REGION)
    const body = more > 0
      ? `${first}, and ${more} more to do ${whenLabel}. Tap to tick them off.`
      : `${first}. Still time to do it ${whenLabel}.`

    try {
      await pushToChild(admin, userId, childId, `${title}${name && name !== 'you' ? `, ${name}` : ''}`, body)
      sent++
    } catch { /* one child's dead subscription never stops the rest */ }
  }

  // ── TOMORROW'S KIT, THE EVENING BEFORE ────────────────────────────────────
  //
  // Justin, 14 September 2026, with the To remember card on Jonny's home:
  // "does a day before reminder also?" The card already says "Tomorrow, get
  // it ready tonight" all day. This is the push half of that: in the evening
  // band, one message per child naming what school needs tomorrow, so the
  // bag is packed before bed rather than at the door. The same rules as the
  // card (lib/school/child-items.ts): only the items meant for the child, a
  // routine held in the holidays stays quiet, and nothing at all when
  // tomorrow is empty. A plain fact about tomorrow, nothing engineered to
  // pull them back in, the same line every push on this route holds.
  let kit = 0
  if (band === 'evening') {
    const userIds = [...new Set(links.map(l => l.user_id as string))]
    const tomorrow = new Date(now.getTime() + 86400000)
    const tomorrowDate = tomorrow.toISOString().slice(0, 10)
    const tomorrowDow = tomorrow.getDay()
    const [{ data: actionRows }, holidayRes] = await Promise.all([
      admin.from('school_actions')
        .select('id, user_id, title, kind, due_date, recurs_weekday, sent_to_child, auto_send_to_child')
        .in('user_id', userIds).eq('status', 'open'),
      // Guarded on its own, as the child's page reads it: the column lands
      // with migration 182 and a missing column would blank the whole read.
      admin.from('school_actions').select('id, runs_in_holidays').in('user_id', userIds).eq('status', 'open')
        .then(r => r, () => ({ data: null, error: true as const })),
    ])
    const runsInHolidays = new Map<string, boolean>()
    if (!holidayRes.error) {
      for (const r of (holidayRes.data ?? []) as { id: string; runs_in_holidays?: boolean | null }[]) runsInHolidays.set(String(r.id), r.runs_in_holidays === true)
    }
    type Action = { id: string; user_id: string; title: string; kind: string; due_date: string | null; recurs_weekday: number | null; sent_to_child?: boolean | null; auto_send_to_child?: boolean | null }
    const byUser = new Map<string, Action[]>()
    for (const a of (actionRows ?? []) as Action[]) {
      if (!isChildVisible(a)) continue
      const isRoutine = a.recurs_weekday != null
      const due = isRoutine ? a.recurs_weekday === tomorrowDow : a.due_date === tomorrowDate
      if (!due) continue
      const list = byUser.get(a.user_id) ?? []
      list.push(a)
      byUser.set(a.user_id, list)
    }
    for (const link of links) {
      const childId = link.child_id as string
      const userId = link.user_id as string
      const region = regionOf.get(userId) ?? DEFAULT_REGION
      const items = (byUser.get(userId) ?? []).filter(a => !isHeldForHolidays({ recurs_weekday: a.recurs_weekday, runs_in_holidays: runsInHolidays.get(a.id) ?? false }, tomorrow, region))
      if (items.length === 0) continue
      const name = nameOf.get(childId)
      const title = items.length === 1 ? `Tomorrow: ${items[0].title}` : `Tomorrow: ${items.length} things for school`
      const named = items.slice(0, 3).map(i => i.title).join(', ')
      const more = items.length > 3 ? ` and ${items.length - 3} more` : ''
      const body = items.length === 1
        ? 'Get it ready tonight, then it is done.'
        : `${named}${more}. Get them ready tonight.`
      try {
        await pushToChild(admin, userId, childId, `${title}${name && name !== 'you' ? `, ${name}` : ''}`, body)
        kit++
      } catch { /* one child's dead subscription never stops the rest */ }
    }
  }

  // ── TICKS STILL WAITING FOR A YES, ONCE, IN THE EVENING ───────────────────
  //
  // 1 December 2026, from the end to end review of the jobs loop. The parent
  // gets one push when a child ticks and nothing after it, so a missed buzz
  // left a child's done job sitting unanswered and their screen time held.
  // This is NOT the fallback the header rules out: it never lists what a child
  // has not done. It says their child HAS done something and is waiting on
  // them. One message per parent per day, evening band only, straight to the
  // agree tab. Today's ticks only, so yesterday's never pile up into a count.
  let waiting = 0
  if (band === 'evening') {
    const byParent = new Map<string, Set<string>>()
    const ownerOf = new Map(links.map(l => [l.child_id as string, l.user_id as string]))
    for (const t of tickRows ?? []) {
      if (t.status !== 'pending') continue
      const owner = ownerOf.get(t.child_id as string)
      if (!owner) continue
      const kids = byParent.get(owner) ?? new Set<string>()
      kids.add(t.child_id as string)
      byParent.set(owner, kids)
    }
    const pendingCount = (userId: string) => (tickRows ?? []).filter(t => t.status === 'pending' && ownerOf.get(t.child_id as string) === userId).length
    for (const [userId, kids] of byParent) {
      const n = pendingCount(userId)
      const names = [...kids].map(id => nameOf.get(id)).filter(x => x && x !== 'you' && x !== 'Your child') as string[]
      const who = names.length === 1 ? names[0] : names.length > 1 ? 'The children' : 'Your child'
      try {
        await sendPush({
          userId,
          title: n === 1 ? `${who} is waiting for your yes` : `${n} ticks waiting for your yes`,
          body: n === 1 ? 'One job ticked today. One tap and the star lands.' : `${who} ticked ${n} jobs today. Say yes and the stars land.`,
          url: '/dashboard/quests/manage?tab=agree',
        })
        waiting++
      } catch { /* push is best effort */ }
    }
  }

  return NextResponse.json({ ok: true, band, sent, kit, waiting })
}

// Three cron entries share this route, separated only by ?band=. Each band
// records under its own name so one going quiet is visible on its own.
export const GET = withHeartbeat(
  (req: Request) => `/api/cron/job-reminders?band=${new URL(req.url).searchParams.get('band') ?? 'unknown'}`,
  handler,
)
