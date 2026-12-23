'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MOMENT_PHOTOS } from '@/lib/content/moment-photos'
import { POPUP_DELAY, openPopup, closePopup, whenClear } from '@/lib/ui/popupQueue'
import DigiCharacter from '@gc/shared/components/DigiCharacter'
import ScriptFridgeCard from '@/components/rightnow/ScriptFridgeCard'
import ShareWithChildPanel, { type ShareChild } from '@/components/rightnow/ShareWithChildPanel'
import { currentChildId } from '@/lib/children/current'
import UrgentHelp, { UrgentPicker, UrgentRoutes } from '@/components/rightnow/UrgentHelp'
import { urgentHelpForIncident, type HelpRoute } from '@/lib/rightnow/urgent'
import type { IncidentKey } from '@/lib/digi/incident'
import MomentWords from '@/components/rightnow/MomentWords'
import HappyIcon from '@/components/kid/HappyIcon'
import { TAB_BAR_READY } from '@/lib/ui/tab-bar'
import { digiHeldHref, holdDigiPrompt } from '@/lib/digi/handoff'

// The Right Now button: the emergency entry point in the centre of the
// mobile tab bar. A child is crying because the TV went off and the parent
// needs words this second. One tap opens the sheet, one tap picks the
// situation, and the calm script card is on screen. Under five seconds
// from tap to words, so the fetch fires immediately on pick and the card
// renders optimistically with a soft pulse while the words arrive.

// The real photo tiles, the same warm no people set the moment cards use, so
// this sheet matches the rest of the app instead of the older line drawings.
const SITUATIONS = [
  { key: 'wont-get-up',    label: 'Will not get up, late night before', image: MOMENT_PHOTOS.bed_morning,  emoji: '😴', slot: 'morning' },
  { key: 'morning-tv',     label: 'Morning TV, will not get ready', image: MOMENT_PHOTOS.tv_remote,    emoji: '🌅', slot: 'morning' },
  { key: 'tv-off',         label: 'TV or screen turned off',        image: MOMENT_PHOTOS.tablet_sofa,  emoji: '📺', slot: 'any' },
  { key: 'phone-handover', label: 'Phone handover fight',           image: MOMENT_PHOTOS.phone_table,  emoji: '📱', slot: 'any' },
  { key: 'bedtime',        label: 'Bedtime battle',                 image: MOMENT_PHOTOS.bedtime_lamp, emoji: '🌙', slot: 'evening' },
  { key: 'sibling-fight',  label: 'Sibling fight over device',      image: MOMENT_PHOTOS.gaming,       emoji: '⚡', slot: 'any' },
  { key: 'homework',       label: 'Homework refusal',               image: MOMENT_PHOTOS.homework,     emoji: '✏️', slot: 'afternoon' },
  { key: 'something-else', label: 'Something else',                 image: null,                       emoji: '✨', slot: 'any' },
] as const

/** Asked for by name so the sheet can live in one place. See the listener below. */
export const OPEN_MOMENT_EVENT = 'gc:open-moment'

type SituationKey = (typeof SITUATIONS)[number]['key']

// The situation most likely happening right now leads the grid: morning
// puts the get ready battle first, after school leads with homework,
// evening leads with bedtime. Something else always closes the list.
function orderedSituations() {
  const hour = new Date().getHours()
  const lead = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'
  const rest = SITUATIONS.filter(s => s.key !== 'something-else')
  return [
    ...rest.filter(s => s.slot === lead),
    ...rest.filter(s => s.slot !== lead),
    SITUATIONS[SITUATIONS.length - 1],
  ]
}

