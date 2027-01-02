import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sessionUser } from '@/lib/supabase/session'
import type { FirstConcern } from '@/lib/setup/first-five'
import type { EmailScript } from '@/lib/email/worry-script'
import { FOUNDING_NOTE_KEY, appWillWrite, noteWords } from '@/lib/founding-note-send'
import { FOUNDING_TEST_KEY, GROUP_LABEL, familyGroup, foundingNote, foundingTestUrl, mayAskToTest, type FamilyGroup } from '@/lib/founding-test'

// Founder only. Where every family stands, and a note ready to send to the ones
// who drifted (plans/2026-12-22-founding-parents-plan.md).
//
// Nothing is sent from this page. Most parents get the note from the app by itself
// (lib/founding-note-send.ts) and say so here, with no button, so nobody gets it
// twice. For the rest the button opens Justin's own mail app with it filled in.

const FOUNDER_EMAIL = (process.env.FOUNDER_NOTIFY_EMAIL ?? 'justin@thesocialbillboard.com').toLowerCase()
const ORDER: FamilyGroup[] = ['paying', 'testing', 'trying', 'drifted', 'setup']

const text: React.CSSProperties = { fontSize: 'var(--text-md)', lineHeight: 1.55, color: 'var(--ink)', margin: 0 }
const h2: React.CSSProperties = { fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 900, color: 'var(--ink)', margin: '28px 0 10px' }
const card: React.CSSProperties = { background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)', padding: '14px 16px 16px', marginBottom: 12 }
const day = (iso: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'Europe/London' }).format(new Date(iso))

