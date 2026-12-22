// The notifications hub feed: everything that has popped up for a parent,
// gathered from across the app into one list they reach from the bell. The
// things a child is waiting on lead (a tick to approve, an idea pitched),
// then DiGi stepping in, then school and the rest. One shape, newest and
// most urgent first, each with the one tap that acts on it.

import { followUpOpener, newsOpener } from '@/lib/digi/followup-queue'
import { deviceLabel } from '@/lib/quests/device-time'
import { digiPromptHref, resealDigiHref } from '@/lib/digi/prompt-token'
import { isSituationKey, PARENT_LINE, PARENT_DIGI_LINE, PHOTO_ASK_FIRST, ALERT_SHOW_HOURS, ALERT_KEEP_DAYS } from '@/lib/kid/ask-before-tap'
import { parentShowLine } from '@/lib/kid/ask-box'
import { SHOW_KEY, showHref, showPush } from '@/lib/kid/show-grown-up'
import { showFrom, shortDate, toGo, daysBetween } from '@/lib/school/lead-up'

type NotifClient = Pick<import('@supabase/supabase-js').SupabaseClient, 'from'>

export type Notification = {
  id: string
  kind: 'approve' | 'ask' | 'digi' | 'school' | 'device' | 'screen' | 'win' | 'tell'
  icon: string
  title: string
  body: string
  href: string
  at: string
  urgent: boolean
  // School only: whether this is a weekly routine (so it can be cleared for
  // the week and kept) versus a one off (cleared for good).
  recurring?: boolean
  // A screen time ask (the row to say yes to) or a win (the child and what the
  // well done is for), so the card acts in place (13 October 2026).
  childId?: string
  ref?: string
  // DiGi only: the button's words when the card is news, not a worry the
  // parent raised (30 November 2026).
  cta?: string
}

export type NotificationFeed = {
  items: Notification[]
  count: number
  urgentCount: number
}

