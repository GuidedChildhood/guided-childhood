'use client'

import ShowPromise from '@/components/settings/ShowPromise'
import FoldSection from '@/components/dashboard/FoldSection'
import { currentChildId } from '@/lib/children/current'
import BirthdayFields, { bandFrom, dobFrom } from '@/components/children/BirthdayFields'
import { SITE_URL } from '@/lib/config/site'

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { QUEST_TEMPLATES, PLAY_FIRST_WHY, STAR_MINUTES } from '@/lib/quests/templates'
import { ROUTINE_PACKS, type RoutinePack } from '@/lib/quests/routines'
import { assessJobLoad } from '@/lib/quests/job-load'
import SettingsList from '@/components/quests/SettingsList'
import JobBalance from '@/components/quests/JobBalance'
import JobComposer from '@/components/quests/JobComposer'
import ChildPing from '@/components/quests/ChildPing'
import SaveChip, { type SaveState } from '@/components/quests/SaveChip'
import SentToast from '@/components/ui/SentToast'
import ChildLinkShare from '@/components/quests/ChildLinkShare'
import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'
import QrHandoverModal from '@/components/quests/QrHandoverModal'
import StarSummary from '@/components/quests/StarSummary'
import ScreenGateBanner from '@/components/quests/ScreenGateBanner'
import { questDueToday } from '@/lib/quests/due'
import { recommendedDailyMinutes, bandLabelFor } from '@/lib/quests/screen-balance'
import { STAGE_LABELS, AGE_BAND_TO_STAGE, type StageKey } from '@/lib/quests/game-picks'
import { gamesForStage } from '@/lib/quest-games/registry'
import { PRINTABLES } from '@/lib/printables/registry'
import { deviceLabel, deviceEmoji, DEVICES, ACTIVITIES, asksActivity, type ActivityKey } from '@/lib/quests/device-time'
import DevicePickerChips, { type DevicePick } from '@/components/devices/DevicePickerChips'
import type { FamilyDevice } from '@/lib/devices/family'
import { ADD_CHILD_NAME_KEY } from '@/lib/digi/new-name'

// When a child asks for a printable their pitch reads either "Print the
// {title} sheet" (full access, no printer at home) or "Please can I do the
// {title} printable" (locked, asking to unlock it). Match either form back to
// the sheet so the parent always gets a real print link right here, not just
// the words. Missing the second form was why a child's printable ask landed
// in notifications with no way to open it.
function printableForAsk(title: string) {
  return PRINTABLES.find(p =>
    title === `Print the ${p.title} sheet` ||
    title === `Please can I do the ${p.title} printable`
  ) ?? null
}

type QuestTab = 'home' | 'messages' | 'manage' | 'rewards' | 'games' | 'share'
const TABS: { key: QuestTab; label: string; icon: HappyIconName; hint: string }[] = [
  { key: 'manage', label: 'Quests', icon: 'jobs', hint: 'Set the tasks' },
  { key: 'rewards', label: 'Rewards', icon: 'wins', hint: 'Prizes to save for' },
  { key: 'games', label: 'Games', icon: 'games', hint: 'Play to learn' },
  { key: 'share', label: 'Share', icon: 'tell', hint: 'Phone or QR code' },
]

// The parent's quest manager. Pick from templates or write your own,
// set what each is worth, set the goal the stars buy, then hand the
// quests over: share the kid link for older children or print the sheet
// for little ones.

type Child = { id: string; name: string; age_band: string | null; phone?: string | null; use_mode?: string | null; daily_limit_minutes?: number | null }

// The hand picked band list went with the pills on 11 September 2026. A band a
// parent taps is a band that never changes; see components/children/BirthdayFields.
type Quest = { id: string; title: string; emoji: string; stars: number; schedule: string; schedule_days?: number[] | null; child_id: string | null; blocks_screens?: boolean }
type Goal = { child_id: string; title: string; stars_needed: number; daily_stars: number | null; achieved_at: string | null }
type KidLink = { child_id: string; token: string }
type Tick = { quest_id: string; child_id: string | null; status: string; tick_date: string; approved_at: string | null }
type Ask = { id: string; child_id: string; title: string; emoji: string; status: string; created_at: string }
type Bank = { child_id: string; earned: number; spent: number; balance: number; minutes: number }
type Spend = { id: string; child_id: string; stars: number; minutes: number; note?: string | null; created_at: string }
type Session = { id: string; child_id: string; device: string; minutes: number; stars: number; ends_at: string; started_at: string }

const SCHEDULE_LABELS: Record<string, string> = {
  daily: 'Every day', weekdays: 'School days', weekend: 'Weekends', once: 'One off',
}

const card: React.CSSProperties = {
  background: '#fff', border: 'var(--edge)', boxShadow: 'var(--lift)',
  borderRadius: 'var(--radius-card)', padding: '20px', marginBottom: '18px',
}

// The happy news icon plate: a white or tinted rounded square with the ink
// edge, holding a drawn HappyIcon or, where no drawn icon fits, an emoji
// that comes from data (a quest's own icon field). Same plate as the child
// app and the Tonight card, so every tile lead on this page matches.
function Plate({ name, emoji, size = 44, icon, tint = '#fff', radius = 12 }: {
  name?: HappyIconName; emoji?: string; size?: number; icon?: number; tint?: string; radius?: number
}) {
  return (
    <span aria-hidden style={{
      width: size, height: size, borderRadius: radius, background: tint, border: 'var(--edge)',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box',
      fontSize: Math.round(size * 0.5), lineHeight: 1,
    }}>
      {name ? <HappyIcon name={name} size={icon ?? Math.round(size * 0.72)} /> : emoji}
    </span>
  )
}

