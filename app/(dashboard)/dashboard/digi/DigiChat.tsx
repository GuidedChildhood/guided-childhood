'use client'
import { useState, useRef, useEffect, type ReactNode } from 'react'
import Link from 'next/link'
import { newNamesIn, ADD_CHILD_HREF, holdNewChildName } from '@/lib/digi/new-name'
import { useRouter } from 'next/navigation'
import { currentChildId } from '@/lib/children/current'
import { INCIDENTS, INCIDENT_KEYS } from '@/lib/digi/incident'
import DigiCharacter, { type DigiMood } from '@gc/shared/components/DigiCharacter'
import DigiHero from '@/components/digi/DigiHero'
import ThinkingReassurance from '@/components/digi/ThinkingReassurance'
import { schoolChipFor } from '@/lib/digi/school-chip'
import { DIGI_HELD_PARAM, DIGI_PROMPT_PARAMS, takeHeldDigiPrompt, type DigiHandoff } from '@/lib/digi/handoff'
import { canDictate, startDictation, readAloud, stopReading, readAloudOn, setReadAloud, HANDS_FREE_PAUSE_MS, HANDS_FREE_QUIET_MS, type Dictation } from '@/lib/voice/digi-voice'
import { warmVoices } from '@/lib/voice/english-voice'

function DigiAvatar({ size = 26, mood = 'idle' }: { size?: number; mood?: DigiMood }) {
  return <DigiCharacter size={size} mood={mood} />
}

interface Message {
  role: 'user' | 'assistant'
  content: string
  // A small preview of a photo the parent sent, on screen only, this visit
  // only. The server keeps none of it.
  photo?: string
}

// The bad nights (lib/digi/incident.ts): the button labels and the line each
// one sends. The steps themselves come from the server, the same every time.
const HAPPENED = INCIDENT_KEYS.map(k => ({ key: k, label: INCIDENTS[k].label, message: INCIDENTS[k].message }))

// The "Something happened" tile, in one place because it is shown twice: on
// the empty chat, and on the screen a parent sees when the day's chats are
// used up (15 December 2026). The second is the reason it was lifted out. The
// ten minutes of a bad night are fixed words that no limit holds back
// (lib/digi/safety-floor.ts), and a floor nobody can reach is not a floor.
function HappenedTile({ open, onToggle, onPick }: {
  open: boolean
  onToggle: () => void
  onPick: (h: (typeof HAPPENED)[number]) => void
}) {
  return (
    <div style={{ background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', overflow: 'hidden' }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{
          display: 'flex', alignItems: 'center', gap: 12, width: '100%',
          padding: '12px 16px', background: 'transparent', border: 'none',
          textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-body)', lineHeight: 1.4,
        }}
      >
        <span style={{ flex: 1 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
            Something happened
          </span>
          <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>
            Photos, threats, bullying, a stranger. The next ten minutes, step by step.
          </span>
        </span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden
          style={{ flexShrink: 0, color: 'var(--ink)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '0 12px 12px' }}>
          {HAPPENED.map(h => (
            <button
              key={h.key}
              type="button"
              onClick={() => onPick(h)}
              style={{
                minHeight: 44, padding: '10px 14px', background: 'var(--cream)', border: 'var(--edge)',
                borderRadius: 12, textAlign: 'left', cursor: 'pointer',
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--ink)',
              }}
            >
              {h.label}
            </button>
          ))}
          <p style={{ margin: '4px 4px 0', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
            If a child is in danger right now, call 999.
          </p>
        </div>
      )}
    </div>
  )
}

interface PhotoDraft { media_type: 'image/jpeg'; data: string; preview: string }

// Shrink a photo in the browser before it is sent: 1568px on the long edge
// (the size the model reads at full detail) as a JPEG, which turns a 6MB phone
// photo into a few hundred KB and keeps every request under the server cap.
// Drawing it to a canvas also drops the photo's location and camera data.
async function shrinkPhoto(file: File): Promise<PhotoDraft> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = reject
      el.src = url
    })
    const scale = Math.min(1, 1568 / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('no canvas')
    ctx.fillStyle = '#fff' // hex-ok: a canvas cannot read a CSS custom property
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    return { media_type: 'image/jpeg', data: dataUrl.slice(dataUrl.indexOf(',') + 1), preview: dataUrl }
  } finally {
    URL.revokeObjectURL(url)
  }
}

// Render DiGi's bold lead ins (**like this**) as real bold, so a structured
// answer reads with the clarity of a coach, the bold phrase carrying the point
// and the rest of the sentence explaining it. Everything outside the asterisks
// stays plain. A lone trailing ** while the reply is still streaming is ignored.
// The only places outside the app a DiGi answer can link to: phone and text
// lines, and the official UK reporting and advice routes in
// lib/digi/uk-routes.ts. Everything else renders as plain words.
const TRUSTED_HOSTS = [
  'ceop.police.uk', 'childline.org.uk', 'iwf.org.uk', 'reportharmfulcontent.com',
  'internetmatters.org', 'samaritans.org', 'giveusashout.org', 'nspcc.org.uk',
  'nationalcrimeagency.gov.uk', 'police.uk', 'gov.uk', 'nhs.uk',
]
function isTrustedOutLink(href: string): boolean {
  if (/^(tel|sms):/.test(href)) return true
  try {
    const host = new URL(href).hostname.replace(/^www\./, '')
    return TRUSTED_HOSTS.some(h => host === h || host.endsWith(`.${h}`))
  } catch { return false }
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  // Bold lead ins (**like this**) and internal links DiGi drops in to point at a
  // real script it already has ([Title](/dashboard/...)). The link renders as a
  // tappable chip so a parent can open the exact script from the conversation.
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+|tel:[0-9+]+|sms:[^)\s]+)\)/g
  let last = 0
  let key = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      nodes.push(<strong key={key++} style={{ fontWeight: 800, color: 'var(--ink)' }}>{m[1]}</strong>)
    } else if (m[3].startsWith('/')) {
      nodes.push(
        <Link key={key++} href={m[3]} style={{ color: 'var(--terracotta-dark)', fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          {m[2]} →
        </Link>
      )
    } else if (isTrustedOutLink(m[3])) {
      // A helpline number or an official reporting route (the image gate,
      // the bad night playbooks). Opens outside the app.
      nodes.push(
        <a key={key++} href={m[3]} target={m[3].startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer"
          style={{ color: 'var(--terracotta-dark)', fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          {m[2]}
        </a>
      )
    } else {
      // Any other web address stays words. A model can be talked into
      // writing a link, so only the official routes ever become tappable.
      nodes.push(m[2])
    }
    last = m.index + m[0].length
  }
  if (last < text.length) {
    const rest = text.slice(last)
    // Justin's screenshot, 6 September 2026: "**Watch when it sh" sat on the
    // screen with its asterisks showing, because the pair had not closed yet.
    // An opener with no closer is bold that is still arriving, so it renders
    // bold, and the marker itself never reaches the parent.
    const open = rest.indexOf('**')
    if (open === -1) {
      nodes.push(rest)
    } else {
      if (open > 0) nodes.push(rest.slice(0, open))
      const lead = rest.slice(open + 2)
      if (lead) nodes.push(<strong key={key++} style={{ fontWeight: 800, color: 'var(--ink)' }}>{lead}</strong>)
    }
  }
  return nodes
}

// ── THE SHAPE OF AN ANSWER ────────────────────────────────────────────────
//
// Justin, 6 September 2026: "improve the display of the answer on DiGi with
// the best known way of displaying it neatly and easy to read." Mobbin that
// night (Meta AI, Grok, Recime): the assistant has no bubble, a bold lead in
// sits on its own line with the explanation under it, bullets are real
// bullets, and there is air between the points. Translated into our finish:
// each **lead in** paragraph is a numbered point on a butter plate with the
// ink edge, list lines get an ink dot, and everything else is a plain
// paragraph. The prompt already asks for this shape, so nothing about the
// words changes, only how they land.
type AnswerBlock =
  | { kind: 'para'; text: string }
  | { kind: 'point'; lead: string; body: string }
  | { kind: 'list'; items: string[]; ordered: boolean }

// The ask behind "Put this in words for my child". Named once because the
// Send to their phone button keys off it: that button only sits under the
// reply to this exact ask, the version written for the child.
const CHILD_VERSION_ASK = 'Put that in simple words for my child to read, at their age, so we can go through it together.'

const LIST_LINE = /^(?:[-•*]\s+|\d+[.)]\s+)/

function parseAnswer(text: string): AnswerBlock[] {
  const blocks: AnswerBlock[] = []
  for (const raw of text.split(/\n{2,}/)) {
    const para = raw.trim()
    if (!para) continue
    const lines = para.split('\n').map(l => l.trim()).filter(Boolean)
    if (lines.length > 1 && lines.every(l => LIST_LINE.test(l))) {
      blocks.push({ kind: 'list', ordered: /^\d/.test(lines[0]), items: lines.map(l => l.replace(LIST_LINE, '')) })
      continue
    }
    if (para.startsWith('**')) {
      const close = para.indexOf('**', 2)
      // No closer yet: the lead in is still streaming, so the whole line is it.
      const lead = close === -1 ? para.slice(2) : para.slice(2, close)
      const body = close === -1 ? '' : para.slice(close + 2).trim()
      // A lead in that runs on for a whole sentence or more is not a lead in,
      // it is a bolded paragraph, and it reads better as plain inline bold.
      if (lead.length <= 90) { blocks.push({ kind: 'point', lead, body }); continue }
    }
    blocks.push({ kind: 'para', text: para })
  }
  return blocks
}

export function AnswerBody({ text }: { text: string }) {
  const blocks = parseAnswer(text)
  let n = 0
  const body: React.CSSProperties = {
    margin: 0, fontFamily: 'var(--font-body)', fontSize: 'var(--text-lg)',
    lineHeight: 1.6, color: 'var(--ink)', fontWeight: 500, whiteSpace: 'pre-wrap',
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {blocks.map((b, i) => {
        if (b.kind === 'point') {
          n += 1
          return (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span aria-hidden style={{
                width: 30, height: 30, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box', marginTop: 1,
                background: 'var(--terracotta)', border: 'var(--edge)', boxShadow: 'var(--lift)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)', color: 'var(--ink)',
              }}>{n}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.3, color: 'var(--ink)' }}>
                  {b.lead.replace(/[.:]\s*$/, '')}
                </p>
                {b.body && <p style={body}>{renderInline(b.body)}</p>}
              </div>
            </div>
          )
        }
        if (b.kind === 'list') {
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 4 }}>
              {b.items.map((item, j) => (
                <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span aria-hidden style={{
                    flexShrink: 0, marginTop: b.ordered ? 3 : 11,
                    ...(b.ordered
                      ? { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: 'var(--ink)', minWidth: 18 }
                      : { width: 8, height: 8, borderRadius: '50%', background: 'var(--ink)' }),
                  }}>{b.ordered ? `${j + 1}.` : ''}</span>
                  <p style={body}>{renderInline(item)}</p>
                </div>
              ))}
            </div>
          )
        }
        return <p key={i} style={body}>{renderInline(b.text)}</p>
      })}
    </div>
  )
}