export default async function FamiliesPage() {
  const supabase = await createClient()
  const user = await sessionUser(supabase)
  if (!user) redirect('/login')
  if ((user.email ?? '').toLowerCase() !== FOUNDER_EMAIL) redirect('/dashboard')

  const admin = createAdminClient()
  const now = new Date().getTime()
  const { data: rows, error } = await admin.from('profiles')
    .select('id, email, full_name, created_at, subscription_status, trial_ends_at, open_access_until, onboarding_complete, onboarding_answers, first_checkin_at, email_opt_out')
    .order('created_at', { ascending: false })
  const people = (rows ?? []).map(p => ({ ...p, group: familyGroup(p, now), first: String(p.full_name ?? '').trim().split(/\s+/)[0] || null }))
  const testing = people.filter(p => p.group === 'testing')
  // Asked nothing of us, so asked nothing by us: an opt out is honoured here too.
  // Our own tests use an address with a plus in it, so those go to the bottom.
  const looksTest = (email: unknown) => String(email ?? '').includes('+')
  const ask = people.filter(p => mayAskToTest(p, now) && p.email && !p.email_opt_out)
    .sort((a, b) => Number(looksTest(a.email)) - Number(looksTest(b.email)))
  const ids = [...ask, ...testing].map(p => p.id as string)

  const none = { data: [] as never[] }
  const [{ data: concerns }, { data: kids }, { data: scripts }, { data: started }, { data: looks }, { data: lastAsks }, { data: answers }, { data: finished }] = await Promise.all([
    ids.length ? admin.from('concerns').select('id, user_id, slug, label, status, times_flagged').in('user_id', ids) : none,
    ids.length ? admin.from('children').select('parent_id, stage_id, is_primary').in('parent_id', ids) : none,
    admin.from('scripts').select('sort_order, title, situation, category, stage_id, say_this'),
    ids.length ? admin.from('email_log').select('user_id, sent_at').eq('email_key', FOUNDING_TEST_KEY).in('user_id', ids) : none,
    ids.length ? admin.from('concern_events').select('user_id, created_at').not('score', 'is', null).in('user_id', ids) : none,
    ids.length ? admin.from('email_log').select('user_id, email_key, sent_at').in('email_key', ['ask-3', FOUNDING_NOTE_KEY]).in('user_id', ids) : none,
    ids.length ? admin.from('parent_answers').select('user_id').in('user_id', ids) : none,
    ids.length ? admin.from('daily_sessions').select('user_id').in('user_id', ids).not('completed_at', 'is', null) : none,
  ])
  const startedAt = new Map((started ?? []).map(s => [s.user_id as string, s.sent_at as string]))

  // ask-3 said it was the last time we would ask, so the note does not ask again.
  const promised = new Set((lastAsks ?? []).filter(l => l.email_key === 'ask-3').map(l => l.user_id as string))
  const notedAt = new Map((lastAsks ?? []).filter(l => l.email_key === FOUNDING_NOTE_KEY).map(l => [l.user_id as string, l.sent_at as string]))
  const appWrites = (p: typeof people[number]) => appWillWrite(p, {
    lastAskAt: null,
    hadIt: notedAt.has(p.id as string) || startedAt.has(p.id as string),
    answered: (answers ?? []).some(a => a.user_id === p.id),
    finishedADay: (finished ?? []).some(f => f.user_id === p.id),
  }, now)

  const noteFor = (p: typeof people[number]) => {
    const mine = (concerns ?? []).filter(c => c.user_id === p.id)
    const kid = (kids ?? []).filter(k => k.parent_id === p.id).sort((a, b) => Number(b.is_primary) - Number(a.is_primary))[0]
    const words = noteWords(p.onboarding_answers, mine as FirstConcern[], (kid?.stage_id as string | null) ?? null, (scripts ?? []) as EmailScript[])
    return foundingNote({ firstName: p.first, words, checkedIn: Boolean(p.first_checkin_at), promisedNotToAsk: promised.has(p.id as string), joined: p.created_at as string, link: foundingTestUrl(p.id as string) })
  }
  const checkInDays = (id: string) => new Set((looks ?? []).filter(l => l.user_id === id && (l.created_at as string) >= (startedAt.get(id) ?? '')).map(l => String(l.created_at).slice(0, 10))).size

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '24px 18px 60px' }}>
      <Link href="/dashboard/admin/health" className="tap-target" style={{ ...text, fontWeight: 700 }}>← Admin</Link>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 900, color: 'var(--ink)', margin: '10px 0 6px' }}>Families</h1>
      <p style={text}>{error ? 'The families could not be read. Nothing below is right until this loads.' : 'Worked out from what each family has done. Your own test accounts are counted too.'}</p>

      <ul style={{ listStyle: 'none', padding: 0, margin: '18px 0 0' }}>
        {ORDER.map(g => (
          <li key={g} style={{ ...text, display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <span>{GROUP_LABEL[g]}</span><strong>{people.filter(p => p.group === g).length}</strong>
          </li>
        ))}
      </ul>

      {testing.length > 0 && <h2 style={h2}>Testing now</h2>}
      {testing.map(p => {
        const n = checkInDays(p.id as string)
        return (
          <div key={p.id as string} style={card}>
            <p style={{ ...text, fontWeight: 800 }}>{p.first ?? 'A parent'}</p>
            <p style={text}>Checked in on {n} day{n === 1 ? '' : 's'}. Ends {day(p.open_access_until as string)}.</p>
          </div>
        )
      })}

      <h2 style={h2}>Ask these families</h2>
      {ask.length === 0 && <p style={text}>Nobody to ask just now.</p>}
      {ask.map(p => {
        const note = noteFor(p)
        return (
          <div key={p.id as string} style={card}>
            <p style={{ ...text, fontWeight: 800 }}>{p.first ?? 'A parent'}</p>
            <p style={{ ...text, color: 'var(--ink-soft)' }}>Joined {day(p.created_at as string)}. {p.first_checkin_at ? 'Checked in at least once.' : 'Never checked in.'}{startedAt.has(p.id as string) ? ' Has already had the fourteen days.' : ''}{looksTest(p.email) ? ' Looks like a test account: the address has a plus in it.' : ''}{notedAt.has(p.id as string) ? ` The app sent the note on ${day(notedAt.get(p.id as string)!)}.` : appWrites(p) ? ' The app will send the note by itself, a week after its last question.' : ''}</p>
            {!startedAt.has(p.id as string) && !notedAt.has(p.id as string) && !appWrites(p) && (
              <>
                <details style={{ margin: '10px 0 14px' }}>
                  <summary className="tap-target" style={{ ...text, cursor: 'pointer', fontWeight: 700 }}>Read the note</summary>
                  <p style={{ ...text, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', marginTop: 10 }}>{note.subject}{'\n\n'}{note.body}</p>
                </details>
                <a className="btn btn-gold" href={`mailto:${encodeURIComponent(p.email as string)}?subject=${encodeURIComponent(note.subject)}&body=${encodeURIComponent(note.body)}`}>
                  Open in my email
                </a>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