type ScriptResult = {
  id?: string
  title: string
  say_this: string
  not_this: string
  /** The script's own words for when it does not land, as written. */
  push_back?: string | null
  /** Said when the words were written for another age. */
  age_note?: string | null
  sort_order?: number
  custom?: boolean
  crisis?: boolean
  /** Fixed steps from lib/rightnow/urgent.ts, shown instead of words to say. */
  steps?: string[]
  routes?: HelpRoute[]
  /** The line DiGi is handed, so its own fixed help answers first too. */
  message?: string
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M13 2 L5 13.5 h5.5 L9.5 22 L19 10.5 h-5.5 Z"
        fill="#fff"
        stroke="#fff"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function RightNowButton({ variant = 'tab' }: { variant?: 'tab' | 'fab' } = {}) {
  const pathname = usePathname()
  // On the DiGi chat the page has its own bottom compose bar, so the floating
  // action would sit on top of the Send button. Hide it there: the parent is
  // already talking to DiGi.
  // And off the keepsakes shop (14 September 2026): Justin's screenshot had
  // the button sat on top of a product's own copy, and a shop page has its
  // basket bar at the foot already.
  // Nor on a new parent's two one button screens, where it sat on the button.
  const hideFab = pathname?.startsWith('/dashboard/setup') || pathname?.startsWith('/dashboard/evening') || pathname?.startsWith('/dashboard/tonight') || pathname?.startsWith('/dashboard/daily') || pathname?.startsWith('/dashboard/upgrade') || pathname?.startsWith('/dashboard/digi') || pathname?.startsWith('/dashboard/keepsakes')
  const [open, setOpen] = useState(false)
  const [entered, setEntered] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [picked, setPicked] = useState<SituationKey | null>(null)
  const [pickedLabel, setPickedLabel] = useState('')
  const [script, setScript] = useState<ScriptResult | null>(null)
  const [failed, setFailed] = useState(false)
  // Something else: the parent types one line and DiGi writes the words on the
  // spot, or steps through to the full moments library to pick the exact one.
  const [customMode, setCustomMode] = useState(false)
  const [customInput, setCustomInput] = useState('')
  // The tile that had no words this account can open, so the box can say why.
  const [noWordsFor, setNoWordsFor] = useState<string | null>(null)

  // Share with your child, when the child has the app. The parent always
  // reads the note before it lands on their child's screen.
  const [shareOpen, setShareOpen] = useState(false)
  const [shareKids, setShareKids] = useState<ShareChild[]>([])
  const [shareKidId, setShareKidId] = useState<string | null>(null)
  const [shareNote, setShareNote] = useState('')
  const [shareBlocked, setShareBlocked] = useState<string | null>(null)
  const [shareBusy, setShareBusy] = useState(false)
  const [shareSent, setShareSent] = useState<string | null>(null)

  // Lock body scroll while the sheet is up.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
  }, [open])

  // Let the sheet mount off screen, then slide it up.
  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setEntered(true))
      return () => cancelAnimationFrame(id)
    }
    setEntered(false)
  }, [open])

  useEffect(() => { setMounted(true) }, [])
  // Wait for the bar to be hydrated before moving into it (see MobileTabBar).
  const [barReady, setBarReady] = useState(false)
  useEffect(() => {
    const look = () => {
      const bar = document.querySelector('.bottom-tab-bar')
      if (!bar || bar.hasAttribute('data-ready')) setBarReady(true)
    }
    look()
    window.addEventListener(TAB_BAR_READY, look)
    return () => window.removeEventListener(TAB_BAR_READY, look)
  }, [])

  // Every new screen in the sheet starts at its top. The urgent list sits below
  // the tiles, so without this a tap landed a parent halfway down the steps.
  const sheetRef = useRef<HTMLDivElement>(null)
  useEffect(() => { sheetRef.current?.scrollTo(0, 0) }, [picked, customMode])

  // ── ONE SHEET, OPENABLE FROM ANYWHERE ─────────────────────────────────────
  //
  // Justin, 18 September 2026, on the check in: "add moments [control] so they
  // can add a new moment to go on check in."
  //
  // The obvious way is to render this component again where it is wanted, and
  // it is the wrong way: the sheet, its hint state, its localStorage key and
  // its share panel would all exist twice on one page, and two sheets that can
  // both be open is a bug looking for a Friday.
  //
  // So the sheet stays mounted once in the dashboard layout, and anything that
  // wants it asks by name. AddMomentHere dispatches this; nothing else needs to
  // know how the sheet works.
  useEffect(() => {
    const open = () => openSheet()
    window.addEventListener(OPEN_MOMENT_EVENT, open)
    return () => window.removeEventListener(OPEN_MOMENT_EVENT, open)
    // openSheet only resets state, so it never needs to be a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // One time coach mark: explain the button before its first ever use. It waits
  // about a minute after login and until nothing else is up (the welcome sheet
  // and any toast go first), so it never lands as part of a pile on load.
  useEffect(() => {
    if (localStorage.getItem('gc_now_hint_seen') === '1') return
    return whenClear(POPUP_DELAY.coach, () => { openPopup('coach'); setShowHint(true) })
  }, [])

  // It has said its piece: the coach mark eases itself away after two minutes
  // so it never lingers, and counts as seen so it does not pop up again.
  useEffect(() => {
    if (!showHint) return
    const id = setTimeout(() => {
      localStorage.setItem('gc_now_hint_seen', '1')
      closePopup('coach')
      setShowHint(false)
    }, 120000)
    return () => clearTimeout(id)
  }, [showHint])

  function dismissHint() {
    localStorage.setItem('gc_now_hint_seen', '1')
    closePopup('coach')
    setShowHint(false)
  }

  function openSheet() {
    dismissHint()
    setPicked(null)
    setPickedLabel('')
    setScript(null)
    setFailed(false)
    setCustomMode(false)
    setCustomInput('')
    setNoWordsFor(null)
    resetShare()
    setOpen(true)
  }

  function closeSheet() {
    setEntered(false)
    setTimeout(() => setOpen(false), 500)
  }

  function pick(key: SituationKey, label: string) {
    // Something else used to close the sheet and dump the parent into the
    // script library to browse, mid meltdown. Now it asks for one line and
    // DiGi writes the words on the spot.
    if (key === 'something-else') {
      setPicked(key)
      setPickedLabel('Something else')
      setScript(null)
      setFailed(false)
      setNoWordsFor(null)
      setCustomMode(true)
      return
    }

    // Optimistic: flip to the card view immediately, words pulse in.
    setPicked(key)
    setPickedLabel(label)
    setScript(null)
    setFailed(false)
    resetShare()

    fetch('/api/rightnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ situation: key, child_id: currentChildId() }),
    })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error('bad status'))))
      .then((data: ScriptResult & { none?: boolean }) => {
        if (!data.none) return setScript(data)
        // Nothing written fits this child that this account can open. Say so
        // and ask for a line, rather than hand over words about something else.
        setNoWordsFor(label)
        setCustomInput(`${label}. `)
        setCustomMode(true)
      })
      .catch(() => setFailed(true))
  }

  // No request and no model: the steps are in the app, so they show at once
  // and with no signal.
  function pickUrgent(key: IncidentKey) {
    const help = urgentHelpForIncident(key)
    setPicked('something-else')
    setPickedLabel('Happening online')
    setCustomMode(false)
    setFailed(false)
    resetShare()
    setScript({ crisis: true, say_this: '', not_this: '', ...help })
  }

  function submitCustom() {
    const detail = customInput.trim()
    if (!detail) return
    setCustomMode(false)
    setPickedLabel(detail.length > 60 ? detail.slice(0, 57) + '...' : detail)
    setScript(null)
    setFailed(false)
    resetShare()

    fetch('/api/rightnow/custom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ detail, child_id: currentChildId() }),
    })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error('bad status'))))
      .then((data: ScriptResult) => setScript(data))
      .catch(() => setFailed(true))
  }

  function resetShare() {
    setShareOpen(false); setShareKids([]); setShareKidId(null)
    setShareNote(''); setShareBlocked(null); setShareBusy(false); setShareSent(null)
  }

  // Ask which children could receive this card, then draft for the first one
  // who can. A card that is above a child's stage, or a child with no app of
  // their own, comes back as a reason to read it together instead.
  async function openShare() {
    if (!script) return
    setShareOpen(true); setShareBusy(true)
    setShareBlocked(null); setShareSent(null); setShareNote(''); setShareKidId(null)
    try {
      const params = new URLSearchParams()
      if (script.id) params.set('scriptId', script.id)
      if (script.crisis) params.set('crisis', '1')
      const res = await fetch(`/api/rightnow/child-note?${params.toString()}`)
      const data = await res.json()
      const kids: ShareChild[] = data.children ?? []
      setShareKids(kids)
      const target = kids.find(k => k.canSend)
      if (!target) { setShareBusy(false); return }
      await draftFor(target.id, kids)
    } catch {
      setShareBlocked('Could not reach the app just now. Read the card through with them instead.')
      setShareBusy(false)
    }
  }

  async function draftFor(childId: string, kids?: ShareChild[]) {
    if (!script) return
    setShareKidId(childId); setShareBusy(true); setShareBlocked(null); setShareNote('')
    const known = kids ?? shareKids
    const kid = known.find(k => k.id === childId)
    if (kid && !kid.canSend) {
      setShareBlocked(kid.reason ?? 'Read this one through with them instead.')
      setShareBusy(false)
      return
    }
    try {
      const res = await fetch('/api/rightnow/child-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId, scriptId: script.id ?? null,
          title: script.title, sayThis: script.say_this, crisis: script.crisis === true,
        }),
      })
      const data = await res.json()
      if (data.blocked) setShareBlocked(data.message ?? 'Read this one through with them instead.')
      else if (data.note) setShareNote(data.note)
      else setShareBlocked('Could not write it just now. Read the card through with them instead.')
    } catch {
      setShareBlocked('Could not write it just now. Read the card through with them instead.')
    } finally {
      setShareBusy(false)
    }
  }

  async function sendNote() {
    if (!script || !shareKidId || !shareNote.trim()) return
    setShareBusy(true)
    try {
      const res = await fetch('/api/rightnow/child-note', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: shareKidId, scriptId: script.id ?? null,
          note: shareNote.trim(), crisis: script.crisis === true,
        }),
      })
      const data = await res.json()
      if (data.sent) setShareSent(data.name ?? 'them')
      else setShareBlocked(data.message ?? 'Could not send it just now.')
    } catch {
      setShareBlocked('Could not send it just now.')
    } finally {
      setShareBusy(false)
    }
  }

  // The old behaviour, kept for the times there is no child screen to send to.
  async function copyTheWords() {
    if (!script) return
    const text = `${script.title}\n\n"${script.say_this}"\n\nFrom our family pathway on Guided Childhood.`
    try {
      if (navigator.share) await navigator.share({ title: script.title, text })
      else await navigator.clipboard.writeText(text)
    } catch { /* cancelled */ }
  }

  // Held in the tab on the tap, never written into the URL (lib/digi/handoff.ts).
  const digiAsk = script?.message ? script.message : script
    ? `Happening right now: ${pickedLabel.toLowerCase()}. I just used the script ${script.title}. Talk me through what comes next.`
    : `Happening right now: ${pickedLabel.toLowerCase()}. Talk me through it.`

  return (
    <>
      {/* One time coach mark above the button */}
      {showHint && createPortal(
        <div
          className="rightnow-hint"
          style={{
            position: 'fixed', zIndex: 90, width: 'min(90vw, 340px)',
            ...(variant === 'fab'
              ? { bottom: '150px', right: '14px' }
              : { bottom: '92px', left: '50%', transform: 'translateX(-50%)' }),
            // The premium DiGi note: the butter DiGi mark and warm ink of the
            // DiGi front door, so the tip reads as DiGi leaning in, clear and
            // premium, never a stark black box.
            background: '#fff',
            color: 'var(--ink)',
            border: 'var(--edge)',
            borderRadius: 'var(--radius-btn)', padding: '17px 42px 17px 17px',
            boxShadow: 'var(--lift)',
            display: 'flex', gap: '13px', alignItems: 'flex-start',
          }}
        >
          {/* An obvious way out: a real close control, not click the bubble */}
          <button className="tap-target"
            type="button"
            onClick={dismissHint}
            aria-label="Dismiss tip"
            style={{
              position: 'absolute', top: '11px', right: '11px',
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'var(--cream)', border: 'var(--edge)',
              color: 'var(--ink-muted)', fontSize: 'var(--text-md)', lineHeight: 1, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
          {/* The DiGi avatar, the same butter circle as the Home greeting */}
          <span style={{
            flexShrink: 0, width: 44, height: 44, borderRadius: '50%',
            background: 'var(--terracotta)', border: '2px solid var(--terracotta-dark)',
            boxShadow: '0 3px 0 var(--terracotta-dark)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <DigiCharacter mood="speak" size={30} once />
          </span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{
              display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '3px',
            }}>Add a moment</span>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', margin: '0 0 5px', letterSpacing: '-0.01em', lineHeight: 1.2, color: 'var(--ink)' }}>
              Mid meltdown? This button.
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 'var(--text-base)', lineHeight: 1.55, margin: 0, color: 'var(--ink-soft)' }}>
              When a hard moment is happening, tap Moment, pick what it is, and the calm words appear. It is remembered too, so tomorrow we ask how it went.
            </span>
          </span>
          <div className="rightnow-hint-arrow" style={{
            position: 'absolute', bottom: '-7px', width: '14px', height: '14px', background: '#fff',
            borderRight: 'var(--edge)', borderBottom: 'var(--edge)',
            ...(variant === 'fab'
              ? { right: '28px', transform: 'rotate(45deg)' }
              : { left: '50%', transform: 'translateX(-50%) rotate(45deg)' }),
          }} />
        </div>,
        document.body
      )}

      {/* Desktop trigger: the tab bar is hidden above 768px, so the same
          sheet opens from a floating pill portalled to body */}
      {mounted && createPortal(
        <button type="button" onClick={openSheet} aria-label="Add a moment" className="rightnow-desktop no-print gc-chrome">
          <BoltIcon />
          Add a moment
        </button>,
        document.body
      )}

      {/* The raised butter circle in the centre of the tab bar (legacy tab
          placement, kept for any caller still asking for it) */}
      {variant === 'tab' && (
        <button
          type="button"
          onClick={openSheet}
          aria-label="Add a moment"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '3px',
            flex: 1,
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            marginTop: '-26px',
            fontFamily: 'var(--font-body)',
          }}
        >
          <span style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--terracotta)',
            boxShadow: '0 5px 0 var(--terracotta-dark)',
            border: '3px solid var(--white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <BoltIcon />
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            letterSpacing: '.05em',
            textTransform: 'uppercase',
            color: 'var(--terracotta-dark)',
          }}>
            Moment
          </span>
        </button>
      )}

      {/* Floating action, mobile: now that the bottom bar carries five real
          tabs, the Moment button lives as a thumb reachable button on the bar.
          One tap to the same sheet. Hidden on desktop, which uses the pill. */}
      {/* Into the tab bar when there is one, so the button rides the sticky
          bar instead of drifting on its own fixed position (see .bottom-tab-bar
          in globals.css). The body is the fallback for pages with no bar. */}
      {variant === 'fab' && mounted && barReady && !hideFab && createPortal(
        <button
          type="button"
          onClick={openSheet}
          aria-label="Add a moment"
          className="rightnow-fab no-print"
        >
          <BoltIcon />
          <span>Moment</span>
        </button>,
        (document.querySelector('.bottom-tab-bar') ?? document.body),
      )}

      {/* Full screen sheet, portalled to body: the tab bar's backdrop filter
          would otherwise trap this fixed sheet inside the 64px bar */}
      {open && createPortal(
        <div
          ref={sheetRef}
          className="rightnow-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Add a moment"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            transform: entered ? 'translateY(0)' : 'translateY(100%)',
            transition: 'transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)',
            overflowY: 'auto',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          <div style={{ maxWidth: '520px', width: '100%', margin: '0 auto', padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>

            {/* Close */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="tap-target"
                type="button"
                onClick={closeSheet}
                aria-label="Close"
                style={{
                  background: 'var(--white)', border: 'var(--edge)', borderRadius: '50%',
                  width: '38px', height: '38px', fontSize: 'var(--text-lg)', color: 'var(--ink-soft)',
                  cursor: 'pointer', lineHeight: 1,
                }}
              >
                ✕
              </button>
            </div>

            {!picked ? (
              <>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginTop: '8px' }}>
                  This moment
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-2xl)', color: 'var(--ink)', letterSpacing: '-.02em', margin: '6px 0 4px' }}>
                  What is happening right now?
                </h2>
                <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '20px' }}>
                  Pick the moment and the calm words appear. We keep it, and ask tomorrow how it went.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                  {orderedSituations().map(s => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => pick(s.key, s.label)}
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                        background: 'var(--white)', border: 'var(--edge)',
                        borderRadius: 'var(--radius-card)', padding: '16px 12px 14px', cursor: 'pointer',
                        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)',
                        color: 'var(--ink)', textAlign: 'center', lineHeight: 1.3,
                        boxShadow: 'var(--lift)',
                      }}
                    >
                      {s.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={s.image} alt="" width={64} height={64} style={{ borderRadius: 'var(--radius-tile)', display: 'block' }} />
                      ) : (
                        <span style={{
                          width: 64, height: 64, borderRadius: 'var(--radius-tile)', background: 'var(--cream)', border: 'var(--edge)', boxSizing: 'border-box',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-2xl)',
                        }}>{s.emoji}</span>
                      )}
                      {s.label}
                    </button>
                  ))}
                </div>
                <UrgentPicker onPick={pickUrgent} />
              </>
            ) : customMode ? (
              <>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginTop: '8px' }}>
                  This moment
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', letterSpacing: '-.02em', margin: '6px 0 4px' }}>
                  {noWordsFor ? 'Tell DiGi a little more' : 'Tell me what is happening'}
                </h2>
                <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '16px' }}>
                  {noWordsFor && <>There is no ready script open to you for this one yet. </>}One line is enough. DiGi writes the words for your child&rsquo;s age.
                </p>
                <textarea
                  value={customInput}
                  onChange={e => setCustomInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitCustom() } }}
                  autoFocus
                  rows={3}
                  maxLength={280}
                  placeholder="She is screaming because I took the iPad at dinner..."
                  style={{
                    width: '100%', padding: '14px 16px', borderRadius: 'var(--radius-btn)',
                    border: 'var(--edge)', background: 'var(--white, #fff)',
                    fontFamily: 'var(--font-body)', fontSize: 'var(--text-lg)', color: 'var(--ink)',
                    lineHeight: 1.5, resize: 'none', outline: 'none', marginBottom: '12px',
                    boxSizing: 'border-box',
                  }}
                />
                <button
                  type="button"
                  onClick={submitCustom}
                  disabled={!customInput.trim()}
                  style={{
                    width: '100%', background: 'var(--terracotta)', color: 'var(--ink)',
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
                    border: 'none', borderRadius: 'var(--radius-btn)', padding: '16px 20px',
                    cursor: 'pointer', boxShadow: '0 5px 0 var(--terracotta-dark)',
                    opacity: customInput.trim() ? 1 : 0.55, marginBottom: '12px',
                  }}
                >
                  Get the words
                </button>

                {/* The whole library is one tap away: every moment we have
                    designed, on the pick a moment page, so nothing ever feels
                    missing behind Something else. */}
                <Link
                  href="/dashboard/moments"
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
                    background: 'var(--white)', border: 'var(--edge)',
                    borderRadius: 'var(--radius-btn)', padding: '14px 16px', marginBottom: '10px',
                    boxShadow: 'var(--lift)',
                  }}
                >
                  <span aria-hidden style={{ width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: 'var(--terracotta-lt)', border: 'var(--edge)', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <HappyIcon name="read" size={28} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
                      Browse every moment
                    </span>
                  </span>
                  <span style={{ fontSize: 'var(--text-lg)', flexShrink: 0, color: 'var(--ink-muted)' }}>→</span>
                </Link>

                <button
                  type="button"
                  onClick={() => { setCustomMode(false); setCustomInput(''); setPicked(null) }}
                  style={{
                    width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600,
                    color: 'var(--ink-muted)', letterSpacing: '0.06em', padding: '10px 0',
                  }}
                >
                  ← Pick a moment instead
                </button>
              </>
            ) : (
              <>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginTop: '8px' }}>
                  {/* Never their own worst sentence back at them in capitals. */}
                  {script?.crisis ? 'This moment' : pickedLabel}
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', letterSpacing: '-.02em', lineHeight: 1.25, margin: '4px 0 12px' }}>
                  {script ? script.title : failed ? 'The words are with DiGi' : 'Getting your words'}
                </h2>
                {!script && !failed && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-muted)', letterSpacing: '0.04em', margin: '-8px 0 14px' }}>
                    Breathe out slowly once. You first, then them.
                  </p>
                )}

                {script?.steps ? (
                  <UrgentHelp steps={script.steps} routes={script.routes ?? []} />
                ) : failed ? (
                  <div style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-btn)', padding: '20px', marginBottom: '16px' }}>
                    <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                      We could not load the script just now. DiGi can talk you through it instead.
                    </p>
                  </div>
                ) : (
                  <>
                    <MomentWords key={script?.id ?? script?.say_this ?? 'waiting'} script={script} />
                    {script?.routes && <UrgentRoutes routes={script.routes} />}
                  </>
                )}

                {/* When the words point to doing something fun instead of the
                    screen, offer the printables for real ideas, so the parent is
                    not left holding 'let us find something fun' with nothing to
                    reach for. Only on cards that actually suggest it. */}
                {script && !script.crisis && /\bfun\b|do together|do instead|something (else )?to do|off ?screen|offline/i.test(`${script.say_this ?? ''} ${script.title ?? ''}`) && (
                  <Link
                    href="/dashboard/printables"
                    onClick={() => setOpen(false)}
                    className="no-print"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none',
                      background: 'var(--tint-sage)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                      padding: '12px 14px', marginBottom: '10px',
                    }}
                  >
                    <span aria-hidden style={{ width: 36, height: 36, borderRadius: '50%', background: '#fff', border: 'var(--edge)', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <HappyIcon name="print" size={26} />
                    </span>
                    <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.4 }}>
                      Printables for offline ideas
                    </span>
                    <span aria-hidden style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--terracotta-dark)' }}>→</span>
                  </Link>
                )}

                <div className="no-print" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingBottom: '12px' }}>
                  <Link
                    href={digiHeldHref()}
                    onClick={() => { holdDigiPrompt(digiAsk); setOpen(false) }}
                    style={{
                      display: 'block', textAlign: 'center', textDecoration: 'none',
                      background: 'var(--terracotta)', color: 'var(--ink)',
                      fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
                      borderRadius: 'var(--radius-btn)', padding: '16px 20px',
                      boxShadow: '0 5px 0 var(--terracotta-dark)',
                    }}
                  >
                    Talk it through with DiGi
                  </Link>
                  <button
                    type="button"
                    onClick={closeSheet}
                    style={{
                      background: 'var(--white)', border: 'var(--edge)',
                      color: 'var(--ink-soft)', fontFamily: 'var(--font-display)', fontWeight: 700,
                      fontSize: 'var(--text-md)', borderRadius: 'var(--radius-btn)', padding: '15px 20px',
                      cursor: 'pointer', boxShadow: 'var(--lift)',
                    }}
                  >
                    Done, back to my day
                  </button>
                  {script && !script.crisis && (
                    <details>
                      <summary style={{
                        minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                        fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)', textDecoration: 'underline',
                      }}>
                        Share or print these words
                      </summary>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                      <button
                        type="button"
                        onClick={openShare}
                        style={{
                          flex: 1, background: 'var(--white)', border: 'var(--edge)',
                          color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: 'var(--text-base)', borderRadius: 'var(--radius-tile)', padding: '12px 10px',
                          cursor: 'pointer', boxShadow: 'var(--lift)',
                        }}
                      >
                        Share with your child
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        style={{
                          flex: 1, background: 'var(--white)', border: 'var(--edge)',
                          color: 'var(--ink)', fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: 'var(--text-base)', borderRadius: 'var(--radius-tile)', padding: '12px 10px',
                          cursor: 'pointer', boxShadow: 'var(--lift)',
                        }}
                      >
                        Print the card
                      </button>
                    </div>
                    </details>
                  )}
                  {script && shareOpen && (
                    <ShareWithChildPanel
                      kids={shareKids}
                      kidId={shareKidId}
                      note={shareNote}
                      blocked={shareBlocked}
                      busy={shareBusy}
                      sent={shareSent}
                      onNote={setShareNote}
                      onPick={id => draftFor(id)}
                      onSend={sendNote}
                      onCancel={() => setShareOpen(false)}
                      onCopy={copyTheWords}
                    />
                  )}
                </div>
              </>
            )}
          </div>

          <style>{`
            @keyframes rightnow-pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.55; }
            }
          `}</style>
          {/* Print the card prints this, not the sheet: a branded fridge card
              on one side of A4 (ScriptFridgeCard, 29 September 2026). */}
          {script && !script.crisis && !failed && <ScriptFridgeCard script={script} moment={pickedLabel} />}
        </div>,
        document.body
      )}
    </>
  )
}