export async function getNotifications(supabase: NotifClient, userId: string): Promise<NotificationFeed> {
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10)
  const twoDaysAgo = new Date(Date.now() - 48 * 3600 * 1000).toISOString()
  const [childrenRes, questsRes, ticksRes, asksRes, schoolRes, digiRes, sessionsRes, printablesRes,
    screenAsksRes, daysRes, lessonsRes, wellDoneRes, toldRes, showRes] = await Promise.all([
    supabase.from('children').select('id, name').eq('parent_id', userId),
    supabase.from('family_quests').select('id, title, emoji').eq('user_id', userId),
    supabase.from('quest_ticks').select('id, quest_id, child_id, tick_date').eq('user_id', userId).eq('status', 'pending').gte('tick_date', weekAgo),
    supabase.from('quest_requests').select('id, child_id, title, emoji, created_at, status').eq('user_id', userId).eq('status', 'pending'),
    supabase.from('school_actions').select('id, kind, title, due_date, created_at, recurs_weekday, cleared_on, child_id, added_by, added_by_child_id').eq('user_id', userId).eq('status', 'open'),
    supabase.from('digi_prompts').select('id, kind, title, body, href, created_at').eq('user_id', userId).eq('status', 'pending'),
    supabase.from('device_sessions').select('id, child_id, device, ends_at').eq('user_id', userId).eq('status', 'active').gt('ends_at', new Date().toISOString()),
    // Printables a child says they finished, waiting on the parent to confirm.
    // Fails soft to nothing before migration 087.
    supabase.from('printable_completions').select('id, child_id, title, emoji, stars, created_at').eq('user_id', userId).eq('status', 'pending'),
    // THE CHILD'S SIDE OF THE LINK (13 October 2026). A screen time ask waiting
    // on a yes (the same twelve hours the timer page lists), and the child's
    // wins of the last two days: a finished five a day and a lesson they passed
    // themselves. Every read here fails soft to nothing.
    supabase.from('device_requests').select('id, child_id, device, minutes, created_at').eq('user_id', userId).eq('status', 'pending')
      .gte('created_at', new Date(Date.now() - 12 * 3600 * 1000).toISOString()),
    supabase.from('kid_days').select('child_id, day, completed_at').eq('user_id', userId).not('completed_at', 'is', null).gte('completed_at', twoDaysAgo),
    supabase.from('lesson_completions').select('id, child_id, completed_at').eq('user_id', userId).eq('passed', true).not('child_id', 'is', null).gte('completed_at', twoDaysAgo).limit(10),
    // The well dones already sent, so an answered win leaves (migration 376;
    // select * so a database without the ref column reads, not errors).
    supabase.from('kid_nudges').select('*').eq('user_id', userId).gte('created_at', twoDaysAgo).limit(50),
    // Ask before you tap (DiGi feature F, migration 412): a child tapped Tell
    // my grown up. The row is the situation key and the time, nothing else.
    // Fails soft to nothing before the migration.
    // select * so the via column (migration 414, DiGi feature G) is read where it
    // exists and a database without it still reads.
    supabase.from('ask_before_tap_alerts').select('*').eq('user_id', userId).is('seen_at', null)
      .gte('created_at', new Date(Date.now() - ALERT_SHOW_HOURS * 3600 * 1000).toISOString())
      .order('created_at', { ascending: false }).limit(10),
    // "I need to show you something" (migration 442). Not on the 72 hour clock:
    // it stays until somebody opens it. Its own read, so ten newer worries can
    // never push it off the list.
    supabase.from('ask_before_tap_alerts').select('id, child_id, created_at').eq('user_id', userId).eq('situation_key', SHOW_KEY).is('seen_at', null)
      .gte('created_at', new Date(Date.now() - ALERT_KEEP_DAYS * 86400000).toISOString())
      .order('created_at', { ascending: false }).limit(20),
  ])

  const childName = new Map((childrenRes.data ?? []).map(c => [c.id as string, c.name as string]))
  // The early reminders a parent chose (migration 401), read on their own so a
  // database without the column still shows every item on the automatic plan.
  const remindDays = new Map<string, number[] | null>()
  try {
    const ids = (schoolRes.data ?? []).filter(s => s.due_date).map(s => s.id as string)
    if (ids.length) {
      const { data, error } = await supabase.from('school_actions').select('id, remind_days').in('id', ids)
      if (!error) for (const r of (data ?? []) as { id: string; remind_days?: number[] | null }[]) remindDays.set(String(r.id), r.remind_days ?? null)
    }
  } catch { /* pre 401 */ }
  const quest = new Map((questsRes.data ?? []).map(q => [q.id as string, q as { title: string; emoji: string }]))
  const nameOf = (id: string | null) => (id && childName.get(id)) || 'Your child'

  const items: Notification[] = []

  // "I need to show you something" goes above everything: no reason given, so
  // it could be the worst one. One card per child, opening on what to do and
  // say. Not marked seen by the tap: the page does that once it is on screen,
  // because the child is told when it has been opened.
  const shown = new Set<string>()
  for (const t of showRes?.data ?? []) {
    const child = t.child_id as string
    if (shown.has(child)) continue
    shown.add(child)
    items.push({
      id: `show-${t.id}`, kind: 'tell', icon: '🙋', urgent: true,
      title: showPush(childName.get(child) ?? null).title,
      body: 'Go to them now. Stay calm.',
      href: showHref(String(t.id)), at: String(t.created_at),
    })
  }

  // A child chose to tell. Leads the feed: urgent, and the tap opens DiGi with
  // the situation in the parent's words (for a photo or a stranger, the
  // "Something happened" playbook), sealed so no words ride in the link.
  for (const t of toldRes?.data ?? []) {
    const key = t.situation_key as string
    if (!isSituationKey(key)) continue
    // Show my grown up, from the box (DiGi feature G): the same row, opened
    // into Is this OK? (feature A) as a draft, so the parent asks to see the
    // screen and adds the screenshot. Built from the key, never the words.
    if (t.via === 'box') {
      items.push({
        id: `tell-${t.id}`, kind: 'tell', icon: '🙋', urgent: true,
        title: `${nameOf(t.child_id as string)} wants to show you something`,
        // A photo worry never opens the screenshot draft: it opens the Something
        // happened playbook, the same as the photo tile does.
        body: key === 'photo' ? `${PARENT_LINE.photo} ${PHOTO_ASK_FIRST}` : `${PARENT_LINE[key]} They want to show you what is on their screen. Ask to see it, then check it together.`,
        href: key === 'photo'
          ? digiPromptHref(userId, PARENT_DIGI_LINE.photo, { child: t.child_id as string })
          : digiPromptHref(userId, parentShowLine(key), { child: t.child_id as string, mode: 'draft' }),
        at: String(t.created_at),
      })
      continue
    }
    items.push({
      id: `tell-${t.id}`, kind: 'tell', icon: '🙋', urgent: true,
      title: `${nameOf(t.child_id as string)} tapped Tell my grown up`,
      body: `${PARENT_LINE[key]} They chose to tell you, which is the part that matters.`,
      href: digiPromptHref(userId, PARENT_DIGI_LINE[key], { child: t.child_id as string }),
      at: String(t.created_at),
    })
  }

  // A child ticked a quest and is waiting on the stars: the most urgent, a
  // child is stood there.
  for (const t of ticksRes.data ?? []) {
    const q = quest.get(t.quest_id as string)
    items.push({
      id: `tick-${t.id}`, kind: 'approve', icon: '✅', urgent: true,
      title: `${nameOf(t.child_id as string)} finished a quest`,
      body: q ? `${q.emoji} ${q.title} · tap to land the stars` : 'Tap to approve the stars',
      // Manage jobs, which leads with Waiting on you, so the tap lands on the
      // Done button. The push routes were moved here earlier today and this
      // feed was not, so in the app the same notification still went to the
      // whole board. Same bug, the other half of it.
      href: '/dashboard/quests/manage?tab=agree', at: String(t.tick_date),
    })
  }

  // A child finished a printable at home and is waiting on the grown up to
  // confirm it so the stars land. Urgent like a tick: a child did real work.
  for (const p of printablesRes.data ?? []) {
    items.push({
      id: `printable-${p.id}`, kind: 'approve', icon: '🖍️', urgent: true,
      title: `${nameOf(p.child_id as string)} finished a printable`,
      body: `${p.emoji ?? '🖍️'} ${p.title} · tap to confirm and land ${p.stars} stars`,
      // NOT Manage jobs. The printable confirm card is on the quests board and
      // only there, so this anchors to it. Sending this one to Manage jobs with
      // the ticks would look consistent and land a parent on a page that cannot
      // do the thing the notification just promised.
      href: '/dashboard/quests#printables-to-confirm', at: String(p.created_at),
    })
  }

  // A child pitched their own quest or asked for a printable.
  for (const a of asksRes.data ?? []) {
    const t = String(a.title)
    const isPrint = t.startsWith('Print the ') || (t.startsWith('Please can I do the ') && t.endsWith(' printable'))
    items.push({
      id: `ask-${a.id}`, kind: 'ask', icon: isPrint ? '🖨️' : '💡', urgent: false,
      title: `${nameOf(a.child_id as string)} asked for something`,
      body: `${a.emoji ?? '⭐'} ${a.title}`,
      // Manage jobs renders "<name> asked for this" with the turn it into a job
      // control, so this is a decision and belongs there with the ticks.
      href: '/dashboard/quests/manage?tab=agree', at: String(a.created_at),
    })
  }

  // DiGi stepping in: the proactive prompt from the family's own data. When
  // the prompt carries its own link (a share nudge to open Lessons), the
  // notification points straight there, so it opens exactly what to do rather
  // than only a chat.
  for (const d of digiRes.data ?? []) {
    items.push({
      id: `digi-${d.id}`, kind: 'digi', icon: '◎', urgent: false,
      title: d.title as string,
      body: d.body as string,
      // A follow up card made before 7 October 2026 has no href, and "You
      // flagged: How did that go?" told DiGi nothing. The thread is the body.
      // Sealed for this parent (lib/digi/prompt-token.ts): the thread names the
      // child and the family's words, so it never rides in the URL as text. A
      // card stored before 7 November 2026 with ?q= words is resealed here.
      href: resealDigiHref(d.href as string | null, userId) || digiPromptHref(userId,
        d.kind === 'follow_up' ? followUpOpener(String(d.body))
          : d.kind === 'new_research' ? newsOpener(String(d.title))
          : `You flagged: ${d.title}. Can we talk it through?`,
      ),
      at: String(d.created_at),
      cta: d.kind === 'new_research' ? 'What it means for us' : undefined,
    })
  }

  // Something from school still open. A one off shows until it is done. A
  // weekly routine (PE kit every Thursday) only shows on its own weekday, and
  // once cleared for today it steps back until next week, so it never nags
  // every single day.
  const today = new Date().toISOString().slice(0, 10)
  const todayWeekday = new Date().getDay()
  for (const s of schoolRes.data ?? []) {
    const recurs = (s as { recurs_weekday?: number | null }).recurs_weekday
    if (recurs != null) {
      if (recurs !== todayWeekday) continue
      if (String((s as { cleared_on?: string | null }).cleared_on ?? '') === today) continue
    }
    // NOT AN ALERT UNTIL IT IS TIME. Justin, 19 November 2026: the Anderson
    // shelter project, due 1 December, was on the bell the moment it was
    // snapped. A dated one off now waits for its first early reminder (a week
    // before for a long project, two days before for anything else), which is
    // when there is something to do. It was always on the school calendar.
    const lead = { kind: String((s as { kind?: string }).kind ?? ''), due_date: (s.due_date as string | null) ?? null, created_at: (s.created_at as string | null) ?? null, remind_days: remindDays.get(String(s.id)) ?? null }
    if (recurs == null && lead.due_date) {
      const from = showFrom(lead, today)
      if (from && today < from) continue
    }
    const due = lead.due_date
      ? ` · due ${shortDate(lead.due_date)}${daysBetween(today, lead.due_date) >= 2 ? ` · ${toGo(lead.due_date, today)}` : ''}`
      : recurs != null ? ' · today' : ''
    // WHOSE, AND WHO PUT IT THERE. Justin, red penning: "I added a school
    // reminder on Jody's app and it appeared on the parent's notification,
    // which is good, but it has no reference to which child, and that it was
    // one THEY added, not the parent."
    //
    // Both facts were already on the row and this card threw them away, and
    // each changes what a parent does with it. "From school" reads as the
    // school's own diary; a reminder the child typed themselves is the child
    // asking to be taken seriously, and a parent who answers "who put this
    // here?" wrongly loses the moment. So: the owner's name first, and "added
    // by Jody herself" when the child was the author.
    const row = s as { child_id?: string | null; added_by?: string | null; added_by_child_id?: string | null }
    const owner = row.child_id ? childName.get(row.child_id) ?? null : null
    const author = row.added_by === 'child'
      ? (row.added_by_child_id ? childName.get(row.added_by_child_id) ?? null : null) ?? owner
      : null
    items.push({
      id: `school-${s.id}`, kind: 'school', icon: '🏫', urgent: false,
      title: s.title as string,
      body: author
        ? `${owner ?? 'School'} · added by ${author} from their app${due}`
        : `${owner ? `For ${owner} · from school` : 'From school'}${due}`,
      href: '/dashboard/school', at: String(s.created_at ?? s.due_date ?? today),
      recurring: recurs != null,
    })
  }

  // A live device time session, so a parent glancing at the bell sees it.
  for (const se of sessionsRes.data ?? []) {
    items.push({
      id: `device-${se.id}`, kind: 'device', icon: '⏱️', urgent: false,
      title: `${nameOf(se.child_id as string)} is on their screen time`,
      body: 'A device timer is running now',
      // Straight to the running countdown. A parent tapping "See the timer" on
      // a live session wants the number, now.
      //
      // Justin, 8 August 2026: "See timer should actually take you to the
      // ticking timer." It did not, and the reason is worth recording: this
      // pointed at /dashboard/quests#screen-time back when the timer was a card
      // on that board. The timer then moved to its own page, and the anchor was
      // left behind pointing at a spacer div that now sits above the Balance
      // and stats LINK. So the tap landed on the quests board, near a link to a
      // different page, with no countdown anywhere on the screen.
      //
      // A hash into a page that no longer holds the thing is the quietest kind
      // of broken link: nothing errors, the route resolves, and the parent is
      // simply somewhere else.
      href: '/dashboard/quests/timer', at: new Date().toISOString(),
    })
  }

  // A screen time ask: a child is waiting with a device in their hand. Urgent,
  // and the card says yes in place (NotificationCard), the way approve does.
  for (const r of screenAsksRes.data ?? []) {
    items.push({
      id: `screen-${r.id}`, kind: 'screen', icon: '📱', urgent: true,
      title: `${nameOf(r.child_id as string)} asked for ${r.minutes} min on the ${deviceLabel(String(r.device))}`,
      body: 'Say yes here, or open the timer to choose',
      href: '/dashboard/quests/timer', at: String(r.created_at), childId: String(r.child_id),
    })
  }

  // The child's wins, each with a Send a well done. Not urgent: nobody is
  // waiting, but a well done the same evening is the whole loop.
  const answered = new Set(((wellDoneRes.data ?? []) as { kind?: string | null; ref?: string | null; child_id: string }[])
    .filter(n => n.kind === 'well_done' && n.ref).map(n => `${n.child_id}|${n.ref}`))
  for (const d of daysRes.data ?? []) {
    const ref = `day:${d.day}`
    if (answered.has(`${d.child_id}|${ref}`)) continue
    items.push({
      id: `win-${d.child_id}-${ref}`, kind: 'win', icon: '⭐', urgent: false,
      title: `${nameOf(d.child_id as string)} finished the five a day`,
      body: 'Every step done. A well done from you lands on their home.',
      href: '/dashboard/pathway', at: String(d.completed_at), childId: String(d.child_id), ref,
    })
  }
  for (const l of lessonsRes.data ?? []) {
    const ref = `lesson:${l.id}`
    if (answered.has(`${l.child_id}|${ref}`)) continue
    items.push({
      id: `win-${l.child_id}-${ref}`, kind: 'win', icon: '🎓', urgent: false,
      title: `${nameOf(l.child_id as string)} passed a lesson`,
      body: 'Passed in their own app. A well done from you lands on their home.',
      href: '/dashboard/lessons', at: String(l.completed_at), childId: String(l.child_id), ref,
    })
  }

  // Urgent first, then newest.
  const first = (n: Notification) => Number(n.id.startsWith('show-'))
  items.sort((a, b) => (first(b) - first(a)) || (Number(b.urgent) - Number(a.urgent)) || b.at.localeCompare(a.at))

  return { items, count: items.length, urgentCount: items.filter(i => i.urgent).length }
}