export default function DigiChat({
  initialMessages,
  handoff,
  initialCount,
  dailyLimit,
  stagePrompts,
  faqPrompts,
  pendingReflection,
  stageId,
  stageName,
  childName,
  knownNames = [],
  remembered = null,
}: {
  initialMessages: Message[]
  /** A question handed over by another surface, opened on the server from a
   *  sealed ?p= link (or an old ?q= / ?ask=). A question held in this tab is
   *  collected below instead. See lib/digi/handoff.ts. */
  handoff?: DigiHandoff | null
  initialCount: number
  /**
   * Messages a day, or null when there is no limit.
   *
   * It replaces an isPaid boolean and a `const FREE_LIMIT = 3` sitting in this
   * file. Two problems with that pair. The number was written here AND in the
   * route AND twice in the copy below, so changing the offer meant finding
   * four of them. And isPaid asked hasFullAccess, which is true for the whole
   * trial, so the counter this component drew was invisible to the only people
   * it applies to.
   *
   * The number comes from platform_config now, through the page, so the badge,
   * the two sentences and the server all say the same thing.
   */
  dailyLimit: number | null
  stagePrompts: string[]
  faqPrompts?: string[]
  pendingReflection?: { question: string; answered: boolean } | null
  stageId?: number
  stageName?: string
  childName?: string | null
  /** Every child on this account, so a name that is not one of them can be
   *  offered as a new one rather than quietly absorbed. */
  knownNames?: string[]
  /**
   * The newest thing DiGi filed about this family (digi_memory), one sentence.
   * Shown as a quiet quote on open, so a parent coming back sees that DiGi
   * kept what they said: the thing a free chatbot cannot do, made visible
   * rather than only true (the board's value above AI lens, 12 November 2026).
   */
  remembered?: string | null
}) {
  // A NEW CHAT EVERY TIME YOU OPEN IT.
  //
  // Justin: "the previous conversation is scrolled down, I want it hidden up
  // above, not down, and saved like on the left in this chat so I can return to
  // it if I want, but new ones start."
  //
  // It used to seed the live thread with the last twenty messages and scroll to
  // the top, so a parent opened DiGi and met the tail of a conversation they had
  // already read, with every action link from the last answer still attached.
  // The greeting was there but it was competing with a finished exchange.
  //
  // Now the thread starts empty and the history sits above it behind one tap.
  // The important part, and the reason this costs nothing: DIGI STILL REMEMBERS.
  // The route reads the stored conversation server side for context regardless
  // of what is on screen, so hiding it changes what the PARENT sees and nothing
  // about what DiGi knows.
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [input, setInput] = useState(handoff?.mode === 'draft' ? handoff.text : '')
  // A photo riding with the next message (lib/digi/image-input.ts). Shrunk in
  // the browser before it leaves the phone, sent once, never kept by us.
  const [photo, setPhoto] = useState<PhotoDraft | null>(null)
  const [happenedOpen, setHappenedOpen] = useState(false)
  const [photoNote, setPhotoNote] = useState('')
  const photoInputRef = useRef<HTMLInputElement>(null)
  async function pickPhoto(file: File | undefined) {
    setPhotoNote('')
    if (!file) return
    try {
      setPhoto(await shrinkPhoto(file))
    } catch {
      setPhotoNote('That photo could not be opened. A screenshot works best.')
    }
    if (photoInputRef.current) photoInputRef.current.value = ''
  }
  const [loading, setLoading] = useState(false)
  const [streamingReply, setStreamingReply] = useState(false)
  // Justin: "when you ask for DiGi's help it does run through what is
  // happening, just not on the first question."
  //
  // The thinking block was gated on `loading && !streamingReply`, so it lived
  // exactly as long as the wait did. The first question of a session is the
  // FASTEST one: no history to send, a cold cache being written rather than
  // read, and the shortest context of the conversation. The first token came
  // back before a parent could read a line, so the one moment we most want to
  // explain ourselves was the one moment we said nothing.
  //
  // So it holds for a beat. Not to fake work, the work is real and is listed in
  // ThinkingReassurance line by line, but because a message that flashes for
  // 300ms was never a message.
  const [thinkingFloor, setThinkingFloor] = useState(false)
  const [error, setError] = useState('')
  // The send to their phone flow: which message index went, or is going.
  // Justin, 19 August 2026: "when we say put this into words for children
  // there should be a send to their phone option."
  const [sentToChild, setSentToChild] = useState<Record<number, 'sending' | 'sent' | 'noapp' | 'parentonly' | 'failed'>>({})
  const sendToChildPhone = async (index: number, text: string) => {
    const childId = currentChildId()
    setSentToChild(prev => ({ ...prev, [index]: 'sending' }))
    try {
      const res = await fetch('/api/digi/send-to-child', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, child_id: childId }),
      })
      if (res.status === 409) { setSentToChild(prev => ({ ...prev, [index]: 'noapp' })); return }
      if (res.status === 422) { setSentToChild(prev => ({ ...prev, [index]: 'parentonly' })); return }
      if (!res.ok) throw new Error(String(res.status))
      setSentToChild(prev => ({ ...prev, [index]: 'sent' }))
    } catch {
      setSentToChild(prev => ({ ...prev, [index]: 'failed' }))
    }
  }
  const [dailyCount, setDailyCount] = useState(initialCount)
  // Reflection state. A reflection saved before the truncation fix may be a
  // clipped fragment, so only surface one that ends as a proper question.
  const [reflectionQuestion, setReflectionQuestion] = useState<string | null>(
    pendingReflection && !pendingReflection.answered && pendingReflection.question.trim().endsWith('?')
      ? pendingReflection.question
      : null
  )
  const [reflectionInput, setReflectionInput] = useState('')
  const [reflectionSaving, setReflectionSaving] = useState(false)
  const [reflectionDone, setReflectionDone] = useState(
    pendingReflection?.answered ?? false
  )
  // A brief confirmation the moment a reflection saves, then it eases away so
  // it never lingers at the bottom of the thread. Separate from reflectionDone,
  // which stays true so the prompt does not resurface.
  const [reflectionToast, setReflectionToast] = useState(false)
  // What DiGi wrote back. Advice is not a toast: it stays until the parent
  // leaves the page, rather than fading after four seconds like the receipt
  // that used to stand in for it.
  const [reflectionInsight, setReflectionInsight] = useState<string | null>(null)
  useEffect(() => {
    if (!reflectionToast || reflectionInsight) return
    const id = setTimeout(() => setReflectionToast(false), 4000)
    return () => clearTimeout(id)
  }, [reflectionToast, reflectionInsight])

  // The reflection is a gentle end of chat ask, never an interruption. When a
  // reply carries one, we hold it here and only surface the card once the
  // parent has paused (no new message for a spell), so it lands at the natural
  // end of the conversation rather than between two of their questions.

  // Flagging an answer as off: a quiet way for the parent to tell us when a
  // reply missed, with a short note. It lands server side for the team to work
  // on, and resets the moment the next question is asked.
  const [flagOpen, setFlagOpen] = useState(false)
  const [flagNote, setFlagNote] = useState('')
  const [flagSending, setFlagSending] = useState(false)
  const [flagSent, setFlagSent] = useState(false)

  // VOICE, both ways (2 October 2026, plans/2026-10-02-digi-voice-plan.md).
  // Justin wanted a parent to be able to talk to DiGi and hear it back, as
  // options, "so not annoying". The rules live in lib/voice/digi-voice; here
  // is only the wiring. The microphone shows only where the browser can
  // listen, set after mount so the server render and the first client render
  // agree. Read aloud is off until the parent turns it on, remembered per
  // device. A question asked by voice gets a spoken answer even with it off,
  // because a parent who spoke is not looking at the screen. Any tap, the
  // microphone, a new question or leaving the page stops it.
  const [canMic, setCanMic] = useState(false)
  const [listening, setListening] = useState(false)
  const [micNote, setMicNote] = useState('')
  const [readOn, setReadOn] = useState(false)
  const [speakingText, setSpeakingText] = useState<string | null>(null)
  const dictationRef = useRef<Dictation | null>(null)
  const askedByVoiceRef = useRef(false)
  const readOnRef = useRef(false)
  useEffect(() => {
    setCanMic(canDictate())
    const on = readAloudOn()
    setReadOn(on)
    readOnRef.current = on
    warmVoices()
    return () => { stopReading(); dictationRef.current?.stop() }
  }, [])
  useEffect(() => {
    if (!speakingText) return
    const stop = () => { stopReading(); setSpeakingText(null) }
    document.addEventListener('pointerdown', stop, { once: true })
    return () => document.removeEventListener('pointerdown', stop)
  }, [speakingText])

  const toggleReadAloud = () => {
    const next = !readOn
    setReadOn(next)
    readOnRef.current = next
    setReadAloud(next)
    if (!next) { stopReading(); setSpeakingText(null) }
  }

  const toggleMic = () => {
    setMicNote('')
    // In hands free the microphone button is the way out of it.
    if (handsFreeRef.current) { endHandsFree(); return }
    if (listening) { dictationRef.current?.stop(); return }
    stopReading(); setSpeakingText(null)
    // Whatever is already in the box stays, and the spoken words follow it.
    const before = input.trim()
    const d = startDictation({
      onText: words => {
        if (!words) return
        askedByVoiceRef.current = true
        setInput(before ? `${before} ${words}` : words)
      },
      onEnd: problem => {
        setListening(false)
        dictationRef.current = null
        if (problem === 'blocked') setMicNote('The microphone is blocked. Allow it in your browser settings, or use the microphone on your keyboard.')
        else if (problem === 'no-speech') setMicNote('DiGi did not catch that. Tap the microphone and try again.')
        else if (problem === 'failed') setMicNote('The microphone stopped. You can type instead, or try again.')
        requestAnimationFrame(() => textareaRef.current?.focus())
      },
    })
    if (!d) { setMicNote('This browser cannot listen. Use the microphone on your keyboard instead.'); return }
    dictationRef.current = d
    setListening(true)
  }

  // HANDS FREE (2 October 2026). The rules are in lib/voice/digi-voice
  // section 4. Off on every page open: plain state, never stored. While it is
  // on, one effect keeps the loop going: whenever DiGi is not thinking, not
  // speaking and not already listening, the microphone opens again. A pause
  // after the parent's last word sends what they said, as a spoken question,
  // so the answer is read aloud and the loop comes back round.
  const [handsFree, setHandsFree] = useState(false)
  const handsFreeRef = useRef(false)
  const heardAtRef = useRef(0)
  const voiceSendRef = useRef(false)
  const sendRef = useRef(sendMessage)
  useEffect(() => { sendRef.current = sendMessage })

  const endHandsFree = (note = '') => {
    handsFreeRef.current = false
    setHandsFree(false)
    dictationRef.current?.stop()
    setMicNote(note)
  }

  const toggleHandsFree = () => {
    if (handsFreeRef.current) { endHandsFree(); return }
    dictationRef.current?.stop()
    stopReading(); setSpeakingText(null)
    heardAtRef.current = Date.now()
    handsFreeRef.current = true
    setHandsFree(true)
    setMicNote('')
  }

  const listenHandsFree = () => {
    if (!handsFreeRef.current || dictationRef.current) return
    if (Date.now() - heardAtRef.current > HANDS_FREE_QUIET_MS) {
      endHandsFree('Hands free turned off after two quiet minutes.')
      return
    }
    let words = ''
    let sent = false
    let pause: number | undefined
    const send = () => {
      if (sent || !words || !handsFreeRef.current) return
      sent = true
      window.clearTimeout(pause)
      dictationRef.current?.stop()
      askedByVoiceRef.current = true
      voiceSendRef.current = true
      setInput('')
      void sendRef.current(words)
    }
    const d = startDictation({
      onText: w => {
        if (!w) return
        words = w
        heardAtRef.current = Date.now()
        setInput(w)
        window.clearTimeout(pause)
        pause = window.setTimeout(send, HANDS_FREE_PAUSE_MS)
      },
      onEnd: problem => {
        window.clearTimeout(pause)
        setListening(false)
        dictationRef.current = null
        if (problem === 'blocked') { endHandsFree('The microphone is blocked, so hands free is off. Allow it in your browser settings.'); return }
        // The engine can close the moment the parent stops talking, before
        // the pause has run. What they said still goes.
        send()
      },
    })
    if (!d) { endHandsFree('This browser cannot listen, so hands free is off.'); return }
    dictationRef.current = d
    setListening(true)
  }

  useEffect(() => {
    if (!handsFree || loading || speakingText || listening) return
    const t = window.setTimeout(listenHandsFree, 400)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handsFree, loading, speakingText, listening])

  // A hidden page never listens.
  useEffect(() => {
    if (!handsFree) return
    const hide = () => { if (document.visibilityState === 'hidden') endHandsFree() }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handsFree])

  // REMINDERS DiGi has set (migration 359), each with a cancel. Read on open
  // and again after every answer, since an answer is where one gets set.
  type Reminder = { id: string; body: string; remind_at: string; repeat_days: number }
  const [reminders, setReminders] = useState<Reminder[]>([])
  const loadReminders = () => {
    fetch('/api/digi/reminders').then(r => r.ok ? r.json() : { reminders: [] })
      .then(d => setReminders(d.reminders ?? [])).catch(() => {})
  }
  useEffect(() => { if (!loading) loadReminders() }, [loading])
  const cancelReminder = async (id: string) => {
    setReminders(rs => rs.filter(r => r.id !== id))
    try { await fetch(`/api/digi/reminders?id=${id}`, { method: 'DELETE' }) } catch { loadReminders() }
  }
  const reminderWhen = (iso: string) => {
    const d = new Date(iso)
    const day = (x: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(x)
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' }).format(d)
    const now = new Date()
    if (day(d) === day(now)) return time
    if (day(d) === day(new Date(now.getTime() + 86_400_000))) return `Tomorrow ${time}`
    return `${new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short' }).format(d)} ${time}`
  }

  // TELL DIGI WHAT IS HARD (2 October 2026). Justin: "ask the user to tell
  // DiGi their issues, it will add to the tracker each day until resolved and
  // assist on methods to resolve". The same continuing tag a script uses, so
  // the parent types into a clean box and the framing travels with it.
  const startWorries = () => {
    setContinuingTopic('what is hard right now')
    setContinuingPrefix('Here is what is hard for us right now. Please put each worry on my check in so we can track it until it is sorted, and help me with one thing to try first: ')
    requestAnimationFrame(() => textareaRef.current?.focus())
  }

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  // Opening the DiGi tab is always a fresh start. Whatever was said before is
  // still there, it is just above the fold: we scroll the line marking today's
  // opening to the top, so the parent lands on a clean page and finds the old
  // conversation by scrolling up, rather than arriving at the tail of a wall of
  // text they have already read. How many messages existed when the tab opened
  // never changes for this visit, so it is a ref, not state.
  // Zero, always: the live thread now opens empty, so the in thread divider and
  // the open at the top behaviour it drove are both retired. The old
  // conversation is reached by the control above instead.
  const historyCount = 0
  const freshRef = useRef<HTMLDivElement>(null)
  const openedRef = useRef(false)
  const wantOpenScroll = useRef(false)
  // The scrolling messages column, and whether the reader is currently pinned
  // to the bottom. While pinned, new text keeps the latest line in view as it
  // streams. The moment the reader scrolls up to re-read, we release, so the
  // stream never yanks them back down mid sentence. A ref, not state, so a
  // scroll never triggers a re-render.
  const scrollRef = useRef<HTMLDivElement>(null)
  const stickRef = useRef(true)
  // Pin the newest question to the very top of the view, the Good Inside feel,
  // until the parent scrolls away or asks the next thing. On its own a scroll
  // cannot lift a fresh question to the top, because nothing has streamed in
  // below it yet, and on a tall laptop a short answer never fills the gap. So we
  // also drop a full viewport of trailing space below on send, which guarantees
  // the question can always reach the top, then trim it once the answer lands.
  const pinRef = useRef(false)
  const tailRef = useRef<HTMLDivElement>(null)
  const [tailSpace, setTailSpace] = useState(0)
  const PIN_PAD = 12
  // The scrollTop we set ourselves, so our own programmatic scroll is never
  // mistaken for the parent taking the wheel.
  const selfScroll = useRef<number | null>(null)

  // Lift the newest question to the top of the view.
  const pinToTop = () => {
    const el = scrollRef.current
    if (!el) return
    const qs = el.querySelectorAll('[data-role="user"]')
    const last = qs[qs.length - 1] as HTMLElement | undefined
    if (!last) return
    const top = el.scrollTop + (last.getBoundingClientRect().top - el.getBoundingClientRect().top) - PIN_PAD
    selfScroll.current = top
    el.scrollTop = top
  }

  // Once the answer is in, trim the trailing space to exactly a viewport below
  // the question, so the pinned position never clamps (the question stays put)
  // and there is no giant empty gap under a short reply.
  const refitTail = () => {
    const el = scrollRef.current, tail = tailRef.current
    if (!el || !tail) return
    const qs = el.querySelectorAll('[data-role="user"]')
    const last = qs[qs.length - 1] as HTMLElement | undefined
    if (!last) return
    const qTop = last.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop
    const belowQ = (el.scrollHeight - tail.offsetHeight) - qTop
    setTailSpace(Math.max(24, el.clientHeight - belowQ))
  }

  const onMessagesScroll = () => {
    const el = scrollRef.current
    if (!el) return
    // Ignore the scroll our own pin just caused; only a real move ends the pin.
    if (selfScroll.current != null && Math.abs(el.scrollTop - selfScroll.current) < 3) return
    pinRef.current = false
    stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
  }

  const [deviceKey, setDeviceKey] = useState<string | null>(null)

  // A prompt still waiting to be finished ("My situation: ") never goes
  // into the box itself, that read as a messy half written sentence. It
  // becomes a small topic tag above a clean, empty box instead: the
  // parent sees what they are continuing without typing inside a wall
  // of someone else's words, and their own short answer is quietly
  // joined onto the full sentence only when it is actually sent.
  const [continuingPrefix, setContinuingPrefix] = useState<string | null>(null)
  const [continuingTopic, setContinuingTopic] = useState<string | null>(null)

  // Arriving from Help now, a moment card, a script or a lesson with a
  // ready made question: send it straight away so the conversation is
  // already under way, rather than dumping a long sentence into a one
  // line box where it sits half clipped and looks broken.
  //
  // The question never sits in the URL (lib/digi/handoff.ts): it was held in
  // this tab by the link's tap (?held=1), or sealed into ?p= and opened by the
  // page on the server. Either way every handoff parameter is wiped from the
  // address bar here, so it is not in history or the next Referer, while the
  // child and device stay.
  // Once per mount: the server's handoff is a prop, so without this a second
  // run of the effect (React's dev double run) would ask the question twice.
  const handedOff = useRef(false)
  useEffect(() => {
    if (handedOff.current) return
    handedOff.current = true
    const searchParams = new URLSearchParams(window.location.search)
    const device = searchParams.get('device')
    if (device) setDeviceKey(device)
    const held = searchParams.get(DIGI_HELD_PARAM) ? takeHeldDigiPrompt() : null
    if (DIGI_PROMPT_PARAMS.some(k => searchParams.has(k))) {
      for (const k of DIGI_PROMPT_PARAMS) searchParams.delete(k)
      const rest = searchParams.toString()
      const clean = rest ? `${window.location.pathname}?${rest}` : window.location.pathname
      // One tick later, not now. This effect runs before the app router's own
      // (a child's effects run first), so a replaceState here happens before
      // Next has hooked history and the router never hears of it. The
      // router.refresh after a sent question then wrote the old URL, words and
      // all, straight back into the address bar. Deferred, the router has
      // hooked history and keeps the clean URL as its own.
      window.setTimeout(() => window.history.replaceState(null, '', clean), 0)
    }
    const arrived = held ?? handoff ?? null
    if (!arrived) return
    if (arrived.mode === 'draft') {
      setInput(arrived.text)
      requestAnimationFrame(() => textareaRef.current?.focus())
      return
    }
    const q = arrived.text
    if (/:\s*$/.test(q)) {
      const topicMatch = q.match(/:\s*([^.]+)\.[^.]*:\s*$/)
      setContinuingTopic(topicMatch?.[1]?.trim() ?? 'this script')
      setContinuingPrefix(q)
      requestAnimationFrame(() => textareaRef.current?.focus())
    } else {
      sendMessage(q, device ?? undefined)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The compose box grows to fit what is in it, including a prefilled
  // question, instead of clipping to one line and hiding the rest.
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [input])

  // A brand new question jumps to the top of the view, the Good Inside feel:
  // the parent reads their own question at the top with DiGi's answer flowing
  // beneath it, rather than being dragged to the foot of a growing thread. Any
  // other update just keeps the newest text in view while pinned to the bottom.
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    // Nothing said yet: the welcome is the page, so it reads from the top. The
    // bottom pin below used to drop an empty page to its foot, hiding the
    // greeting behind the example questions on a short phone.
    if (messages.length === 0) { el.scrollTop = 0; return }
    // The first pass of this effect is the tab opening. With history behind us
    // we put the fresh start line at the top instead of dropping to the bottom,
    // and release the bottom pin so nothing drags them back down to the old
    // conversation. Everything after this behaves exactly as before.
    if (!openedRef.current && historyCount > 0) {
      // Open on the welcome. This used to lay a whole viewport of empty space
      // below the last message so a fresh start line could reach the top, which
      // meant the first thing a parent saw on tapping DiGi was a blank screen.
      // The hero is the top of this column now, so landing at the top IS the
      // greeting, and no manufactured space is needed to get there.
      openedRef.current = true
      stickRef.current = false
      el.scrollTop = 0
      return
    }
    openedRef.current = true
    if (wantOpenScroll.current) {
      const fresh = freshRef.current
      if (fresh) {
        wantOpenScroll.current = false
        stickRef.current = false
        const top = el.scrollTop + (fresh.getBoundingClientRect().top - el.getBoundingClientRect().top) - PIN_PAD
        selfScroll.current = top
        el.scrollTop = top
        return
      }
    }
    if (pinRef.current) { pinToTop(); return }
    if (stickRef.current) { selfScroll.current = el.scrollHeight; el.scrollTop = el.scrollHeight }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, reflectionQuestion, tailSpace])

  // Safety net: a tap that navigates away while a textarea is still
  // focused can skip the blur handler, which would leave the tab bar
  // hidden on the next page. Always clear it on unmount.
  useEffect(() => () => { document.body.classList.remove('gc-input-focused') }, [])

  // The answer when there is no answer.
  //
  // CLAUDE.md non-negotiable 1: DiGi always returns a calibrated pathway. An
  // error box is a dead end, which is the single thing that rule forbids, and
  // "try again" is a dead end wearing a suggestion's clothes. So when both
  // attempts fail, DiGi still says something true and usable.
  //
  // Written to be honest rather than clever. It does not pretend to have
  // understood the question, because it did not, and a fallback that guesses at
  // advice for a message it never read would be worse than silence. What it can
  // do is the thing that holds for almost every screen moment, and point at the
  // scripts, which are real answers sitting in the product already.
  function showFallback(asked: string) {
    const known = asked.trim().length > 0
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: [
        'I could not get my thinking together just then, and I would rather say so than give you something half made.',
        known ? 'Your message is still in the box, so send it again whenever you like and I will have another go.' : 'Ask me again whenever you like.',
        '',
        'While you are here, the one thing that holds for nearly every screen moment: the time to talk about it is never while the screen is still on. Wait for the calm part of the day, then agree together what happens next time. A rule set during a meltdown never survives the week.',
        '',
        'If you want something concrete right now, the scripts have a line for most of these moments, and they are written to be said out loud.',
      ].join('\n'),
    }])
  }

  async function sendMessage(text?: string, deviceOverride?: string, opts?: { incident?: string }) {
    const typed = text ?? input
    // A photo can go on its own: the route supplies the question.
    const sendingPhoto = text ? null : photo
    if ((!typed.trim() && !sendingPhoto) || loading) return

    // A new question silences the last answer and closes the microphone. It
    // counts as asked by voice only when the parent's own words came in that
    // way; a chip tap is never a spoken question.
    stopReading(); setSpeakingText(null)
    if (listening) dictationRef.current?.stop()
    // Hands free sends the spoken words itself, so it says so (voiceSendRef).
    const handsFreeSend = voiceSendRef.current
    const spokeIt = (!text || handsFreeSend) && askedByVoiceRef.current
    askedByVoiceRef.current = false
    voiceSendRef.current = false
    setMicNote('')

    // Held so a failure can hand the words back.
    //
    // Justin, 2 August, with two screenshots: DiGi timed out and the box was
    // empty. The error said "Your message was not lost, try sending it again"
    // and it was gone from the transcript AND the input, so the only way to try
    // again was to type the whole thing out a second time. His words: "this is
    // where it would annoy, having to type it in again."
    //
    // The promise was the right promise. The code just did not keep it. So the
    // fix is to make it true rather than to soften the wording, because a
    // parent who has just described a hard morning should never be made to
    // describe it twice.
    const priorPrefix = continuingPrefix
    const priorTopic = continuingTopic
    const restoreDraft = () => {
      setInput(typed)
      if (sendingPhoto) setPhoto(sendingPhoto)
      // Only when the parent typed it. A chip carries no prefix, so putting one
      // back would attach a topic they never chose.
      if (!text && priorPrefix) {
        setContinuingPrefix(priorPrefix)
        setContinuingTopic(priorTopic)
      }
    }
    setThinkingFloor(true)
    // 1400ms: long enough to read one line of what DiGi is doing, short enough
    // that it never feels like it is stalling on an answer it already has.
    window.setTimeout(() => setThinkingFloor(false), 1400)
    // Words spoken hands free are the parent's own, like typed ones, so a
    // continuing tag (a script, or what is hard right now) still frames them.
    const messageText = text && !handsFreeSend ? typed : continuingPrefix ? `${continuingPrefix}${typed}` : typed

    // A new message means the conversation is still going, so any reflection
    // that was waiting to appear stands down and defers to the next real pause.
    if (!reflectionDone) setReflectionQuestion(null)
    // A fresh question clears any flag box left open on the previous answer.
    setFlagOpen(false); setFlagSent(false); setFlagNote('')

    // Sending lifts the new question to the top of the view, not the bottom, so
    // the answer reads from the question down, the Good Inside feel. A full
    // viewport of trailing space guarantees the question can reach the very top
    // even before the answer has filled in beneath it.
    stickRef.current = false
    pinRef.current = true
    if (scrollRef.current) setTailSpace(scrollRef.current.clientHeight)
    setMessages(prev => [...prev, { role: 'user', content: messageText, photo: sendingPhoto?.preview }])
    setInput('')
    setPhoto(null)
    setContinuingPrefix(null)
    setContinuingTopic(null)
    setLoading(true)
    setError('')

    // The reply streams in as plain text. The reflective question travels in
    // the same stream after a --- marker line and is split out client side.
    const REFLECTION_MARKER = /\n\s*---\s*\n/
    let replyStarted = false

    // One quiet second go, then stop.
    //
    // Justin: "How can we make sure it answers these questions". The parent
    // should not be the retry mechanism. Most failures here are transient and
    // die on a second attempt, and the first real numbers say the normal reply
    // is about four seconds, so a retry is affordable in a way it would not be
    // if DiGi were genuinely slow.
    //
    // ONE retry, not a loop. A second failure means something real is wrong,
    // and hammering a struggling system is how a slow minute becomes a broken
    // one. Only ever retried when NOTHING reached the screen: once a reply has
    // started it is a real partial answer, and replacing it would take words
    // away from a parent who is already reading them.
    async function attempt(): Promise<'ok' | 'retry' | 'stop'> {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 65_000)
      const res = await fetch('/api/digi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // child_id so everything DiGi files, memory, concerns, questions, lands
        // against the child the parent actually has open rather than the
        // primary one. Read at send time from the URL, see lib/children/current.
        body: JSON.stringify({
          message: messageText,
          device_key: deviceOverride ?? deviceKey,
          child_id: currentChildId(),
          ...(sendingPhoto ? { image: { media_type: sendingPhoto.media_type, data: sendingPhoto.data } } : {}),
          ...(opts?.incident ? { incident: opts.incident } : {}),
        }),
        signal: controller.signal,
      })

      if (!res.ok) {
        clearTimeout(timeout)
        const data = await res.json().catch(() => ({} as { error?: string }))
        // The daily limit is a decision, not a wobble, and asking again will
        // get the same answer. Same for anything else in the 400s: the request
        // was understood and refused. Only a server side fault is worth a
        // second go.
        if (res.status >= 500) return 'retry'
        if (res.status === 429 && (data as { fairUse?: boolean }).fairUse) {
          // A member at the hidden fair use ceiling (migration 426). They
          // already have everything, so there is nothing to sell: just when
          // DiGi is back, and where to go if a child is not safe right now.
          setError('You and DiGi have covered a lot today, so DiGi is resting until tomorrow. Your words are kept. If a child is not safe right now, call 999.')
        } else if (res.status === 429) {
          // The number comes back with the refusal, so this sentence agrees
          // with whatever the limit actually is rather than with what it was
          // when the sentence was written.
          const limit = Number((data as { limit?: number }).limit) || dailyLimit
          setError(`DiGi has helped all it can today, that is your ${limit} free ${limit === 1 ? 'chat' : 'chats'}. It refreshes tomorrow, or go unlimited any time.`)
        } else if (res.status === 402) {
          // Past the free days with no membership: the school pass's ten are
          // used, or there is no pass (27 November 2026).
          const pass = Number((data as { schoolPassLimit?: number }).schoolPassLimit) || 10
          setError(`That is your ${pass} free DiGi chats from your school. A membership keeps DiGi with you every day.`)
        } else {
          setError(data.error ?? 'Something went wrong. Please try again.')
        }
        setMessages(prev => prev.slice(0, -1))
        // Including the daily limit. They cannot send it now, but the words are
        // still theirs, and they are still there tomorrow or the moment they go
        // unlimited.
        restoreDraft()
        return 'stop'
      }

      if (!res.body) throw new Error('No response stream')

      // The image gate stopped this photo (lib/digi/image-input.ts). Take it
      // off the screen too, so the chat does not go on showing an image the
      // reply has just asked the parent not to keep.
      if (res.headers.get('X-Digi-Image-Gate') === 'stop') {
        setMessages(prev => prev.map((m, idx) => idx === prev.length - 1 && m.role === 'user' ? { ...m, photo: undefined } : m))
      }

      const usedToday = Number(res.headers.get('X-Messages-Used-Today'))
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let fullText = ''

      const showReply = (content: string) => {
        if (!replyStarted) {
          replyStarted = true
          setStreamingReply(true)
          setMessages(prev => [...prev, { role: 'assistant', content }])
        } else {
          setMessages(prev => {
            const next = [...prev]
            next[next.length - 1] = { role: 'assistant', content }
            return next
          })
        }
      }

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullText += decoder.decode(value, { stream: true })
        // Hide a partially streamed marker line so it never flashes on screen
        const visible = fullText.split(REFLECTION_MARKER)[0].replace(/\n\s*-{1,3}\s*$/, '')
        if (visible.trim()) showReply(visible)
      }
      fullText += decoder.decode()
      clearTimeout(timeout)

      const parts = fullText.split(REFLECTION_MARKER)
      const mainResponse = parts[0]?.trim() ?? fullText.trim()
      // A real reflection always ends with a question mark. If the reply ran
      // long and the reflection came through truncated, drop it rather than
      // show a half sentence ("...or does he pr").
      const rawReflective = parts[1]?.trim() || null
      const reflective = rawReflective && rawReflective.endsWith('?') ? rawReflective : null

      // An empty reply is not a timeout, whatever the old copy said. It arrives
      // fast and says nothing, and it is worth a second go precisely because it
      // costs so little.
      if (!mainResponse) return 'retry'

      showReply(mainResponse)
      // Spoken only once the whole reply is in, and only when the parent asked
      // for it: the setting, or a question they spoke.
      if (readOnRef.current || spokeIt) {
        if (readAloud(mainResponse, () => setSpeakingText(prev => (prev === mainResponse ? null : prev)))) {
          setSpeakingText(mainResponse)
        }
      }
      // The safety floor's fixed words are not a chat and are never counted.
      if (res.headers.get('X-Digi-Safety-Floor') !== '1') {
        setDailyCount(Number.isFinite(usedToday) && usedToday > 0 ? usedToday : dailyCount + 1)
      }
      // The answer has landed. Re-assert the question at the top, trim the
      // trailing space to a viewport, then release the pin so the parent can
      // read and scroll freely. The trim leaves the pinned position valid, so
      // the question does not slip down even on a tall screen.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        pinToTop()
        refitTail()
        pinRef.current = false
      }))
      // Hold the reflective question back and only let it surface once the
      // parent has paused, so it never interrupts a live back and forth.
      // The reflective question no longer appears in the thread. The route
      // stores the day's question and Home asks it once, so a parent answers
      // it at the evening check in rather than under a wall of text (Justin,
      // 13 September 2026, on the recommendations). `reflective` is parsed
      // so the visible reply never carries the separator.
      void reflective
      return 'ok'
    }

    try {
      let outcome = await attempt()

      // The second go, and only when the screen is still blank. A partial reply
      // is a real answer and must not be thrown away to try for a better one.
      if (outcome === 'retry' && !replyStarted) {
        outcome = await attempt()
      }

      if (outcome === 'retry') {
        // Both attempts failed. CLAUDE.md non-negotiable 1: DiGi always returns
        // a calibrated pathway. An error box is a dead end, which is the one
        // thing that rule forbids, so DiGi still answers. Thinner than usual
        // and honest about being thinner, but never nothing.
        //
        // The message stays in the box as well, so the parent can send it again
        // the moment they want to, without typing it twice.
        setMessages(prev => prev.slice(0, -1))
        restoreDraft()
        setError('')
        showFallback(messageText)
      }
    } catch {
      if (!replyStarted) {
        setMessages(prev => prev.slice(0, -1))
        restoreDraft()
        showFallback(messageText)
      }
      // A reply that started and then dropped is kept exactly as it arrived.
    } finally {
      setLoading(false)
      setStreamingReply(false)

      // THE PATHWAY TICK.
      //
      // Justin, 8 August 2026: "[the] last step is to ask digi a question but i
      // did this and did not update the green tick and say done."
      //
      // Nothing was wrong with the data. The question landed in digi_questions
      // at 07:19 UTC and getTodayLoop counts exactly that. What did not happen
      // was the dashboard being asked again.
      //
      // /dashboard is a server component, and its rendered payload sits in the
      // client router cache. Going back to it, by the "Today" link or
      // by the back gesture, restores that payload rather than re-rendering it,
      // so the parent is shown the version of the page from before they asked
      // anything. Instant, and a day out of date.
      //
      // router.refresh clears that cache, so the tick is green when they get
      // back. In the finally block, because a reply that failed halfway may
      // still have written the row, and a wasted refresh costs nothing next to
      // a step a parent completed and was told they had not.
      try { router.refresh() } catch { /* nothing to refresh, no harm */ }
    }
  }

  async function submitFlag() {
    if (!flagNote.trim() || flagSending) return
    const last = messages[messages.length - 1]
    const lastQuestion = [...messages].reverse().find(m => m.role === 'user')
    setFlagSending(true)
    try {
      await fetch('/api/digi/flag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: lastQuestion?.content ?? null,
          answer: last?.role === 'assistant' ? last.content : null,
          note: flagNote.trim(),
        }),
      })
      setFlagSent(true)
      setFlagOpen(false)
      setFlagNote('')
    } catch {
      // fail quietly, never block the parent
    } finally {
      setFlagSending(false)
    }
  }

  async function submitReflection() {
    if (!reflectionQuestion || !reflectionInput.trim()) return
    setReflectionSaving(true)
    try {
      const res = await fetch('/api/digi/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: reflectionQuestion,
          response: reflectionInput.trim(),
          // Filed against the child the parent has open, like every other
          // DiGi write.
          child_id: currentChildId(),
        }),
      })
      const data = await res.json().catch(() => null)
      setReflectionInsight(typeof data?.insight === 'string' && data.insight.trim() ? data.insight.trim() : null)
      setReflectionDone(true)
      setReflectionToast(true)
      setReflectionQuestion(null)
    } catch {
      // fail silently — not critical
    } finally {
      setReflectionSaving(false)
    }
  }

  async function dismissReflection() {
    if (!reflectionQuestion) return
    // Save with no response (so it doesn't resurface)
    await fetch('/api/digi/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: reflectionQuestion, response: '', child_id: currentChildId() }),
    }).catch(() => null)
    setReflectionQuestion(null)
    setReflectionDone(true)
  }

  const atLimit = dailyLimit != null && dailyCount >= dailyLimit

  return (
    // ── THE BOX TO TYPE IN IS ALWAYS ON SCREEN (25 September 2026) ──────────
    //
    // Justin, with a screenshot: "should be able to free type a message in."
    // The chat used to be a fixed calc(100dvh - 80px) tall, which guessed that
    // nothing sat above it. The child badges do, and once they grew to a round
    // avatar with the name underneath they pushed the compose box down behind
    // the tab bar, where only a ghost of "Type your question" showed through.
    //
    // No guessing now. The digi-chat class tells the dashboard shell (see
    // globals.css) to become exactly one screen tall and hand this box
    // whatever is left under the badges and above the tabs, so it fits
    // however many children, banners or bars sit above it.
    <div className="digi-chat" style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, width: '100%', maxWidth: '700px', margin: '0 auto' }}>

      {/* Header. Wraps on a phone: the eyebrow, the avatar and the way back
          do not fit one row at 390, and the eyebrow was breaking one word per
          line beside the star (Justin's screenshot, 6 September 2026). */}
      {/* The top padding carries the phone's own safe area. Installed to the
          home screen the page starts under the status bar, and the eyebrow was
          sitting behind the clock (Justin's screenshot, 12 September 2026). */}
      {/* One row on a phone again (25 September 2026). The way back used to
          wrap onto a line of its own, which with the child badges above left
          the chat a sliver of screen. The eyebrow drops to the small mono size
          and the way back to the small pill, and both fit a 390 row. */}
      <div style={{ padding: '10px 20px', paddingTop: 'calc(10px + env(safe-area-inset-top, 0px))', borderBottom: 'var(--edge)', background: 'var(--white)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: '1 1 150px' }}>
            <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <DigiAvatar size={36} mood="wave" />
            </div>
            {/* minWidth 0 so the text block can be narrower than its words and
                wrap them, instead of nowrap pushing the line off both edges.
                The one word per line break of 6 September was the block having
                no room at all; flex 1 gives it the row. */}
            <div style={{ minWidth: 0 }}>
              {/* Whose thread this is. The thread is per child and remounts by
                  child id, but the chat itself never said the name, so a
                  parent of two could be answering about the wrong one. */}
              <p className="eyebrow" style={{ marginBottom: '1px', fontSize: 'var(--text-xs)' }}>
                {childName ? `${childName}${stageId ? ` · Stage ${stageId}` : ''}` : 'Your evidence led guide'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h1 style={{ fontSize: 'var(--text-md)', marginBottom: '0', lineHeight: 1 }}>DiGi</h1>
                {/* Read aloud: off until the parent turns it on, remembered on
                    this phone. A question they speak is answered aloud either
                    way. Beside the name so the header stays one row at 390. */}
                <button
                  type="button"
                  onClick={toggleReadAloud}
                  aria-pressed={readOn}
                  aria-label={readOn ? 'Reading answers aloud. Tap to turn off' : 'Read answers aloud'}
                  title={readOn ? 'DiGi reads each answer aloud. Tap to turn off.' : 'Have DiGi read its answers aloud'}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-xs)',
                    color: 'var(--ink)', cursor: 'pointer', lineHeight: 1,
                    background: readOn ? 'var(--terracotta)' : 'var(--white)', border: 'var(--edge)',
                    borderRadius: 'var(--radius-pill)', padding: '3px 9px', whiteSpace: 'nowrap',
                  }}
                >
                  <span aria-hidden>{readOn ? '🔊' : '🔈'}</span>{readOn ? 'On' : 'Aloud'}
                </button>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
            {/* The way back, always there.
                A question to DiGi is a detour, not a destination. The pathway
                on Home is what decides what to do next, so a parent who has
                just had their answer should never have to hunt for the road
                back to it or reach for the browser's back button. It sits in
                the header rather than under the answer so it is there while
                they are still typing, and while DiGi is still thinking. */}
            <Link
              href="/dashboard"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-sm)',
                color: 'var(--ink)', textDecoration: 'none',
                background: 'var(--cream)', border: 'var(--edge)',
                borderRadius: 'var(--radius-pill)', padding: '5px 11px', whiteSpace: 'nowrap',
              }}
            >
              <span aria-hidden>←</span> Today
            </Link>
            {dailyLimit != null && (
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                {dailyCount}/{dailyLimit} today
              </span>
            )}
            {atLimit && (
              <Link href="/dashboard/upgrade" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--terracotta)', textDecoration: 'none' }}>
                Upgrade for unlimited →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} onScroll={onMessagesScroll} style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 0', background: '#fff' }}>

        {/* The front door, every time the tab is opened, not only on a first
            ever visit. Justin, August: "this is confusing, it should welcome
            and give instructions like the first page does." And Justin,
            1 September: DiGi "can seem a bit cluttered". Both are honoured by
            sizing the welcome to the moment: a family with no conversation
            gets the full hero and its instructions, and a family returning to
            a thread gets one warm line, because for them the greeting's job
            is done in a breath and the conversation is what they came for. */}
        {messages.length === 0 ? (
          <div style={{ margin: '-20px -20px 18px' }}>
            <DigiHero
              title={<>Let&apos;s make today a little easier.</>}
              subtitle="I am trained on the research and I get more useful the more you tell me. What is on your mind?"
              curved={false}
              compact
              // The star is already in the header one line up.
              mark={false}
            />
          </div>
        ) : (
          <p style={{
            margin: '0 0 18px', textAlign: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
            color: 'var(--ink-soft)',
          }}>
            Let&apos;s make today a little easier.
          </p>
        )}

        {remembered && (
          <figure style={{
            margin: '0 0 18px', padding: '12px 14px',
            background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
          }}>
            <figcaption className="eyebrow" style={{ marginBottom: '6px', fontSize: 'var(--text-xs)' }}>What I remember</figcaption>
            <blockquote style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5 }}>
              {remembered}
            </blockquote>
          </figure>
        )}

        {messages.length === 0 && (
          <div style={{ paddingTop: '4px' }}>
            {/* LESS GOING ON (25 September 2026). Justin: "needs less
                suggestions as a bit too much going on." The empty page carried
                a device setup card and three example questions on top of the
                welcome, which left no room for the one thing a parent came to
                do, type. The setup card has gone (the pathway already asks
                about device settings) and two examples are enough to show the
                kind of thing DiGi is for. */}
            <p className="eyebrow" style={{ marginBottom: '10px', fontSize: 'var(--text-sm)' }}>Try asking</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {/* Still two on the empty page: the worry opener, then one
                  stage example. The opener tracks what the parent says on
                  their daily check in until it is sorted. */}
              <button
                type="button"
                onClick={startWorries}
                style={{
                  padding: '12px 16px', background: 'var(--cream)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-tile)', textAlign: 'left', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', lineHeight: 1.4,
                }}
              >
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                  Tell DiGi what is hard right now
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>
                  Each worry goes on your daily check in until it is sorted, with one thing to try.
                </span>
              </button>
              {/* "Something happened" (feature B): the bad night entry. One
                  tap opens five plain situations; each sends the line in
                  the parent's words and the server answers with the next
                  ten minutes and the UK routes first, fixed, every time. */}
              <HappenedTile open={happenedOpen} onToggle={() => setHappenedOpen(o => !o)} onPick={h => { setHappenedOpen(false); sendMessage(h.message, undefined, { incident: h.key }) }} />
              {/* "Is this OK?" (feature A): a screenshot of a message, a
                  friend request or a game chat, read with this family's
                  context. The DoorDash "snap your list" pattern: the card
                  opens the photo picker and the camera mark says so. */}
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 16px', background: 'var(--white)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-tile)', textAlign: 'left', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', lineHeight: 1.4,
                }}
              >
                <span style={{ flex: 1 }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                    Is this message OK?
                  </span>
                  <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>
                    Send a screenshot of a chat or friend request. DiGi says what it sees and what to say. Never kept.
                  </span>
                </span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flexShrink: 0, color: 'var(--ink)' }}>
                  <rect x="3" y="5" width="18" height="15" rx="3" /><circle cx="12" cy="12.5" r="3.5" /><path d="M8 5l1.5-2h5L16 5" />
                </svg>
              </button>
              {/* App check before they download (feature C). Starts the
                  sentence for them; DiGi answers from our own app guide. */}
              <button
                type="button"
                onClick={() => { setInput('My child wants '); requestAnimationFrame(() => { const t = textareaRef.current; if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length) } }) }}
                style={{
                  padding: '12px 16px', background: 'var(--white)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-tile)', textAlign: 'left', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', lineHeight: 1.4,
                }}
              >
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                  Before they download an app
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>
                  Roblox, TikTok, Discord. The real risks at their age, the settings, and a plan in steps.
                </span>
              </button>
              {/* Set it up with me (feature D). Starts the sentence; DiGi
                  answers with the checked steps and the walk link. */}
              <button
                type="button"
                onClick={() => { setInput('Help me set up parental controls on '); requestAnimationFrame(() => { const t = textareaRef.current; if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length) } }) }}
                style={{
                  padding: '12px 16px', background: 'var(--white)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-tile)', textAlign: 'left', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', lineHeight: 1.4,
                }}
              >
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
                  Set up a device with me
                </span>
                <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: 2 }}>
                  iPad, Switch, Xbox, TikTok, the broadband. One step at a time, matched to their age.
                </span>
              </button>
              {stagePrompts.slice(0, 1).map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(prompt)}
                  style={{
                    padding: '12px 16px',
                    background: 'var(--white)',
                    border: 'var(--edge)',
                    borderRadius: 'var(--radius-tile)',
                    fontSize: 'var(--text-md)',
                    color: 'var(--ink-soft)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    lineHeight: 1.4,
                    transition: 'border-color 0.15s',
                    fontFamily: 'var(--font-body)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--terracotta)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--ink)')}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* The earlier conversation, above the new one and shut by default.
            Justin: "hidden up above, not down, so I can return to it if I want,
            but new ones start."

            Deliberately quieter than the live thread: the words, and nothing
            else. Every action link on an old answer (put this in words, back to
            today's pathway, scripts, a lesson) acts on a moment that has passed,
            and seven stale invitations was most of what made arriving here feel
            messy. Reading back what was said is the only thing this is for. */}
        {initialMessages.length > 0 && (
          <div style={{ marginBottom: historyOpen ? 26 : 18 }}>
            <button
              onClick={() => setHistoryOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                background: 'var(--cream)', border: 'var(--edge)',
                borderRadius: 'var(--radius-tile)', padding: '11px 14px', cursor: 'pointer',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                color: 'var(--ink-soft)', textAlign: 'left',
              }}
            >
              <span aria-hidden style={{
                display: 'inline-block', transition: 'transform 160ms ease',
                transform: historyOpen ? 'rotate(90deg)' : 'none',
              }}>›</span>
              {historyOpen ? 'Hide the earlier chat' : 'Earlier chat'}
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-muted)' }}>
                {initialMessages.length} message{initialMessages.length === 1 ? '' : 's'}
              </span>
            </button>

            {historyOpen && (
              <div style={{ marginTop: 14, paddingLeft: 2 }}>
                {initialMessages.map((m, i) => (
                  <div
                    key={`hist-${i}`}
                    style={{
                      display: 'flex',
                      justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                      marginBottom: 12,
                    }}
                  >
                    <div style={{
                      maxWidth: '88%',
                      background: m.role === 'user' ? 'var(--stage-2)' : 'transparent',
                      border: m.role === 'user' ? 'var(--edge)' : 'none',
                      borderRadius: 'var(--radius-btn)', padding: m.role === 'user' ? '9px 13px' : '0 2px',
                      // Dimmer than the live thread on purpose. This is a
                      // record, not the conversation a parent is in.
                      fontSize: 'var(--text-base)', lineHeight: 1.55, color: 'var(--ink-soft)',
                      whiteSpace: 'pre-wrap',
                    }}>
                      {m.role === 'assistant' ? <AnswerBody text={m.content} /> : m.content}
                    </div>
                  </div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0 4px' }}>
                  <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                    New chat below
                  </span>
                  <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
                </div>
              </div>
            )}
          </div>
        )}

        {messages.map((msg, i) => {
          // DiGi speaks as one warm, continuous voice, the way the welcome
          // sheet reads, not a stack of boxed white cards. The whole reply
          // flows inside a single soft butter bubble, its separate thoughts
          // set apart by generous spacing rather than separate boxes. Only the
          // parent's own message wears the solid butter bubble, on the right.
          // A lesson reply still renders as its structured card.
          if (msg.role === 'user') {
            return (
              <div key={i} data-role="user" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '22px' }}>
                <div style={{
                  // Solid ink with white words (--speech), so the parent's
                  // question reads clear at the top with DiGi's answer flowing
                  // beneath it. It was a pale blue pill until 22 December 2026.
                  maxWidth: '84%', background: 'var(--speech)', color: 'var(--speech-ink)',
                  borderRadius: 'var(--radius-card)', padding: '14px 18px',
                  fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', lineHeight: 1.45,
                  fontWeight: 800, whiteSpace: 'pre-wrap',
                }}>
                  {msg.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={msg.photo} alt="The photo you shared" style={{ display: 'block', maxWidth: '100%', maxHeight: 220, borderRadius: 12, marginBottom: msg.content ? 8 : 0 }} />
                  )}
                  {msg.content || (msg.photo ? 'Is this OK?' : '')}
                </div>
              </div>
            )
          }
          // DiGi answers as clean, flowing guidance now, clear instructions a
          // parent can act on, never a boxed lesson with a play button. Each
          // point stays whole (split on blank lines only), its bold lead in
          // carrying the move.
          const paras = msg.content.split(/\n{2,}/).map(s => s.trim()).filter(Boolean)
          if (paras.length === 0) return null
          // A short one liner is just chat. A multi step how to is the kind of
          // thing a child could hear too, so offer to put it in their words.
          const offerChildVersion = i === messages.length - 1 && !streamingReply && paras.length >= 3
          // Send to their phone belongs ONLY under the child's version: the
          // reply to the "put that in simple words" ask. It used to sit beside
          // that ask on every long answer, so a parent could send their own
          // advice, markdown and dashboard links included, to their child's
          // app (Teo, 13 October 2026). Now the child's words come first.
          const isChildVersion = i > 0 && messages[i - 1]?.role === 'user'
            && messages[i - 1].content.startsWith(CHILD_VERSION_ASK)
          return (
            <div key={i} style={{ marginBottom: '26px' }}>
              {/* DiGi's mark and name sit once above the answer, the reference
                  feel: no coloured bubble, just a clear note from a coach. */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }}>
                <div style={{ width: 26, height: 26, flexShrink: 0 }}><DigiAvatar size={26} mood={speakingText === msg.content ? 'speak' : 'idle'} /></div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>DiGi</span>
                {speakingText === msg.content && (
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                    Speaking · tap anywhere to stop
                  </span>
                )}
              </div>
              {/* The answer flows as plain text on white, its separate points set
                  apart by space, each bold lead in carrying the move. */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <AnswerBody text={msg.content} />
                {(offerChildVersion || (isChildVersion && !streamingReply)) && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 3 }}>
                    {!isChildVersion && <button
                      onClick={() => sendMessage(CHILD_VERSION_ASK)}
                      style={{
                        background: '#fff', border: 'var(--edge)', boxShadow: 'var(--lift)',
                        color: 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '9px 14px', cursor: 'pointer',
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                      }}
                    >
                      Put this in words for my child
                    </button>}
                    {/* The last metre. Once DiGi has written the child's
                        version, the parent used to hand their own phone over.
                        One tap lands it inside the child's app, with a gentle
                        push saying a note is waiting. 409 means no app yet, and
                        honesty beats a spinner: the button says so. */}
                    {isChildVersion && <button
                      onClick={() => sendToChildPhone(i, msg.content)}
                      disabled={sentToChild[i] === 'sending' || sentToChild[i] === 'sent'}
                      style={{
                        background: sentToChild[i] === 'sent' ? 'var(--retro-green)' : '#fff',
                        border: 'var(--edge)', boxShadow: 'var(--lift)',
                        color: sentToChild[i] === 'sent' ? '#fff' : 'var(--ink)', borderRadius: 'var(--radius-tile)', padding: '9px 14px',
                        cursor: sentToChild[i] === 'sent' ? 'default' : 'pointer',
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                      }}
                    >
                      {sentToChild[i] === 'sent' ? 'On their phone ✓'
                        : sentToChild[i] === 'sending' ? 'Sending…'
                        : sentToChild[i] === 'noapp' ? 'Their app is not set up yet'
                        : sentToChild[i] === 'failed' ? 'Did not send, try again'
                        : sentToChild[i] === 'parentonly' ? 'This one is for you, not them'
                        : 'Send to their phone'}
                    </button>}
                  </div>
                )}
              </div>
            </div>
          )
        }).flatMap((el, i) => (
          // The fresh start line, dropped in at the point the tab was opened.
          // Nothing is deleted and nothing is hidden: everything above is one
          // scroll away. It only appears when there is history to sit above it.
          i === historyCount && historyCount > 0
            ? [
                <div key="gc-fresh-start" ref={freshRef} style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0 26px' }}>
                  <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                    Earlier chat above
                  </span>
                  <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
                </div>,
                el,
              ]
            : [el]
        ))}
        {historyCount > 0 && messages.length === historyCount && (
          <div ref={freshRef} style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0 20px' }}>
            <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
              Earlier chat above
            </span>
            <span style={{ flex: 1, borderTop: '2px dotted rgba(26,26,46,0.18)' }} />
          </div>
        )}

        {/* Between chats, a quiet drop in: a couple of places that help with what
            they just asked, the Good Inside feel. Only once the answer is settled,
            never mid stream, and easy to ignore, so it never distracts. */}
        {messages.length > 0 && messages[messages.length - 1].role === 'assistant' && !streamingReply && !loading && (() => {
          // What they actually asked, so the scripts link can carry it. Same
          // read as the flag box uses: the last thing the parent typed, not the
          // last thing DiGi said.
          const lastAsk = [...messages].reverse().find(m => m.role === 'user')?.content?.slice(0, 140) ?? ''
          return (
          <div style={{ marginBottom: '26px' }}>
            {/* One row of at most two quiet chips, never a card. Justin,
                1 September 2026: DiGi "can seem a bit cluttered", and the
                block that lived here was most of why: a full butter card
                repeating the pathway link the header already carries, an
                eyebrow, and three chips, rendered after every settled answer.
                What survives is the two suggestions that act on THIS answer:
                the scripts finder carrying the exact question (Justin, 11
                August), and the school chip when, and only when, the question
                was a school one (lib/digi/school-chip.ts owns that judgement).
                The way back to today stays in the header, said once. */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { icon: '❝', label: 'Scripts for moments like this', href: lastAsk ? `/dashboard/scripts?q=${encodeURIComponent(lastAsk)}` : '/dashboard/scripts' },
                ...(schoolChipFor(lastAsk) ? [schoolChipFor(lastAsk)!] : []),
              ].map(r => (
                <Link key={r.href} href={r.href} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
                  padding: '9px 13px', textDecoration: 'none',
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink)',
                }}>
                  <span aria-hidden>{r.icon}</span>{r.label}
                </Link>
              ))}
            </div>

            {/* A NAME WE HAVE NOT MET (21 September 2026).
                Justin asked DiGi about a 9 year old called Olga while the only
                child set up was Timbotee: "we should be clever enough to ask if
                we want to add another child as noticed new name?" So we ask,
                here, once, on their own words rather than on DiGi's, and it is
                an offer they can ignore for ever. lib/digi/new-name.ts holds
                the rules and scripts/check-new-name.mjs holds them still. */}
            {(() => {
              const fresh = newNamesIn(
                messages.filter(m => m.role === 'user').slice(-6).map(m => m.content),
                [...knownNames, ...(childName ? [childName] : [])],
              )
              if (fresh.length === 0) return null
              return (
                <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, minWidth: 0 }}>
                    {fresh.length === 1
                      ? `${fresh[0]} is new to me.`
                      : `${fresh[0]} and ${fresh[1]} are new to me.`}
                  </span>
                  {fresh.map(name => (
                    <Link
                      key={name}
                      href={ADD_CHILD_HREF}
                      onClick={() => holdNewChildName(name)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        background: 'var(--cream)', border: '1.5px dashed var(--terracotta-dark)',
                        borderRadius: 'var(--radius-pill)', padding: '8px 14px', textDecoration: 'none',
                        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)',
                        color: 'var(--ink)', maxWidth: '100%', textAlign: 'left',
                      }}
                    >
                      Add {name}
                    </Link>
                  ))}
                </div>
              )
            })()}

            {/* Flag an answer as off. Quiet by default, a small note box when
                opened, a plain thank you once sent. Never in the way. */}
            <div style={{ marginTop: '14px' }}>
              {flagSent ? (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--ink-muted)' }}>
                  Thank you. We will look at this.
                </div>
              ) : flagOpen ? (
                <div>
                  <textarea
                    value={flagNote}
                    onChange={e => setFlagNote(e.target.value)}
                    placeholder="What was off about this answer? It helps us make DiGi better."
                    rows={2}
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '10px 13px', borderRadius: 'var(--radius-tile)',
                      border: 'var(--edge)', background: 'var(--cream)',
                      fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink)',
                      resize: 'none', outline: 'none', lineHeight: 1.5, marginBottom: '8px',
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = 'var(--terracotta)'; document.body.classList.add('gc-input-focused') }}
                    onBlur={e => { e.currentTarget.style.borderColor = 'var(--ink)'; document.body.classList.remove('gc-input-focused') }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={submitFlag}
                      disabled={flagSending || !flagNote.trim()}
                      style={{
                        background: flagNote.trim() ? 'var(--terracotta)' : 'var(--border)',
                        color: flagNote.trim() ? 'var(--ink)' : 'var(--ink-muted)', border: 'none',
                        borderRadius: '10px', padding: '9px 15px', cursor: flagNote.trim() ? 'pointer' : 'not-allowed',
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)',
                      }}
                    >
                      {flagSending ? 'Sending…' : 'Send'}
                    </button>
                    <button
                      onClick={() => { setFlagOpen(false); setFlagNote('') }}
                      style={{
                        background: 'none', border: 'var(--edge)', borderRadius: '10px', padding: '9px 14px',
                        cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--ink-soft)',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setFlagOpen(true)}
                  style={{
                    background: 'none', border: 'none', padding: 0, cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-light)',
                    textDecoration: 'underline', textUnderlineOffset: '3px',
                  }}
                >
                  Something off with this answer? Tell us
                </button>
              )}
            </div>
          </div>
          )
        })()}

        {loading && (!streamingReply || thinkingFloor) && (
          <div style={{ marginBottom: '26px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }}>
              <div style={{ width: 26, height: 26, flexShrink: 0 }}><DigiAvatar size={26} mood="thinking" /></div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)' }}>DiGi</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <div style={{ display: 'inline-flex', gap: '5px', alignItems: 'center', background: 'var(--cream)', borderRadius: 'var(--radius-pill)', padding: '10px 14px' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: '7px', height: '7px', background: 'var(--ink-light)', borderRadius: '50%', animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
              {/* The true reassurance: DiGi is reading vetted research, not the
                  open web, and every answer clears our safety guardrails. */}
              <ThinkingReassurance />
            </div>
          </div>
        )}

        {error && (
          <div style={{ padding: '12px 16px', background: 'var(--stage-1)', borderRadius: 'var(--radius-tile)', marginBottom: '12px' }}>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.5 }}>{error}</p>
            {error.toLowerCase().includes('upgrade') && (
              <Link href="/dashboard/upgrade" className="btn" style={{ marginTop: '12px', display: 'inline-flex', padding: '10px 20px', fontSize: 'var(--text-base)' }}>
                Unlock unlimited DiGi
              </Link>
            )}
          </div>
        )}


        {reflectionToast && (
          reflectionInsight ? (
            /* DiGi answered. The advice was always written here, four seconds
               before this rendered, and used to be thrown away in favour of a
               receipt. It reads as a reply because that is what it is. */
            <div style={{
              background: 'var(--tint-sage)', border: 'var(--edge)', boxShadow: 'var(--lift)',
              borderRadius: 'var(--radius-btn)', padding: '15px 17px', margin: '4px 0 12px',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: '7px' }}>
                DiGi
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.65, marginBottom: '9px' }}>
                {reflectionInsight}
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Kept, so it shapes what I suggest next and your Sunday round up.
              </p>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '12px 0 8px', marginBottom: 8, transition: 'opacity 0.4s' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-muted)' }}>
                ✓ Saved. My thinking on it will be on your home page
              </p>
            </div>
          )
        )}

        <div ref={tailRef} aria-hidden style={{ height: Math.max(20, tailSpace) }} />
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '10px 20px', borderTop: 'var(--edge)', background: 'var(--white)', flexShrink: 0 }}>
        {/* A quiet strip of example questions that stays under the chat once it
            is under way, so a parent always sees the kind of thing they can ask,
            like how long a child their age should be on a screen. Hidden while
            they are typing or continuing a topic, and gone at the daily limit.
            The empty state keeps its own bigger Try asking list above. */}
        {!atLimit && messages.length > 0 && !input.trim() && !continuingTopic && (faqPrompts?.length ?? 0) > 0 && (
          <div
            // A side scroller on purpose, inside its own box, and it must LOOK
            // like one: with the scrollbar hidden nothing said so, and a chip
            // cut mid word at the right edge read as broken (Justin's
            // screenshot, 12 September 2026). The fade on the right edge is
            // the tell, and the snap lands each chip whole after a flick.
            aria-label="Example questions to ask DiGi"
            style={{
              display: 'flex', gap: '7px', overflowX: 'auto', paddingBottom: '10px',
              margin: '0 -20px', paddingLeft: '20px', paddingRight: '20px', scrollbarWidth: 'none',
              scrollSnapType: 'x proximity',
              maskImage: 'linear-gradient(to right, black calc(100% - 36px), transparent)',
              WebkitMaskImage: 'linear-gradient(to right, black calc(100% - 36px), transparent)',
            }}
          >
            {faqPrompts!.map((q, i) => (
              <button
                key={i}
                type="button"
                onClick={() => sendMessage(q)}
                style={{
                  flexShrink: 0, whiteSpace: 'nowrap', cursor: 'pointer', scrollSnapAlign: 'start',
                  background: 'var(--cream)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-pill)', padding: '8px 14px',
                  fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--ink-soft)',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--terracotta)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--ink)')}
              >
                {q}
              </button>
            ))}
          </div>
        )}
        {atLimit ? (
          <div style={{ textAlign: 'center', padding: '8px 0' }}>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              That is your {dailyLimit} free {dailyLimit === 1 ? 'message' : 'messages'} for today. Come back tomorrow, or join for unlimited DiGi.
            </p>
            <Link href="/dashboard/upgrade" className="btn" style={{ display: 'inline-flex' }}>
              Upgrade for unlimited
            </Link>
            {/* Never behind the limit: the bad night steps are fixed words
                and the server sends them whatever the count says. Only once
                a chat has started, because the empty chat already shows the
                same tile above and two of them would be clutter. */}
            {messages.length > 0 && (
            <div style={{ marginTop: 16, textAlign: 'left' }}>
              <HappenedTile open={happenedOpen} onToggle={() => setHappenedOpen(o => !o)} onPick={h => { setHappenedOpen(false); sendMessage(h.message, undefined, { incident: h.key }) }} />
              <p style={{ margin: '8px 6px 0', textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.4 }}>
                These steps are always open, whatever your plan. In an emergency call 999, or Samaritans on 116 123.
              </p>
            </div>
            )}
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); sendMessage() }} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {continuingTopic && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'var(--stage-2)', border: 'var(--edge)',
                  borderRadius: 'var(--radius-pill)', padding: '5px 12px',
                  fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
                  color: 'var(--ink-soft)', maxWidth: '100%',
                }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Continuing: {continuingTopic}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setContinuingPrefix(null); setContinuingTopic(null) }}
                    aria-label="Stop continuing this topic"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--ink-muted)', fontSize: 'var(--text-base)', lineHeight: 1, flexShrink: 0 }}
                  >
                    ×
                  </button>
                </span>
              </div>
            )}
            {/* The voice row: reminders DiGi has set, each cancellable, and
                the hands free switch. Only there when it has something in it,
                so a browser that cannot listen and a family with no reminders
                see the chat exactly as before. */}
            {(canMic || reminders.length > 0) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', gap: 6, overflowX: 'auto', flex: '1 1 auto', minWidth: 0, scrollbarWidth: 'none' }}>
                  {handsFree ? (
                    <span role="status" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--ink-soft)', whiteSpace: 'nowrap', alignSelf: 'center' }}>
                      {listening ? 'Listening, just talk' : speakingText ? 'DiGi is speaking' : loading ? 'DiGi is thinking' : 'Hands free is on'}
                    </span>
                  ) : reminders.map(r => (
                    <span key={r.id} title={r.repeat_days > 0 ? `${r.body}, every day for ${r.repeat_days + 1} days` : r.body} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0, maxWidth: 240,
                      background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-pill)',
                      padding: '3px 6px 3px 10px', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink)',
                    }}>
                      <span aria-hidden>⏰</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-xs)', whiteSpace: 'nowrap' }}>{reminderWhen(r.remind_at)}</span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.body}</span>
                      <button
                        type="button"
                        onClick={() => cancelReminder(r.id)}
                        aria-label={`Cancel the reminder: ${r.body}`}
                        style={{ background: 'none', border: 'none', padding: '0 4px', cursor: 'pointer', color: 'var(--ink-muted)', fontSize: 'var(--text-base)', lineHeight: 1, flexShrink: 0 }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                {canMic && (
                  <button
                    type="button"
                    onClick={toggleHandsFree}
                    aria-pressed={handsFree}
                    aria-label={handsFree ? 'Hands free is on. Tap to turn off' : 'Hands free: talk and DiGi answers aloud'}
                    title={handsFree ? 'Tap to turn hands free off' : 'Talk to DiGi without touching the screen while this page is open'}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0, marginLeft: 'auto',
                      fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-xs)',
                      color: 'var(--ink)', cursor: 'pointer', lineHeight: 1,
                      background: handsFree ? 'var(--terracotta)' : 'var(--white)', border: 'var(--edge)',
                      borderRadius: 'var(--radius-pill)', padding: '5px 10px', whiteSpace: 'nowrap',
                    }}
                  >
                    <span aria-hidden>🎧</span>{handsFree ? 'Hands free on' : 'Hands free'}
                  </button>
                )}
              </div>
            )}
            {/* The photo waiting to go, with its promise in one line. */}
            {photo && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--white)', border: 'var(--edge)', borderRadius: 16, padding: 8 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.preview} alt="The photo you are about to send" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} />
                <p style={{ margin: 0, flex: 1, fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
                  DiGi reads this for one answer and does not keep it. Add a line about what worries you, or just send.
                </p>
                <button type="button" onClick={() => setPhoto(null)} aria-label="Remove the photo"
                  style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--ink-muted)', fontSize: 'var(--text-xl)', lineHeight: 1 }}>
                  ×
                </button>
              </div>
            )}
            {photoNote && (
              <p role="status" style={{ margin: '0 6px', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>{photoNote}</p>
            )}
            {/* The compose pill: soft rounded field with a butter send tucked
                in the corner, the reference feel in our palette. */}
            <div style={{
              display: 'flex', gap: '8px', alignItems: 'flex-end',
              background: 'var(--cream)', border: 'var(--edge)',
              borderRadius: '26px', padding: '6px 6px 6px 18px',
              transition: 'border-color 0.15s',
            }}>
            <input ref={photoInputRef} type="file" accept="image/*" hidden onChange={e => pickPhoto(e.target.files?.[0])} />
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              disabled={loading}
              aria-label="Attach a photo or screenshot"
              title="Attach a photo or screenshot"
              style={{
                flexShrink: 0, width: 44, height: 44, marginLeft: -12, borderRadius: '50%',
                border: 'none', background: 'transparent', color: 'var(--ink)', cursor: loading ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="15" rx="3" /><circle cx="12" cy="12.5" r="3.5" /><path d="M8 5l1.5-2h5L16 5" />
              </svg>
            </button>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
              placeholder={handsFree ? 'Hands free: just talk, DiGi answers aloud' : listening ? 'Listening, speak now…' : continuingTopic ? 'What is happening, in your own words...' : canMic ? 'Type or tap the mic' : 'Type your question'}
              rows={1}
              style={{
                flex: 1,
                padding: '9px 0',
                border: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-lg)',
                color: 'var(--ink)',
                resize: 'none',
                outline: 'none',
                lineHeight: 1.5,
                maxHeight: '160px',
                overflowY: 'auto',
              }}
              onFocus={e => { const p = e.currentTarget.parentElement; if (p) p.style.borderColor = 'var(--terracotta)'; document.body.classList.add('gc-input-focused') }}
              onBlur={e => { const p = e.currentTarget.parentElement; if (p) p.style.borderColor = 'var(--ink)'; document.body.classList.remove('gc-input-focused') }}
            />
            {/* Talk to DiGi. Only where the browser can listen. The words land
                in the box to check before sending; nothing sends itself. */}
            {canMic && (
              <button
                type="button"
                onClick={toggleMic}
                disabled={loading && !handsFree}
                aria-pressed={listening}
                aria-label={handsFree ? 'Turn hands free off' : listening ? 'Stop listening' : 'Talk to DiGi'}
                title={handsFree ? 'Turn hands free off' : listening ? 'Stop listening' : 'Talk to DiGi'}
                style={{
                  flexShrink: 0, width: 44, height: 44, borderRadius: '50%',
                  border: listening ? 'none' : 'var(--edge)',
                  background: listening ? 'var(--terracotta)' : 'var(--white)',
                  color: 'var(--ink)', cursor: loading ? 'default' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 'var(--text-lg)', lineHeight: 1,
                }}
              >
                {listening ? '■' : '🎙️'}
              </button>
            )}
            <button
              type="submit"
              disabled={loading || (!input.trim() && !photo)}
              aria-label="Send to DiGi"
              style={{
                flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'none',
                background: input.trim() || photo ? 'var(--terracotta)' : 'var(--border)',
                color: 'var(--ink)', cursor: input.trim() || photo ? 'pointer' : 'default',
                boxShadow: input.trim() || photo ? '0 4px 0 var(--terracotta-dark)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--text-xl)', fontWeight: 800, lineHeight: 1,
                transition: 'background 0.15s',
              }}
            >
              ↑
            </button>
            </div>
            {micNote && (
              <p role="status" style={{ margin: '0 6px', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
                {micNote}
              </p>
            )}
          </form>
        )}
        {!atLimit && (
          <p style={{ margin: '7px 6px 0', textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.4 }}>
            DiGi is a guide, not a crisis line, and can make mistakes. In an emergency call 999, or Samaritans on 116 123.
          </p>
        )}
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  )
}