export default function QuestManager() {
  const [children, setChildren] = useState<Child[]>([])
  // Per job: saving, saved (clears itself) or failed. Keyed by quest id so
  // two jobs edited quickly never show each other's tick.
  const [saveState, setSaveState] = useState<Record<string, SaveState>>({})
  const [quests, setQuests] = useState<Quest[]>([])
  // Jobs this family has used before and turned off. Their own history, so
  // putting one back is a tap rather than typing it out from memory.
  const [previous, setPrevious] = useState<Quest[]>([])
  const [goals, setGoals] = useState<Goal[]>([])
  // Finished goals the parent has cleared off the panel. The reward stays
  // recorded server side (DiGi still remembers it), this just stops the earned
  // card from sitting here forever once it has been seen. Keyed by child and
  // the moment it was achieved, kept in the browser so it survives a refresh.
  const [dismissedGoalDone, setDismissedGoalDone] = useState<Set<string>>(new Set())
  const [ticks, setTicks] = useState<Tick[]>([])
  const [links, setLinks] = useState<KidLink[]>([])
  const [activeChild, setActiveChild] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  // The add a job composer that sits at the top of the child's own list. The
  // only way to write a job used to be a lone input far below the ideas grid,
  // so a parent who arrived wanting to add one thing had to scroll past two
  // screens of suggestions to find the box. The obvious button is up here now.
  // Open. Manage jobs exists to add a job, and it used to land on the list
  // with the only visible action being Done, so adding one meant finding and
  // pressing a button first. Justin: "should they goto first add a job or
  // routine". The list is still right underneath.
  const [addOpen, setAddOpen] = useState(true)
  // Whether the parent opened the add panel themselves, as opposed to it simply
  // being open because that is how the card starts.
  //
  // This exists because of what autoFocus does on arrival. The panel is open by
  // default and sits well down the page, so the focused input inside it made
  // the browser scroll straight to it on load: the page appeared to scroll
  // itself the moment it opened, past the very summary it leads with, with the
  // parent not having touched anything.
  //
  // Focus is a good idea when someone has just asked for the composer, and a
  // bad one when they have only just arrived, so it now waits to be asked.
  const [addOpenedByParent, setAddOpenedByParent] = useState(false)
  // What the bottom confirmation is saying, null when nothing.
  const [sent, setSent] = useState<string | null>(null)
  const [goalTitle, setGoalTitle] = useState('')
  const [goalStars, setGoalStars] = useState('20')
  const [dailyStars, setDailyStars] = useState('')
  const [copied, setCopied] = useState(false)
  const [showQr, setShowQr] = useState(false)
  const [addingChild, setAddingChild] = useState(false)
  const [newChildName, setNewChildName] = useState('')
  // A birthday, not a picked band. The band a parent taps never changes; the
  // birthday they give is one the age up cron can read every morning. Without
  // it this page was still creating children who could never get older, which
  // is the fault the setup card was fixed for on 11 September 2026.
  const [newChildDobMonth, setNewChildDobMonth] = useState<number | null>(null)
  const [newChildDobYear, setNewChildDobYear] = useState<number | null>(null)
  const newChildAge = bandFrom(newChildDobMonth, newChildDobYear)
  const [newChildMode, setNewChildMode] = useState<'own' | 'coview'>('own')
  const [phoneDraft, setPhoneDraft] = useState('')
  const [phoneSaved, setPhoneSaved] = useState(false)
  const [limitDraft, setLimitDraft] = useState('')
  const [limitSaved, setLimitSaved] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [ticked, setTicked] = useState<string | null>(null)
  const [firstTask, setFirstTask] = useState('')
  const [firstMsg, setFirstMsg] = useState<string | null>(null)
  const [handMode, setHandMode] = useState<'phone' | 'paper'>('phone')
  const [pingResult, setPingResult] = useState<string | null>(null)
  const [pingDraft, setPingDraft] = useState('')
  // Quests done today fold into a quiet strip, so the manage list stays what is
  // still live rather than a long wall of ticked off rows.
  const [showParentDone, setShowParentDone] = useState(false)
  const [contactsSupported, setContactsSupported] = useState(false)
  const [tab, setTab] = useState<QuestTab>('home')
  const [asksList, setAsksList] = useState<Ask[]>([])
  const [banks, setBanks] = useState<Bank[]>([])
  const [spends, setSpends] = useState<Spend[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [usage, setUsage] = useState<Record<string, number>>({})
  const [askStars, setAskStars] = useState<Record<string, number>>({})
  const [askSchedule, setAskSchedule] = useState<Record<string, string>>({})
  const [spendMsg, setSpendMsg] = useState<string | null>(null)
  // Which screen the marked minutes went on, and what they were doing if the
  // device cannot say. Deliberately unset to begin with: a default here is a
  // guess written into the week's breakdown as though somebody answered.
  const [spendPick, setSpendPick] = useState<DevicePick | null>(null)
  const [spendActivity, setSpendActivity] = useState<ActivityKey | null>(null)
  const [homeDevices, setHomeDevices] = useState<FamilyDevice[]>([])

  // The screens in this house, so marking time offers Ella's iPad rather than
  // the word tablet. No devices listed simply falls back to the five kinds.
  useEffect(() => {
    let on = true
    fetch('/api/devices/family')
      .then(r => r.json())
      .then((d: { devices?: FamilyDevice[] }) => {
        if (on) setHomeDevices((d.devices ?? []).filter(x => !x.retiredAt))
      })
      .catch(() => { /* the picker falls back to the kinds */ })
    return () => { on = false }
  }, [])

  // Open straight to a tab when linked with ?tab=, so the setup step Send
  // your child their phone link lands on Share, not the default Quests tab.
  //
  // ?add_child= opens the add child form, with the name already in it when
  // DiGi offered one. DiGi offers that link when a parent talks about a child
  // we have never been introduced to (lib/digi/new-name.ts), and an offer that
  // lands on a page with the form still closed is an offer that made them do
  // the work twice. The name comes from this tab's sessionStorage, never the
  // URL (6 November 2026): ?add_child=Olga wrote a child's name into request
  // logs and browser history. Taken once, so a reload does not refill it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const t = params.get('tab')
    if (t === 'share' || t === 'rewards' || t === 'games' || t === 'messages') setTab(t)
    // 'manage' was the old default tab, the job list. The jobs live on
    // /dashboard/quests/manage now, so an old link opens the settings list.
    else if (t === 'manage') setTab('home')
    // An empty ?add_child= opens the form blank: the stage check's welcome
    // back card sends a signed in parent here to Check another child.
    if (params.get('add_child') !== null) {
      setAddingChild(true)
      let name = ''
      try {
        name = sessionStorage.getItem(ADD_CHILD_NAME_KEY) ?? ''
        sessionStorage.removeItem(ADD_CHILD_NAME_KEY)
      } catch { /* storage blocked: the form opens blank */ }
      if (name.trim()) setNewChildName(name.trim().slice(0, 60))
    }
  }, [])

  useEffect(() => {
    setContactsSupported('contacts' in navigator)
  }, [])

  async function tickForThem(questId: string) {
    const quest = quests.find(q => q.id === questId)
    // Land the tick locally straight away so the button stays Done and the
    // card can light up, instead of flashing Done then bouncing back.
    const today = new Date().toISOString().slice(0, 10)
    setTicked(questId)
    setTicks(prev => {
      const already = prev.some(t => t.quest_id === questId && t.tick_date === today)
      if (already) {
        return prev.map(t => t.quest_id === questId && t.tick_date === today
          ? { ...t, status: 'approved', approved_at: new Date().toISOString() } : t)
      }
      return [...prev, {
        quest_id: questId, child_id: quest?.child_id ?? activeChild,
        status: 'approved', tick_date: today, approved_at: new Date().toISOString(),
      }]
    })
    try {
      await fetch('/api/quests/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // The same answer the optimistic row above gives: the quest's own
        // child, then the board's active child. currentChildId() reads ?child=
        // from the URL, and this page never carries one, so it answered null,
        // the route inserted a null tick, and the bank counted a null tick for
        // EVERY child: one shared job paid the whole family. The screen showed
        // it credited to one child while the database credited all of them.
        body: JSON.stringify({ quest_id: questId, child_id: quest?.child_id ?? activeChild ?? currentChildId() }),
      })
      await load()
    } catch { /* the optimistic tick stands, next load reconciles */ }
  }

  // Editing a job saves as you go, and now says so.
  //
  // It always saved on its own, but silently, so a parent moving a job off an
  // overloaded Tuesday tapped a day, saw the chip change, and had nothing at
  // all telling them it had stuck. The change looked identical whether it
  // reached the server or not.
  //
  // Which mattered more than it sounds, because the failure was invisible by
  // construction: the optimistic update went in first and only a thrown fetch
  // was caught, so a 401 or a 500 came back as a perfectly ordinary response,
  // nothing reverted, and the parent was left looking at a change that did not
  // exist. Every save now checks the response, puts the old job back when it
  // did not land, and says which happened.
  async function editQuest(questId: string, patch: { title?: string; stars?: number; schedule?: string; schedule_days?: number[] | null; blocks_screens?: boolean }) {
    const before = quests.find(q => q.id === questId)
    setQuests(prev => prev.map(q => q.id === questId ? { ...q, ...patch } as Quest : q))
    setSaveState(s => ({ ...s, [questId]: 'saving' }))
    try {
      const res = await fetch('/api/quests', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quest_id: questId, ...patch }),
      })
      if (!res.ok) throw new Error('not saved')
      setSaveState(s => ({ ...s, [questId]: 'saved' }))
      // The tick is a confirmation, not a label, so it clears itself and the
      // row goes back to being quiet.
      window.setTimeout(() => {
        setSaveState(s => (s[questId] === 'saved' ? { ...s, [questId]: null } : s))
      }, 2200)
    } catch {
      // Put the job back exactly as it was, so the screen and the database
      // agree again, then say so rather than leaving a change that is not real.
      if (before) setQuests(prev => prev.map(q => q.id === questId ? before : q))
      else load()
      setSaveState(s => ({ ...s, [questId]: 'failed' }))
    }
  }

  async function pickContact() {
    type ContactsNavigator = Navigator & {
      contacts?: { select: (props: string[], opts?: { multiple: boolean }) => Promise<{ tel?: string[] }[]> }
    }
    const nav = navigator as ContactsNavigator
    if (!nav.contacts) return
    try {
      const picked = await nav.contacts.select(['tel'], { multiple: false })
      const tel = picked?.[0]?.tel?.[0]
      if (tel) setPhoneDraft(tel)
    } catch { /* cancelled */ }
  }

  async function addChild() {
    if (!newChildName.trim() || !newChildAge) return
    const res = await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'child',
        name: newChildName.trim(),
        date_of_birth: dobFrom(newChildDobMonth, newChildDobYear),
        use_mode: newChildMode,
      }),
    })
    const data = await res.json()
    if (data.child) {
      setAddingChild(false)
      setNewChildName('')
      setNewChildDobMonth(null)
      setNewChildDobYear(null)
      setNewChildMode('own')
      setActiveChild(data.child.id)
      await load()
    }
  }

  // Change how the active child uses it, from the share tab.
  async function setUseMode(mode: 'own' | 'coview') {
    if (!activeChild) return
    await fetch('/api/quests', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'usemode', child_id: activeChild, use_mode: mode }),
    })
    await load()
  }

  // Jump to a section, switching tab first when the target lives inside one.
  // Two animation frames so the tab content is actually in the DOM before we
  // scroll, otherwise the scroll fires against an element that is not there yet
  // (the old fixed 60ms race was why these quick buttons felt dead).
  function goToSection(anchorId: string, tabKey?: QuestTab) {
    if (tabKey && tabKey !== tab) setTab(tabKey)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }))
  }

  async function savePhone() {
    if (!activeChild) return
    await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'phone', child_id: activeChild, phone: phoneDraft }),
    })
    setPhoneSaved(true)
    setTimeout(() => setPhoneSaved(false), 2000)
    await load()
  }

  async function saveDailyLimit(minutes: number | null) {
    if (!activeChild) return
    await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'dailylimit', child_id: activeChild, minutes }),
    })
    setLimitSaved(true)
    setTimeout(() => setLimitSaved(false), 2000)
    await load()
  }

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/quests')
      const data = await res.json()
      setChildren(data.children ?? [])
      setQuests(data.quests ?? [])
      setPrevious(data.previous ?? [])
      setGoals(data.goals ?? [])
      setTicks(data.ticks ?? [])
      setLinks(data.links ?? [])
      setAsksList(data.requests ?? [])
      setBanks(data.banks ?? [])
      setSpends(data.spends ?? [])
      setSessions(data.sessions ?? [])
      setUsage(data.usage ?? {})
      // The child named in the address wins (Justin, 6 December 2026: "Olga's
      // tab on parents shows some Teo's stuff"). Coming back from a child's
      // own page used to land on the first child whoever you had been on.
      if (!activeChild && data.children?.length) {
        const asked = currentChildId()
        setActiveChild((data.children as { id: string }[]).some(c => c.id === asked) ? asked : data.children[0].id)
      }
    } catch { /* retry on next action */ } finally { setLoading(false) }
  }, [activeChild])

  useEffect(() => { load() }, [load])

  // ?share=1 (27 November 2026): the day one email's button. Opens the QR on
  // the first child whose app has a link, once the links have loaded, then
  // drops the query so a refresh does not open it again.
  const [shareAsked, setShareAsked] = useState(false)
  useEffect(() => {
    if (shareAsked || loading) return
    if (typeof window === 'undefined' || new URLSearchParams(window.location.search).get('share') !== '1') return
    setShareAsked(true)
    const first = links.find(l => children.some(c => c.id === l.child_id))
    if (first) { setActiveChild(first.child_id); setShowQr(true) }
    window.history.replaceState(window.history.state, '', window.location.pathname)
  }, [shareAsked, loading, links, children])

  // When the approve queue on the board says yes to a child's tick, it fires
  // gc:notifs-changed. Reload here so the Waiting your yes count on the summary
  // drops in step with the approval, instead of lingering until a refresh.
  useEffect(() => {
    const onChange = () => { load() }
    window.addEventListener('gc:notifs-changed', onChange)
    return () => window.removeEventListener('gc:notifs-changed', onChange)
  }, [load])

  // The day goal box always shows what is currently set for this child.
  useEffect(() => {
    const g = goals.find(g => g.child_id === activeChild)
    setDailyStars(g?.daily_stars ? String(g.daily_stars) : '')
  }, [activeChild, goals])

  const childQuests = useMemo(
    () => quests.filter(q => q.child_id === activeChild || q.child_id === null),
    [quests, activeChild]
  )
  const goal = goals.find(g => g.child_id === activeChild) ?? null
  const link = links.find(l => l.child_id === activeChild) ?? null
  const child = children.find(c => c.id === activeChild) ?? null

  // Everything approved this week: the tasks the parent agreed the stars
  // for, most recent first. quest_ticks only carries the quest id, so the
  // title and emoji are looked up from the live quest, with a plain
  // fallback for a quest that has since been removed.
  const questById = useMemo(() => new Map(quests.map(q => [q.id, q])), [quests])
  const completed = useMemo(() => ticks
    .filter(t => t.status === 'approved' && (t.child_id === activeChild || t.child_id === null))
    .sort((a, b) => (b.approved_at ?? b.tick_date).localeCompare(a.approved_at ?? a.tick_date)),
    [ticks, activeChild])
  const starsThisWeek = completed.reduce((sum, t) => sum + (questById.get(t.quest_id)?.stars ?? 1), 0)

  // All quests done today: every one of the child's active quests has an
  // approved tick dated today. This is what lights the whole card up.
  const todayStr = new Date().toISOString().slice(0, 10)
  const approvedTodayIds = new Set(
    ticks.filter(t => t.status === 'approved' && t.tick_date === todayStr).map(t => t.quest_id)
  )
  const allDoneToday = childQuests.length > 0 && childQuests.every(q => approvedTodayIds.has(q.id))

  const stageKey: StageKey = AGE_BAND_TO_STAGE[child?.age_band ?? '8-10'] ?? 'builder'
  // A four to seven year old has no personal phone, and we never advise one
  // at this age. Their quests are done on paper with a grown up, so the whole
  // hand over reframes to the printed sheet rather than a phone link.
  const youngChild = stageKey === 'foundation'

  // A four to seven year old never gets a phone handover, so the hand it
  // over switch defaults to paper for them and phone for everyone else.
  useEffect(() => {
    setHandMode(youngChild ? 'paper' : 'phone')
  }, [activeChild, youngChild])

  async function addQuest(t: { title: string; emoji: string; stars: number; schedule: string; band?: string | null; schedule_days?: number[] | null; is_family_job?: boolean }) {
    const res = await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...t, child_id: activeChild }),
    })
    // No client side ping any more. The create route pushes the child itself
    // now, and it does it better: it names the stars and what they are worth in
    // minutes, where this said only "New quest: 🛏️ Make your bed".
    //
    // Leaving both in place meant one job produced TWO notifications on the
    // child's phone, seconds apart, saying different things. That is my own
    // breakage from this morning, when the push moved server side and nothing
    // removed the client half.
    if (!res.ok) { setSent('That did not send. Have another go'); return }
    // Say so, where they are. Adding a job from this page used to be completely
    // silent: no toast, no pill, nothing moved except a row appearing in a list
    // that is often below the fold. So a parent could not tell an add from a
    // missed tap, which is exactly how you end up with four copies of a job.
    const who = children.find(k => k.id === activeChild)?.name
    setSent(who ? `${t.title} sent to ${who}` : `${t.title} added`)
    await load()
  }

  // Add a routine, but not necessarily all of it.
  //
  // A routine is a bundle, and adding it used to be all or nothing: five jobs
  // landed on the child's board sight unseen and a parent who wanted four had
  // to add the lot and then delete one. So the jobs are listed before they are
  // added, each with a tick, all ticked to start with. Untick the school bag if
  // your school bag is not a battle, and the routine lands as the four you
  // actually meant.
  const [openRoutine, setOpenRoutine] = useState<string | null>(null)
  // Which jobs are ticked, per pack. Absent means every job is ticked, so a
  // parent who never opens the list gets exactly the old one tap behaviour.
  const [routinePicks, setRoutinePicks] = useState<Record<string, string[]>>({})
  const pickedTitles = (pack: RoutinePack): string[] => routinePicks[pack.key] ?? pack.tasks.map(t => t.title)
  const togglePick = (pack: RoutinePack, title: string) => {
    setRoutinePicks(prev => {
      const current = prev[pack.key] ?? pack.tasks.map(t => t.title)
      const next = current.includes(title) ? current.filter(t => t !== title) : [...current, title]
      return { ...prev, [pack.key]: next }
    })
  }

  const [addingRoutine, setAddingRoutine] = useState<string | null>(null)
  async function addRoutine(pack: RoutinePack) {
    if (!activeChild || addingRoutine) return
    const picked = pickedTitles(pack)
    if (picked.length === 0) return
    setAddingRoutine(pack.key)
    // Ticked, and not already on the board. Tapping twice never doubles up.
    const fresh = pack.tasks.filter(t => picked.includes(t.title) && !childQuests.some(q => q.title === t.title))
    for (const t of fresh) {
      await fetch('/api/quests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // quiet: the summary ping below speaks for the whole routine. Without
        // it a five job routine pushed the child six times in a few seconds.
        body: JSON.stringify({ ...t, child_id: activeChild, quiet: true }),
      }).catch(() => {})
    }
    if (fresh.length > 0) {
      fetch('/api/quests/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: activeChild, message: `New routine: ${pack.emoji} ${pack.name}` }),
      }).catch(() => {})
    }
    await load()
    setAddingRoutine(null)
  }

  // Turn a whole routine off in one tap, for a holiday or a change of shape:
  // every quest that came from this pack drops off the child's board. It is not
  // gone for good, adding the routine again brings the same jobs straight back.
  const [removingRoutine, setRemovingRoutine] = useState<string | null>(null)
  async function removeRoutine(pack: RoutinePack) {
    if (!activeChild || removingRoutine) return
    setRemovingRoutine(pack.key)
    const ids = childQuests.filter(q => pack.tasks.some(t => t.title === q.title)).map(q => q.id)
    for (const id of ids) {
      await fetch('/api/quests', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quest_id: id, child_id: currentChildId() }),
      }).catch(() => {})
    }
    await load()
    setRemovingRoutine(null)
  }

  // The spotted it prompt: the bedroom is not tidy, homework is not done.
  // One tap makes it a one off quest flagged before screens, at the top of
  // the child's list, on the printed contract, with a best effort ping to
  // their device.
  async function addBeforeScreens(title: string) {
    const t = title.trim()
    if (!activeChild || !t) return
    await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: t, emoji: '📵', stars: 1, schedule: 'once', child_id: activeChild, blocks_screens: true }),
    })
    setFirstTask('')
    setFirstMsg('On their list, marked before screens ✓')
    setTimeout(() => setFirstMsg(null), 3500)
    // No ping here either. The create route pushes and now names the before
    // screens part itself, so this second notification only said the same thing
    // again in worse words.
    await load()
  }

  async function removeQuest(id: string) {
    await fetch('/api/quests', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quest_id: id, child_id: currentChildId() }),
    })
    setQuests(prev => prev.filter(q => q.id !== id))
  }


  // Answer a child's quest pitch: added makes it real with the stars and
  // rhythm chosen here, declined closes it kindly on their page.
  async function decideAsk(ask: Ask, decision: 'added' | 'declined') {
    setAsksList(prev => prev.map(a => a.id === ask.id ? { ...a, status: decision } : a))
    try {
      await fetch('/api/quests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'request_decide', request_id: ask.id, decision,
          stars: askStars[ask.id] ?? 2,
          schedule: askSchedule[ask.id] ?? 'once',
        }),
      })
      if (decision === 'added') await load()
    } catch { load() }
  }

  // Screen time was used: mark the minutes, the stars come off the bank, and
  // the same minutes land in the week's breakdown against the screen they went
  // on. The device rides along because a spend on its own is invisible to every
  // per device and per activity report the parent reads.
  async function spendTime(minutes: number) {
    if (!activeChild || !spendPick) return
    try {
      const res = await fetch('/api/quests/spend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          child_id: activeChild, minutes,
          device: spendPick.kind,
          familyDeviceId: spendPick.familyDeviceId,
          activity: spendActivity,
        }),
      })
      const data = await res.json()
      if (data.ok) {
        setBanks(prev => prev.map(b => b.child_id === activeChild
          ? { ...b, spent: b.spent + data.spent_stars, balance: data.balance, minutes: data.balance_minutes }
          : b))
        setSpends(prev => [{
          id: `local-${Date.now()}`, child_id: activeChild,
          stars: data.spent_stars, minutes: data.spent_minutes,
          created_at: new Date().toISOString(),
        }, ...prev])
        // Say the screen back. The parent picked it, so the confirmation
        // proving it was recorded against that screen is worth the words.
        const on = data.device_label ? ` on ${data.device_label}` : ''
        setSpendMsg(data.logged === false
          ? `${data.spent_minutes} minutes marked as used ✓ (not added to the week's screens)`
          : `${data.spent_minutes} minutes marked as used${on} ✓`)
      } else {
        setSpendMsg(data.error ?? 'Could not mark that just now')
      }
      setTimeout(() => setSpendMsg(null), 3500)
    } catch { load() }
  }

  async function saveGoal() {
    const title = goalTitle.trim() || goal?.title
    if (!title || !activeChild) return
    await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'goal', child_id: activeChild, title,
        stars_needed: Number(goalStars) || goal?.stars_needed || 20,
        daily_stars: dailyStars ? Number(dailyStars) : goal?.daily_stars ?? null,
      }),
    })
    setGoalTitle('')
    await load()
  }

  // The parent marks the saving goal done: the child saved enough and the
  // real reward is handed over, so the stars are spent and the goal closes.
  async function redeemGoal() {
    if (!activeChild) return
    await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'goal_redeem', child_id: activeChild }),
    }).catch(() => {})
    await load()
  }

  // Load the set of finished goals the parent has already cleared, once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem('gc_goal_done_dismissed')
      if (raw) setDismissedGoalDone(new Set(JSON.parse(raw) as string[]))
    } catch { /* private mode, no memory needed */ }
  }, [])

  // Drop a finished goal off the panel and remember that choice.
  function dismissGoalDone(key: string) {
    setDismissedGoalDone(prev => {
      const next = new Set(prev)
      next.add(key)
      try { localStorage.setItem('gc_goal_done_dismissed', JSON.stringify([...next])) } catch { /* ignore */ }
      return next
    })
  }

  async function sendPing(message: string) {
    if (!activeChild) return
    setPingResult('Sending...')
    try {
      const res = await fetch('/api/quests/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: activeChild, message }),
      })
      const data = await res.json()
      // quiet_hours is its own answer and is checked first. It comes back as
      // sent 0, exactly like a phone with no subscription, and sending a
      // parent off to set up a phone that is already set up because the clock
      // says 21:00 is the wrong instruction confidently given.
      setPingResult(data?.reason === 'quiet_hours'
        ? 'Held until the morning. Nothing buzzes their phone between 7pm and 7am, and it is waiting on their page for them.'
        : data?.sent > 0
        ? 'Ping sent ✓ It just landed on their phone.'
        : 'Their phone is not set up for pings yet. Open their quest link on their phone and tap Remind me about my quests. On iPhone, add it to the home screen first.')
    } catch {
      setPingResult('Could not send just now, try again in a moment.')
    }
  }

  async function getLink() {
    if (!activeChild) return
    const res = await fetch('/api/quests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'link', child_id: activeChild }),
    })
    const data = await res.json()
    if (data.token) {
      setLinks(prev => [...prev.filter(l => l.child_id !== activeChild), { child_id: activeChild, token: data.token }])
    }
  }

  async function shareLink() {
    if (!link) return
    // The live domain, not wherever the parent is standing. This link goes on
    // a child's home screen and stays for years. See ChildLinkShare.
    const url = `${SITE_URL}/k/${link.token}`
    const text = `Your quests are ready! Tick them off and earn your stars: ${url}`
    try {
      if (navigator.share) await navigator.share({ title: 'Your quests', text, url })
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    } catch { /* cancelled */ }
  }

  if (loading) return <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)' }}>One moment...</p>

  const templatesUnused = QUEST_TEMPLATES.filter(t => !childQuests.some(q => q.title === t.title))

  return (
    <div>
      {/* The instant hand over: scan the QR straight onto the child's phone. */}
      {showQr && link && child && (
        <QrHandoverModal token={link.token} childName={child.name} onClose={() => setShowQr(false)} />
      )}
      <p className="eyebrow" style={{ color: 'var(--terracotta-dark)', marginBottom: '10px' }}>Family Quests</p>
      <h1 style={{ fontSize: 'clamp(1.6rem, 5vw, 2rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '10px' }}>
        The deal: quests earn stars
      </h1>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '20px' }}>
        Real chores and jobs, agreed with you, that earn stars.
      </p>

      {/* Child picker plus add another, right here, never back to onboarding */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
        {children.map(c => (
          <button
            key={c.id}
            onClick={() => {
              setActiveChild(c.id)
              // Keep the address in step, so a refresh, a back and every
              // link that reads ?child= stay on the child just chosen.
              try { const u = new URL(window.location.href); u.searchParams.set('child', c.id); window.history.replaceState(null, '', u) } catch { /* the tab still switched */ }
            }}
            style={{
              padding: '9px 18px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
              border: 'var(--edge)',
              background: activeChild === c.id ? 'var(--terracotta)' : '#fff',
              color: activeChild === c.id ? 'var(--ink)' : 'var(--ink-soft)',
              fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700,
            }}
          >
            {c.name}
          </button>
        ))}
        <button
          onClick={() => setAddingChild(v => !v)}
          style={{
            padding: '9px 18px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
            border: '1.5px dashed var(--terracotta-dark)', background: 'var(--terracotta-lt)',
            color: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700,
          }}
        >
          {children.length === 0 ? 'Add your child' : 'Add another child'} +
        </button>
      </div>

      {(addingChild || children.length === 0) && (
        <div style={card}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '10px' }}>
            {children.length === 0 ? 'First, who is this for?' : 'Add a child'}
          </div>
          <input
            value={newChildName}
            onChange={e => setNewChildName(e.target.value)}
            placeholder="Their first name"
            style={{
              width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-tile)', marginBottom: '12px',
              border: 'var(--edge)', background: 'var(--cream)',
              fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', outline: 'none',
            }}
            maxLength={60}
          />
          <div style={{ marginBottom: '14px' }}>
            <BirthdayFields
              month={newChildDobMonth}
              year={newChildDobYear}
              name={newChildName}
              tooYoungAfter="You can add them here any time once they turn 4."
              onChange={(m, y) => {
                setNewChildDobMonth(m); setNewChildDobYear(y)
                // The default stance still follows the age: under 11 is parent
                // led, no device in their hands. It just reads the band off the
                // birthday now instead of off a tapped pill.
                const band = bandFrom(m, y)
                if (band) setNewChildMode(['4-7', '8-10'].includes(band) ? 'coview' : 'own')
              }}
              fieldStyle={{
                width: '100%', boxSizing: 'border-box', padding: '12px 15px', borderRadius: 'var(--radius-tile)',
                border: 'var(--edge)', background: 'var(--cream)',
                fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', outline: 'none',
              }}
            />
          </div>

          {/* How they use it: their own app, or together on your device. */}
          {newChildAge && (
            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                How will {newChildName.trim() || 'they'} use it?
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {([
                  ['coview', '👀 Together on your device', 'You open it on your phone and do it together, no device in their hands. What the evidence points to for under 11, and what we recommend.'],
                  ['own', '📱 Their own app', 'If they already have their own device you can set it up here. Your family, your call, we just point the way.'],
                ] as const).map(([m, label, hint]) => (
                  <button key={m} onClick={() => setNewChildMode(m)} aria-pressed={newChildMode === m} style={{
                    textAlign: 'left', padding: '10px 13px', borderRadius: 'var(--radius-tile)', cursor: 'pointer',
                    background: newChildMode === m ? 'var(--terracotta-lt)' : '#fff',
                    border: newChildMode === m ? '1.5px solid var(--terracotta)' : 'var(--edge)',
                  }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{label}</span>
                    <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4, marginTop: '1px' }}>{hint}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={addChild}
            disabled={!newChildName.trim() || !newChildAge}
            style={{
              background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)',
              padding: '12px 22px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800,
              boxShadow: '0 4px 0 var(--terracotta-dark)',
              opacity: (!newChildName.trim() || !newChildAge) ? 0.6 : 1,
            }}
          >
            Add and start their quests
          </button>
        </div>
      )}

      {/* Active quests */}
      {child && (
        <>
          {/* The star system at a glance: rate, stars and minutes, what is
              waiting, what is to do, the goal, the timer, one glance. */}
          {tab === 'home' && (() => {
            const today = new Date().toISOString().slice(0, 10)
            const tickedToday = new Set(ticks.filter(t => t.tick_date === today).map(t => t.quest_id))
            const dueToday = childQuests.filter(q => questDueToday(q.schedule, q.schedule_days))
            const g = goals.find(gg => gg.child_id === activeChild)
            const gBank = banks.find(b => b.child_id === activeChild)
            const gBalance = gBank?.balance ?? 0
            const goalDoneKey = g?.achieved_at ? `${g.child_id}:${g.achieved_at}` : null
            return (
              <StarSummary
                childName={child.name}
                balanceStars={gBalance}
                starMinutes={(gBank as { starMinutes?: number } | undefined)?.starMinutes}
                weekStars={starsThisWeek}
                pending={ticks.filter(t => t.child_id === activeChild && t.status === 'pending').length}
                todo={dueToday.filter(q => !tickedToday.has(q.id)).length}
                goal={g ? { title: g.title, stars_needed: g.stars_needed } : null}
                goalReached={!!g && !g.achieved_at && gBalance >= g.stars_needed}
                goalAchieved={!!g?.achieved_at && !(goalDoneKey != null && dismissedGoalDone.has(goalDoneKey))}
                onGoalDone={redeemGoal}
                onSetGoal={() => {
                  // Setting a new goal is the natural end of the celebration:
                  // drop the earned card off and land on the goal setter, which
                  // lives on the Rewards tab, not Manage.
                  if (goalDoneKey) dismissGoalDone(goalDoneKey)
                  goToSection('star-goal', 'rewards')
                }}
                onDismissGoalDone={goalDoneKey ? () => dismissGoalDone(goalDoneKey) : undefined}
                timerRunning={sessions.some(s => s.child_id === activeChild)}
                sessionEndsAt={sessions.find(s => s.child_id === activeChild)?.ends_at ?? null}
                onApprove={() => {
                  if (ticks.some(t => t.child_id === activeChild && t.status === 'pending')) { window.location.href = '/dashboard/quests#quest-board'; return }
                  // Set tasks means set tasks. It lands on the child's own list
                  // with the add a job composer already open, rather than at the
                  // top of a tab strip with the real job somewhere below.
                  window.location.href = `/dashboard/quests/manage?child=${activeChild ?? ''}`
                }}
                onTodo={() => { window.location.href = `/dashboard/quests/manage?child=${activeChild ?? ''}` }}
                onScreenTime={() => { window.location.href = `/dashboard/stats?child=${activeChild ?? ''}` }}
                onShare={() => setTab('share')}
              />
            )
          })()}

          {/* The screens gate, made visible to the parent: the child's pending
              ask first with Yes, start it and Not yet, then the blocking jobs
              grouped by title with a red count chip and a Remind button each.
              Refreshes on the same poll as the screen time card. */}
          {(() => {
            const gate = childQuests.filter(q => q.blocks_screens && questDueToday(q.schedule, q.schedule_days))
            const blocking = gate.filter(q => !approvedTodayIds.has(q.id))
            const grouped = new Map<string, { questId: string; title: string; count: number }>()
            for (const q of blocking) {
              const g = grouped.get(q.title)
              if (g) g.count += 1
              else grouped.set(q.title, { questId: q.id, title: q.title, count: 1 })
            }
            return (
              <ScreenGateBanner
                childId={activeChild ?? ''}
                childName={child.name}
                gateCount={gate.length}
                blocking={[...grouped.values()]}
                onAnswered={load}
                coView={child.use_mode !== 'own'}
              />
            )
          })()}

          {/* The balance and stats now live on their own page, opened from this
              button and from the Screen time quick tile, so the Quests page
              stays clean instead of carrying the whole scales card. */}
          {/* The #screen-time anchor that used to sit here is gone. It was left
              behind when the timer moved to its own page, so every link and
              push aimed at it landed on this board next to a link to Balance
              and stats, with no countdown on the screen at all. It also made a
              duplicate id with the real timer card. They all point at
              /dashboard/quests/timer now. */}


          {/* ── THE SETTINGS LIST (18 November 2026) ──────────────────────────
              Justin: make this page "super easy to follow and easy to read,
              following the best app experiences". It measured 14.8 phone
              screens and 110 things to tap, and most of it was a second copy
              of pages that already exist: the job list and both idea lists
              (Add a job owns those), the routines (their own page), the
              balance (Stats). Apple's Settings, Greenlight's child settings
              and GoHenry's: a few grouped rows, one line each, every row one
              place. A row either goes to the page that owns the thing or opens
              its section here with a back row. Nothing was removed from the
              product, only the copies of it. */}
          {tab === 'home' ? (
            <SettingsList
              groups={[
                { title: 'Jobs', rows: [
                  // One row, one page (1 December 2026): Jobs and After school
                  // list both opened Jobs and star chart since PR 1795.
                  { icon: 'jobs', label: 'Jobs and star chart', sub: `${childQuests.length} job${childQuests.length === 1 ? '' : 's'} · add, tick, agree and print`, href: `/dashboard/quests/after-school?child=${activeChild ?? ''}` },
                  { icon: 'calendar', label: 'Routines', sub: 'School mornings, bedtime, the weekend', href: '/dashboard/quests/routines' },
                  { icon: 'ask', label: 'Do this first and messages', sub: `Put a job at the top, or buzz ${child.name}'s phone`, onClick: () => setTab('messages') },
                ] },
                { title: 'Stars and rewards', rows: [
                  { icon: 'wins', label: 'Rewards and stars', sub: goals.find(g => g.child_id === activeChild && !g.achieved_at)?.title ? `Saving for ${goals.find(g => g.child_id === activeChild && !g.achieved_at)!.title}` : 'Set something to save for', onClick: () => setTab('rewards') },
                  { icon: 'balance', label: 'Balance and stats', sub: 'Screen time this week, and the off screen wins', href: `/dashboard/stats?child=${activeChild ?? ''}` },
                  { icon: 'games', label: 'Learning games', sub: 'Play together and earn stars', onClick: () => setTab('games') },
                ] },
                { title: `${child.name}'s side`, rows: [
                  { icon: 'tell', label: 'Their app', sub: link ? 'Their link and QR code' : 'Not on their phone yet', badge: link ? undefined : 'Send it', onClick: () => setTab('share') },
                  { icon: 'print', label: 'Print', sub: 'Quest sheet, device contract, game pack', onClick: () => { setHandMode('paper'); setTab('share') } },
                ] },
              ]}
            />
          ) : (
            <button
              onClick={() => { setTab('home'); window.scrollTo({ top: 0 }) }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, marginBottom: 8, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, letterSpacing: '0.04em', color: 'var(--ink-muted)' }}
            >
              ‹ All settings
            </button>
          )}
          {tab !== 'home' && (
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', letterSpacing: '-0.02em', color: 'var(--ink)', margin: '0 0 14px' }}>
              {({ messages: 'Do this first and messages', rewards: 'Rewards and stars', games: 'Learning games', share: handMode === 'paper' ? 'Print' : 'Their app', manage: 'Jobs', home: '' } as Record<QuestTab, string>)[tab]}
            </h2>
          )}

          {tab === 'share' && (<>
          {/* Hand it over: the one decision, made simple. To their phone,
              or onto paper. Everything else lives in the tabs below. */}
          <div style={card}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '10px' }}>
              Hand it to {child.name}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 10em), 1fr))', gap: '10px', marginBottom: '14px' }}>
              {([['phone', 'tell', 'To their phone', 'A private page, sent by you'], ['paper', 'print', 'The offline pack', 'Print it, tick it off here']] as const).map(([mode, icon, title, sub]) => (
                <button
                  key={mode}
                  onClick={() => setHandMode(mode)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left',
                    background: handMode === mode ? 'var(--terracotta-lt)' : '#fff',
                    border: `2px solid ${handMode === mode ? 'var(--terracotta)' : 'var(--ink)'}`,
                    borderRadius: 'var(--radius-btn)', padding: '14px 16px', cursor: 'pointer',
                  }}
                >
                  <Plate name={icon} size={44} icon={32} />
                  <span>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>{title}</span>
                    <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: '2px' }}>{sub}</span>
                  </span>
                </button>
              ))}
            </div>

            {handMode === 'phone' ? (
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {link ? (
                      <>
                        <button onClick={shareLink} style={{
                          background: 'var(--terracotta)', border: 'none', borderRadius: 'var(--radius-tile)', padding: '11px 18px', cursor: 'pointer',
                          fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)',
                          boxShadow: '0 3px 0 var(--terracotta-dark)',
                        }}>
                          {copied ? 'Link copied ✓' : `📤 Send ${child.name} the link`}
                        </button>
                        <button onClick={() => sendPing('Quest check! Come and see your stars ⭐')} style={{
                          background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '11px 18px', cursor: 'pointer',
                          fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)',
                        }}>
                          🔔 Ping their phone
                        </button>
                      </>
                    ) : (
                      <button onClick={getLink} style={{
                        background: 'var(--terracotta)', border: 'none', borderRadius: 'var(--radius-tile)', padding: '11px 18px', cursor: 'pointer',
                        fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)',
                        boxShadow: '0 3px 0 var(--terracotta-dark)',
                      }}>
                        🔑 Create {child.name}&apos;s private link
                      </button>
                    )}
                  </div>
                  {pingResult && <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 10px' }}>{pingResult}</p>}
                  {/* REASSURANCE IS ONBOARDING COPY, and onboarding copy stops
                      being news after one read.
                      Justin, 11 August 2026: "use this principle for each page,
                      do not have the whole thing all down each page, just a one
                      line explaining what it is and the ability to expand or
                      reduce."
                      Three ticks about privacy are exactly right the first time
                      a parent considers sending a link to their child, and
                      exactly wallpaper on the fortieth visit to this board. The
                      collapsed row still carries the answer, which is that it is
                      safe, so a parent who wants the detail is one tap away and
                      a parent who has already read it gets their board back. */}
                  <FoldSection label="One private page, and it is safe" value="Private">
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {[
                        'Nothing to install, no login, no messages',
                        'Only your family holds the link',
                        'Stars land only when you approve them here',
                      ].map(line => (
                        <li key={line} style={{ display: 'flex', gap: '8px', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.4 }}>
                          <span aria-hidden style={{ color: 'var(--retro-green)', fontWeight: 900, flexShrink: 0 }}>✓</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </FoldSection>
                </div>
                {/* What they see: the real child page */}
                <div style={{ flex: '0 0 118px', textAlign: 'center' }}>
                  <div style={{ borderRadius: 'var(--radius-btn)', overflow: 'hidden', border: '4px solid var(--ink)', boxShadow: 'var(--lift)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/marketing/kid-page.png" alt="The child's quest page" style={{ width: '100%', display: 'block' }} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginTop: '6px' }}>
                    What they see
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', marginBottom: '3px' }}>
                  The offline pack
                </div>

                {/* ── THE WORDS FELL OUT OF THESE TILES (10 September 2026) ──
                    Justin, with the pack on his phone: "some design issues here
                    where text comes outside box."

                    Measured rather than guessed. A tile is 15px padding and a
                    2px border each side, a 38px plate and a 10px gap: 82px of
                    chrome. At the old 150px floor that leaves 68px for the
                    label, and two columns formed from a 420px viewport up.
                    "Printables" is ONE WORD needing 83px, so it could not wrap
                    and hung 4px past the border, and the other three crushed to
                    three lines to fit.

                    The floor is now the chrome plus the longest single word,
                    with room to spare, so two columns only form when a tile can
                    actually hold its own name. Below that it stays one column,
                    which is what a 390px phone already got and what looked
                    right. */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(172px, 1fr))', gap: '8px', marginBottom: '10px' }}>
                  {([
                    ['print', 'Star chart', `/dashboard/quests/after-school/print?child=${activeChild ?? ''}`],
                    ['deal', 'Device contract', '/dashboard/quests/contract'],
                    ['games', 'Game pack', '/dashboard/quests/crafts'],
                    ['make', 'Printables', '/dashboard/printables'],
                  ] as const).map(([icon, label, href]) => (
                    <a key={href} href={href} style={{
                      display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none',
                      background: 'var(--terracotta-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '13px 15px',
                    }}>
                      <Plate name={icon} size={38} icon={28} radius={10} />
                      {/* minWidth 0 lets the label shrink inside the flex row at
                          all, and anywhere lets a single long word break rather
                          than push through the border. Belt and braces beside
                          the floor above: a label added later cannot spill. */}
                      <span style={{ minWidth: 0, overflowWrap: 'anywhere', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)' }}>{label}</span>
                    </a>
                  ))}
                </div>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0 }}>
                  No phone needed. Print it for the fridge, tick quests off here yourself, and the stars still land in {child.name}&apos;s bank.
                </p>
              </div>
            )}
          </div>
          </>)}

          {/* DiGi's read on today's job load: the science backed check that jobs
              stay a helpful dose, not a swamp, with a spread across the week
              nudge when the day runs heavy. */}
          {(() => {
            const dueToday = childQuests.filter(q => questDueToday(q.schedule, q.schedule_days))
            // Only when it has something to say. A card reading "balanced"
            // every visit is a card a parent learns to scroll past
            // (18 November 2026, the settings page simplified).
            if (tab !== 'home' || !assessJobLoad(child.age_band, dueToday.map(q => ({ title: q.title, stars: q.stars }))).suggestSpread) return null
            return (
              <JobBalance
                childName={child.name}
                ageBand={child.age_band}
                jobsDueToday={dueToday.map(q => ({ title: q.title, stars: q.stars }))}
                onReview={() => { window.location.href = `/dashboard/quests/manage?child=${activeChild ?? ''}&tab=theirs` }}
              />
            )
          })()}


          {tab === 'messages' && (
          <>
              {/* The daily buzz, on the tab a parent actually returns to,
                  rather than buried in the hand it over tab. */}
              {child && link && <ChildPing childName={child.name} onSend={sendPing} result={pingResult} />}
          {/* Device time in progress: a live countdown next to the child who
              is on their screen right now, tracking the same clock they see. */}
          {sessions.filter(s => s.child_id === activeChild).map(s => (
            <ParentTimePill key={s.id} session={s} childName={child.name} />
          ))}

          {/* Get it on their phone: the most important quest setup step after
              adding quests, surfaced prominently on the main tab until the
              child's link exists, then it steps back. */}
          {!link && (
            <button
              onClick={() => setTab('share')}
              style={{
                width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none',
                background: 'var(--terracotta)', borderRadius: 'var(--radius-card)', padding: '16px 18px', marginBottom: '16px',
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: '0 5px 0 var(--terracotta-dark)',
              }}
            >
              <Plate name={youngChild ? 'print' : 'tell'} size={44} icon={32} />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                  {youngChild ? `Print ${child.name}'s quest sheet` : `Put ${child.name}'s quests on their phone`}
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-base)', color: 'var(--ink)', opacity: 0.75, lineHeight: 1.45, marginTop: '2px' }}>
                  {youngChild
                    ? 'At this age quests work best on paper, done with you. No phone needed. Print the sheet for the fridge.'
                    : 'Send their own private quest page by message.'}
                </span>
              </span>
              <span style={{ color: 'var(--ink)', opacity: 0.7, fontSize: 'var(--text-lg)', flexShrink: 0 }}>→</span>
            </button>
          )}
          {/* Do this first: the spotted it prompt and the printed contract */}
          <div style={card}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '6px' }}>
              📵 Do this first
            </div>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 12px' }}>
              Something to do before screens go on? Send it now. It jumps to the top of {child.name}&apos;s list and pings their phone.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {['🛏️ Tidy your bedroom', '📚 Homework finished', '🎒 Bag packed for tomorrow'].map(chip => (
                <button
                  key={chip}
                  onClick={() => addBeforeScreens(chip.slice(chip.indexOf(' ') + 1))}
                  style={{
                    background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-pill)',
                    padding: '8px 14px', cursor: 'pointer', maxWidth: '100%', textAlign: 'left',
                    fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)',
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                value={firstTask}
                onChange={e => setFirstTask(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addBeforeScreens(firstTask) }}
                placeholder="Or type it: feed the dog, violin practice..."
                style={{
                  flex: 1, minWidth: '200px', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                  padding: '10px 14px', fontSize: 'var(--text-base)', fontFamily: 'inherit', color: 'var(--ink)',
                }}
              />
              <button
                onClick={() => addBeforeScreens(firstTask)}
                disabled={!firstTask.trim()}
                style={{
                  background: 'var(--terracotta)', border: 'none', borderRadius: 'var(--radius-tile)',
                  padding: '10px 18px', cursor: firstTask.trim() ? 'pointer' : 'default',
                  opacity: firstTask.trim() ? 1 : 0.5,
                  fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)',
                  boxShadow: '0 3px 0 var(--terracotta-dark)',
                }}
              >
                Send it
              </button>
            </div>
            {firstMsg && (
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--terracotta-dark)', fontWeight: 700, margin: '10px 0 0' }}>{firstMsg}</p>
            )}
            <a
              href="/dashboard/quests/contract"
              style={{
                display: 'inline-flex', alignItems: 'center', minHeight: 44, marginTop: '2px',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
                color: 'var(--terracotta-dark)', textDecoration: 'none',
              }}
            >
              Print the device time contract →
            </a>
          </div>

          {/* The job list, the composer, the routines and both idea lists that
              used to follow here were copies of /dashboard/quests/manage and
              /dashboard/quests/routines. They are rows in the settings list
              now (18 November 2026). */}
          </>
          )}

          {tab === 'games' && (
            <GamesTab stageKey={stageKey} childName={child.name} childId={activeChild} onShare={sendPing} />
          )}

          {tab === 'rewards' && (
          <>
          {/* The screen time bank: earned, used, what is left. Marking time
              as used is one tap, so the deal stays honest both ways. */}
          {(() => {
            const bank = banks.find(b => b.child_id === activeChild)
            const balance = bank?.balance ?? 0
            const childSpends = spends.filter(s => s.child_id === activeChild).slice(0, 6)
            return (
              <div style={card}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '10px' }}>
                  {child.name}&apos;s screen time bank
                </div>
                <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  {[
                    { label: 'In the bank', value: `⭐ ${balance}`, sub: `${balance * STAR_MINUTES} min` },
                    { label: 'Earned ever', value: `⭐ ${bank?.earned ?? 0}`, sub: `${(bank?.earned ?? 0) * STAR_MINUTES} min` },
                    { label: 'Used', value: `⭐ ${bank?.spent ?? 0}`, sub: `${(bank?.spent ?? 0) * STAR_MINUTES} min` },
                  ].map(s => (
                    <div key={s.label}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '2px' }}>{s.label}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', lineHeight: 1.1 }}>{s.value}</div>
                      <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)' }}>{s.sub}</div>
                    </div>
                  ))}
                </div>
                {/* Which screen, then how long. Marking time used to be one tap
                    and record nothing but a number, which is why a family who
                    marks by hand saw an almost empty week on the balance report
                    while the stars drained away. The screen is asked for once
                    and then stays picked, so marking again is still one tap. */}
                {(() => {
                  const needsActivity = spendPick != null && asksActivity(spendPick.kind)
                  const ready = spendPick != null && (!needsActivity || spendActivity != null)
                  const live = balance > 0 && ready
                  return (
                    <>
                      <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '8px' }}>
                        Screen time used. Which screen?
                      </div>
                      <DevicePickerChips
                        devices={homeDevices}
                        fallback={DEVICES}
                        value={spendPick}
                        onChange={pick => {
                          setSpendPick(pick)
                          // A different device asks a different question, so
                          // last time's answer never rides along to this one.
                          if (!asksActivity(pick.kind)) setSpendActivity(null)
                        }}
                        disabled={balance <= 0}
                      />
                      {needsActivity && (
                        <div style={{ marginTop: '10px' }}>
                          {/* A computer is the one device whose bucket cannot be
                              read off the device. Homework counted as watching
                              is the bug this question exists to stop. */}
                          <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '8px' }}>
                            What were they doing?
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {ACTIVITIES.map(a => {
                              const on = spendActivity === a.key
                              return (
                                <button
                                  key={a.key}
                                  type="button"
                                  onClick={() => setSpendActivity(a.key)}
                                  style={{
                                    display: 'flex', alignItems: 'center', gap: '7px',
                                    padding: '10px 14px', borderRadius: 'var(--radius-pill)',
                                    border: `2px solid ${on ? 'var(--terracotta)' : 'var(--ink)'}`,
                                    background: on ? 'var(--terracotta-lt)' : '#fff',
                                    color: on ? 'var(--terracotta)' : 'var(--ink)',
                                    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <span aria-hidden style={{ fontSize: 'var(--text-md)', lineHeight: 1 }}>{a.emoji}</span>
                                  {a.label}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                        <span style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink-soft)' }}>
                          How long?
                        </span>
                        {[15, 30, 60].map(m => (
                          <button
                            key={m}
                            onClick={() => spendTime(m)}
                            disabled={!live}
                            style={{
                              background: live ? 'var(--terracotta)' : 'var(--cream)',
                              color: live ? 'var(--ink)' : 'var(--ink-muted)',
                              border: 'none', borderRadius: 'var(--radius-pill)', padding: '8px 14px',
                              cursor: live ? 'pointer' : 'default',
                              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
                              boxShadow: live ? '0 3px 0 var(--terracotta-dark)' : 'none',
                            }}
                          >
                            {m} min
                          </button>
                        ))}
                      </div>
                      {balance > 0 && !ready && (
                        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', margin: '8px 0 0' }}>
                          {spendPick == null ? 'Pick the screen first.' : 'Pick what they were doing first.'}
                        </p>
                      )}
                    </>
                  )
                })()}
                {spendMsg && (
                  <p style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--terracotta-dark)', margin: '10px 0 0' }}>
                    {spendMsg}
                  </p>
                )}
                {childSpends.length > 0 && (
                  <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: 'var(--edge)' }}>
                    {childSpends.map(s => (
                      <p key={s.id} style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: '0 0 4px', lineHeight: 1.5 }}>
                        {s.minutes > 0 ? `${s.minutes} min used` : (s.note ?? 'Reward')} · ⭐ {s.stars} · {new Date(s.created_at).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )
          })()}

          {/* Star goal */}
          <div id="star-goal" style={card}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '10px' }}>
              What the stars buy
            </div>
            {goal ? (
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', margin: '0 0 12px' }}>
                Current goal: <strong>{goal.title}</strong> at ⭐ {goal.stars_needed}
                {goal.daily_stars ? <> with a day goal of ⭐ {goal.daily_stars}</> : null}. Set a new one below to replace it.
              </p>
            ) : (
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: '0 0 12px' }}>
                Agree it together: the Saturday film, an hour of Minecraft, the swimming trip. The agreement makes it official.
              </p>
            )}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                value={goalTitle}
                onChange={e => setGoalTitle(e.target.value)}
                placeholder="Saturday film night"
                style={{
                  flex: 2, minWidth: '160px', padding: '11px 14px', borderRadius: 'var(--radius-tile)',
                  border: 'var(--edge)', background: 'var(--cream)',
                  fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', outline: 'none',
                }}
                maxLength={120}
              />
              <input
                value={goalStars}
                onChange={e => setGoalStars(e.target.value.replace(/\D/g, ''))}
                inputMode="numeric"
                style={{
                  width: '76px', padding: '11px 14px', borderRadius: 'var(--radius-tile)',
                  border: 'var(--edge)', background: 'var(--cream)',
                  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink)', outline: 'none', textAlign: 'center',
                }}
              />
              <button
                onClick={saveGoal}
                style={{
                  background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)',
                  padding: '11px 18px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800,
                  boxShadow: '0 3px 0 var(--terracotta-dark)',
                }}
              >
                Set goal
              </button>
            </div>
            {/* Day goal: enough stars in one day completes the day */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
              <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Day goal, stars that finish the day:
              </span>
              <input
                value={dailyStars}
                onChange={e => setDailyStars(e.target.value.replace(/\D/g, ''))}
                onBlur={() => { if (goal && dailyStars && Number(dailyStars) !== (goal.daily_stars ?? 0)) saveGoal() }}
                inputMode="numeric"
                placeholder="5"
                style={{
                  width: '64px', padding: '9px 12px', borderRadius: 'var(--radius-tile)',
                  border: 'var(--edge)', background: 'var(--cream)',
                  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink)', outline: 'none', textAlign: 'center',
                }}
              />
              <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)' }}>
                Hit it and their page says the day is complete
              </span>
            </div>
          </div>

          </>
          )}

          {tab === 'share' && (
          <>
          {/* Share to this child: the QR leads, the fastest hand over there
              is. Point their device at it and their app opens, no typing. */}
          {link && <ChildLinkShare token={link.token} childName={child.name} ageBand={child.age_band} useMode={child.use_mode} onSetMode={setUseMode} />}
          {/* The promise a child reads in the app being handed over here, so it
              is offered at the hand over and not only in Settings. */}
          <div style={{ marginBottom: '16px' }}>
            <ShowPromise key={child.id} childId={child.id} childName={child.name} />
          </div>

          {/* Hand it over */}
          <div style={{ ...card, background: 'var(--tint-blue)', border: 'var(--edge)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginBottom: '10px' }}>
              Hand the quests over
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {link ? (
                <button
                  onClick={() => setShowQr(true)}
                  style={{
                    background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)',
                    padding: '12px 20px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800,
                    boxShadow: '0 3px 0 var(--terracotta-dark)',
                  }}
                >
                  Send {child.name} their link
                </button>
              ) : (
                <button
                  onClick={getLink}
                  style={{
                    background: 'var(--terracotta)', color: 'var(--ink)', border: 'none', borderRadius: 'var(--radius-tile)',
                    padding: '12px 20px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800,
                    boxShadow: '0 3px 0 var(--terracotta-dark)',
                  }}
                >
                  Create {child.name}&apos;s quest link
                </button>
              )}
              {link && (
                <a
                  href={`https://wa.me/${(child.phone || '').replace(/[^0-9]/g, '').replace(/^0/, '44')}?text=${encodeURIComponent(`${child.name}, your quests are ready. Tick them off and earn your stars: ${SITE_URL}/k/${link.token}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    background: '#25D366', color: '#fff', borderRadius: 'var(--radius-tile)',
                    padding: '12px 20px', textDecoration: 'none',
                    fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800,
                  }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.42 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm-2.53 4.4c-.15-.34-.3-.35-.44-.35l-.38-.01c-.13 0-.35.05-.53.25-.18.2-.7.68-.7 1.66s.72 1.93.82 2.06c.1.13 1.4 2.13 3.38 2.99.47.2.84.33 1.13.42.47.15.9.13 1.24.08.38-.06 1.17-.48 1.33-.94.16-.46.16-.86.12-.94-.05-.08-.18-.13-.38-.23s-1.17-.58-1.35-.64c-.18-.07-.31-.1-.44.1-.13.2-.5.64-.62.77-.11.13-.23.15-.42.05a5.5 5.5 0 0 1-1.62-1c-.6-.53-1-1.19-1.12-1.39-.12-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.34.06-.13.03-.25-.02-.35s-.44-1.09-.61-1.49z"/>
                  </svg>
                  WhatsApp
                </a>
              )}
              <Link
                href={`/dashboard/quests/after-school/print?child=${activeChild ?? ''}`}
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  background: '#fff', color: 'var(--ink)', borderRadius: 'var(--radius-tile)',
                  padding: '12px 20px', textDecoration: 'none', border: 'var(--edge)',
                  fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800,
                  boxShadow: 'var(--lift)',
                }}
              >
                Print the sheet
              </Link>
              <Link
                href="/dashboard/quests/crafts"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)',
                  padding: '12px 20px', textDecoration: 'none', border: 'var(--edge)',
                  fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 900,
                  boxShadow: 'var(--lift)',
                }}
              >
                🎲 The Game Pack
              </Link>
            </div>

            {/* Their phone number: quests, agreements and sheets go straight
                to their Messages thread, sent from YOUR phone, nothing sent
                by us directly */}
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: 'var(--edge)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                {child.name}&apos;s phone (optional)
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input
                  value={phoneDraft || child.phone || ''}
                  onChange={e => setPhoneDraft(e.target.value)}
                  placeholder="07... their number"
                  inputMode="tel"
                  style={{
                    flex: 1, minWidth: '150px', padding: '10px 14px', borderRadius: 'var(--radius-tile)',
                    border: 'var(--edge)', background: '#fff',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink)', outline: 'none',
                  }}
                  maxLength={20}
                />
                {contactsSupported && (
                  <button
                    onClick={pickContact}
                    style={{
                      background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                      padding: '10px 14px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-soft)',
                    }}
                  >
                    From contacts
                  </button>
                )}
                <button
                  onClick={savePhone}
                  style={{
                    background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                    padding: '10px 16px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-soft)',
                  }}
                >
                  {phoneSaved ? 'Saved ✓' : 'Save'}
                </button>
                {link && (child.phone || phoneDraft) && (
                  <a
                    href={`sms:${(phoneDraft || child.phone || '').replace(/\s/g, '')}?&body=${encodeURIComponent(`Your quests are ready! Tick them off and earn your stars: ${SITE_URL}/k/${link.token}`)}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center',
                      background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)',
                      padding: '10px 16px', textDecoration: 'none',
                      fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800,
                      boxShadow: '0 3px 0 var(--terracotta-dark)',
                    }}
                  >
                    Text it to their phone
                  </a>
                )}
              </div>
            </div>

            {/* Daily screen time limit: what the child's app shows used against
                and never offers past. Defaults to the healthy age guide, which
                we show so a parent never sets it higher without meaning to. */}
            {(() => {
              const rec = recommendedDailyMinutes(child.age_band)
              const current = child.daily_limit_minutes ?? null
              const draftVal = limitDraft !== '' ? limitDraft : (current != null ? String(current) : '')
              return (
                <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: 'var(--edge)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                    {child.name}&apos;s daily screen time limit
                  </div>
                  <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 10px' }}>
                    Recommended for {bandLabelFor(child.age_band)}: <strong style={{ color: 'var(--ink)' }}>{rec} minutes a day</strong>. This is what {child.name}&apos;s app counts against, and it never offers more than this in a day. {current == null ? 'Using the recommendation.' : `Your limit: ${current} min.`}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      value={draftVal}
                      onChange={e => setLimitDraft(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))}
                      placeholder={`${rec}`}
                      inputMode="numeric"
                      style={{
                        width: '90px', padding: '10px 14px', borderRadius: 'var(--radius-tile)',
                        border: 'var(--edge)', background: '#fff',
                        fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--ink)', outline: 'none',
                      }}
                      maxLength={3}
                    />
                    <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)' }}>min a day</span>
                    <button
                      onClick={() => { const n = parseInt(draftVal, 10); saveDailyLimit(Number.isFinite(n) && n > 0 ? n : null); setLimitDraft('') }}
                      style={{
                        background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                        padding: '10px 16px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-soft)',
                      }}
                    >
                      {limitSaved ? 'Saved ✓' : 'Save'}
                    </button>
                    {current != null && (
                      <button
                        onClick={() => { saveDailyLimit(null); setLimitDraft('') }}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink-muted)', textDecoration: 'underline' }}
                      >
                        Use recommended
                      </button>
                    )}
                  </div>
                </div>
              )
            })()}

            {/* The ping buttons used to be here. They have moved to the
                Manage tab, where the rest of the daily loop is. Dinner in ten
                minutes and time for bed are not setup, and this is the tab a
                parent opens once to hand the link over. */}
          </div>

          </>
          )}
        </>
      )}
      <SentToast message={sent} onDone={() => setSent(null)} />
    </div>
  )
}

// A live device time countdown on the parent board: the same clock the
// child sees, ticking off the shared end time, so a parent can glance and
// know how long is left on the screen right now.
function ParentTimePill({ session, childName }: { session: Session; childName: string }) {
  const [remaining, setRemaining] = useState<number>(() => Math.round((new Date(session.ends_at).getTime() - Date.now()) / 1000))
  useEffect(() => {
    const end = new Date(session.ends_at).getTime()
    const tick = () => setRemaining(Math.round((end - Date.now()) / 1000))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [session.ends_at])
  if (remaining <= 0) return null
  const mm = Math.floor(remaining / 60)
  const ss = String(Math.max(0, remaining % 60)).padStart(2, '0')
  const low = remaining <= 60
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px',
      background: '#fff', border: `2px solid ${low ? '#C0533E' : 'var(--ink)'}`,
      borderRadius: 'var(--radius-btn)', padding: '14px 16px', boxShadow: 'var(--lift)',
    }}>
      <Plate emoji={deviceEmoji(session.device)} size={44} tint="var(--cream)" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
          {childName} is on the {deviceLabel(session.device)}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>
          {session.stars} star{session.stars === 1 ? '' : 's'} spent · {session.minutes} min booked
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: low ? '#C0533E' : 'var(--ink)', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
        {mm}:{ss}
      </div>
    </div>
  )
}

// The Games tab: the star games we built, age matched to this child's
// stage. These are the CHILD's games, not the parent's: every one already
// lives on the child's quest link. The parent's job here is to look one
// over (Preview) and nudge the child to play it (Send to child), never to
// play it themselves. A four to seven year old sees only their gentle
// games, never an eleven year old's.
const STAGEKEY_TO_NUM: Record<StageKey, number> = {
  foundation: 1, builder: 2, explorer: 3, shaper: 4, independent: 5,
}

function GamesTab({ stageKey, childName, childId, onShare }: {
  stageKey: StageKey
  childName: string
  childId: string | null
  onShare: (message: string) => void
}) {
  const games = gamesForStage(STAGEKEY_TO_NUM[stageKey] ?? 2)
  const label = STAGE_LABELS[stageKey]
  const [shared, setShared] = useState<string | null>(null)
  return (
    <div>
      <div style={{ ...card, color: 'var(--ink)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '6px' }}>
          {childName}&apos;s games · {label.name} · {label.ages}
        </div>
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0 }}>
          These are {childName}&apos;s games, already on their quest link and matched to their stage.
        </p>
      </div>

      {games.length === 0 ? (
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
          More games for this stage are on the way. In the meantime the daily deck and quests keep the stars coming.
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
          {games.map(g => (
            <div key={g.key} style={{
              display: 'flex', flexDirection: 'column', height: '100%',
              background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
              padding: '16px', boxShadow: 'var(--lift)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Plate emoji={g.emoji} size={44} tint="var(--cream)" />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.2 }}>
                  {g.title}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                {g.stage} · ⭐ {g.stars} · On their link
              </div>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 14px', flex: 1 }}>
                {g.blurb}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => { onShare(`Play ${g.title} on your quests, worth ${g.stars} stars ⭐`); setShared(g.key); setTimeout(() => setShared(s => s === g.key ? null : s), 2600) }}
                  disabled={!childId}
                  style={{
                    textDecoration: 'none', cursor: childId ? 'pointer' : 'default',
                    background: shared === g.key ? 'var(--tint-sage)' : 'var(--terracotta)', color: 'var(--ink)',
                    border: 'none', borderRadius: 'var(--radius-tile)', padding: '9px 16px',
                    fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800,
                    boxShadow: shared === g.key ? 'none' : '0 3px 0 var(--terracotta-dark)',
                    opacity: childId ? 1 : 0.6,
                  }}
                >
                  {shared === g.key ? 'Sent ✓' : `Send to ${childName}`}
                </button>
                <Link
                  href={`/dashboard/quests/play/${g.key}`}
                  style={{
                    textDecoration: 'none', alignSelf: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700,
                    color: 'var(--ink-soft)', padding: '6px 4px',
                  }}
                >
                  Preview
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
