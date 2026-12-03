'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import KidTodayList, { type TodayQuest } from '@/components/kid/KidTodayList'
import { bandForQuest } from '@/lib/quests/job-time'
import { jobIconFor } from '@/lib/quests/job-icon'
import HappyIcon from '@/components/kid/HappyIcon'
import KidSwapSheet from './KidSwapSheet'
import HappyNews, { type HappyNewsItem, type CharacterKey } from '@/components/celebrate/HappyNews'
import { playKidSound } from '@/lib/sound/kidSounds'
import { buddyFor } from '@/lib/kid/buddy'
import { STAR_MINUTES } from '@/lib/quests/templates'
import { assessJobLoad } from '@/lib/quests/job-load'
import { HAPPY } from '@/components/kid/HappyNewsBits'
import KidWaitingAsks, { type WaitingAsk } from '@/components/kid/KidWaitingAsks'

// The jobs page's client half: the real KidTodayList (the exact component the
// home screen used to render, in its jobs only shape), wired to the same tick
// endpoint with the same optimistic flow and the same celebrations. Nothing
// here is a copy of markup; the one list component keeps one behaviour.

export default function KidJobsScreen({
  token, childName, buddy, stageId, ageBand = null, quests, todayTicks, giftStarsOwed,
  waiting = [],
}: {
  token: string
  childName: string
  buddy: string | null
  stageId: number
  /** The child's band, so the list can read the healthy job load for their age. */
  ageBand?: string | null
  quests: TodayQuest[]
  todayTicks: { quest_id: string; status: string }[]
  giftStarsOwed: number
  /**
   * The child's own asks still sitting with their grown up: pitched job ideas
   * and a live screen time ask. This is exactly what the Quests badge counts,
   * and this page is where that badge lands, so it has to be visible here or
   * the number is a lie. See components/kid/KidWaitingAsks.
   */
  waiting?: WaitingAsk[]
}) {
  const [ticks, setTicks] = useState<Record<string, string>>(
    Object.fromEntries(todayTicks.map(t => [t.quest_id, t.status]))
  )
  const [burst, setBurst] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [happyNews, setHappyNews] = useState<HappyNewsItem | null>(null)
  const [swapFor, setSwapFor] = useState<TodayQuest | null>(null)
  const who = buddyFor(buddy)

  // Guided by age, on the child's side.
  //
  // Justin, 5 September 2026: parents "need to be able to add several jobs,
  // guided on the kid, too many, then ask them to pick today's tasks." The
  // parent side already says a gentle word at five. The child's side showed
  // every due job as one wall, and a child who opens the app to a wall does
  // fewer, not more (lib/quests/job-load.ts has the science and the sweet spot
  // per age). So Today holds the age's healthy number and the rest fold under
  // "If you fancy more", each one a tap from joining Today.
  //
  // What always stays in Today: a job the child has already ticked (a done
  // thing cannot hide), and a job that gates screens (it is the deal, not an
  // optional extra). Nothing about the jobs themselves changes: stars, ticks
  // and approval are exactly as before. The fold is how the list is read.
  const [promoted, setPromoted] = useState<Set<string>>(new Set())
  const maxToday = assessJobLoad(ageBand, quests.map(q => ({ title: q.title, stars: q.stars }))).maxJobs
  // And a job whose time of day is NOW (3 December 2026): in the morning the
  // morning jobs are today's first business, so they cannot be the ones that
  // fold away under "if you fancy more" while five after school jobs show.
  // London time, so the server and the phone agree on which part of the day it is.
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: 'numeric', hour12: false }).format(new Date()))
  const nowBand = hour < 12 ? 'morning' : hour < 18 ? 'after_school' : 'evening'
  const pinned = quests.filter(q => ticks[q.id] || q.blocks_screens || promoted.has(q.id) || bandForQuest(q) === nowBand)
  const room = Math.max(0, maxToday - pinned.length)
  const filler = quests.filter(q => !pinned.includes(q)).slice(0, room)
  const todayQuests = quests.length > maxToday ? quests.filter(q => pinned.includes(q) || filler.includes(q)) : quests
  const moreQuests = quests.filter(q => !todayQuests.includes(q))

  // The same tick flow as the home screen: optimistic to pending, a burst and
  // a friendly face, the server reconciling underneath.
  async function toggle(quest: TodayQuest) {
    const current = ticks[quest.id]
    if (current === 'approved') return
    // Only a waiting tick is taken back. A "not yet" (rejected) from the grown
    // up ticks again, and the tick route revives that row to pending rather
    // than inserting (audit, 13 October 2026).
    const untick = current === 'pending'
    setTicks(prev => {
      const next = { ...prev }
      if (untick) delete next[quest.id]
      else next[quest.id] = 'pending'
      return next
    })
    if (!untick) {
      setBurst(quest.id)
      setTimeout(() => setBurst(null), 900)
      playKidSound('star')
      const cast: CharacterKey[] = ['orbit', 'nova', 'digi']
      setHappyNews({
        character: cast[quest.title.length % cast.length],
        headline: quest.is_family_job ? 'Doing your bit. Thank you!' : `${quest.stars} star${quest.stars === 1 ? '' : 's'} on the way!`,
        sub: quest.is_family_job ? 'Sent to your grown up. A family job is one we all do, no stars needed.' : 'Sent to your grown up. They tap approve and the stars are yours.',
      })
      setToast('Sent to your grown up! ⭐ Stars land when they tap approve.')
      setTimeout(() => setToast(null), 3000)
    }
    try {
      await fetch('/api/quests/tick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, quest_id: quest.id, untick }),
      })
    } catch { /* optimistic state stands, the next load reconciles */ }
  }

  // A grown up's yes landing while this page is open flips Waiting to Done
  // live, the same gentle poll the home screen keeps.
  const seenApprovedRef = useRef<Set<string>>(new Set(todayTicks.filter(t => t.status === 'approved').map(t => t.quest_id)))
  useEffect(() => {
    let live = true
    const poll = async () => {
      try {
        const res = await fetch(`/api/quests/tick?token=${token}`)
        if (!res.ok || !live) return
        const d = await res.json()
        const fresh = d.ticks as Record<string, string> | undefined
        if (!fresh) return
        const justApproved = Object.keys(fresh).find(qid => fresh[qid] === 'approved' && !seenApprovedRef.current.has(qid))
        if (justApproved) {
          Object.keys(fresh).forEach(qid => { if (fresh[qid] === 'approved') seenApprovedRef.current.add(qid) })
          const q = quests.find(x => x.id === justApproved)
          if (q) {
            setHappyNews({
              character: 'digi',
              headline: 'Your grown up said yes! ⭐',
              sub: q.is_family_job
                ? `${q.title} is done. Thank you for doing your bit for the family!`
                : `${q.title} is done. That is ${q.stars * STAR_MINUTES} minutes of screen time earned. Superstar!`,
            })
            playKidSound('star')
          }
        }
        setTicks(fresh)
      } catch { /* offline, the next poll tries again */ }
    }
    const id = setInterval(poll, 12000)
    const onVis = () => { if (!document.hidden) poll() }
    document.addEventListener('visibilitychange', onVis)
    return () => { live = false; clearInterval(id); document.removeEventListener('visibilitychange', onVis) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  return (
    <div style={{
      minHeight: '100dvh',
      // PAPER, NOT A YELLOW FIELD.
      //
      // Justin, 15 September 2026, with this screen: "too much yellow, use
      // design like happy news." It was a full butter ground, which also left
      // the butter tab bar and the butter buttons nothing to stand out from:
      // everything the child is meant to tap was the same colour as the floor.
      // The Happy Newspaper is paper with colour printed on it.
      background: HAPPY.cream,
      padding: '22px 16px calc(96px + env(safe-area-inset-bottom, 0px))', fontFamily: 'var(--font-body)',
    }}>
      {/* The list's tick animations, the same frames the home screen defines.
          Without them a finished row here would simply vanish. */}
      <style>{`
        @keyframes kid-done-leave {
          0% { opacity: 1; transform: scale(1); }
          12% { transform: scale(1.03); }
          75% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: translateY(-10px) scale(0.96); }
        }
        @keyframes kid-pop {
          0% { transform: scale(1); }
          40% { transform: scale(1.25) rotate(-4deg); }
          100% { transform: scale(1); }
        }
      `}</style>
      <HappyNews item={happyNews} onClose={() => setHappyNews(null)} />

      {/* The swap sheet: propose trading this job for a different task. */}
      {swapFor && (
        <KidSwapSheet
          token={token}
          quest={swapFor}
          onClose={() => setSwapFor(null)}
          onSent={msg => {
            setSwapFor(null)
            setToast(msg)
            setTimeout(() => setToast(null), 4200)
          }}
        />
      )}

      {toast && (
        <div style={{
          position: 'fixed', top: 'max(16px, env(safe-area-inset-top))', left: '16px', right: '16px', zIndex: 50,
          display: 'flex', justifyContent: 'center', pointerEvents: 'none',
        }}>
          <div style={{
            background: 'var(--terracotta)', color: 'var(--ink)',
            borderRadius: 'var(--radius-tile)', padding: '12px 18px', maxWidth: '420px',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', textAlign: 'center',
            boxShadow: '0 6px 24px rgba(0,0,0,0.35)',
          }}>
            {toast}
          </div>
        </div>
      )}

      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <Link
          href={`/k/${token}`}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-sm)', fontWeight: 700, letterSpacing: '0.04em',
            // Ink, not ink muted. This link sat on white for as long as
            // --butter did not resolve, where it was already thin at 3.46 to 1.
            // On the butter ground it was always meant to have it drops to
            // 2.07, which is a back button a child cannot see. Ink reads 9.2.
            color: 'var(--ink)', textDecoration: 'none', marginBottom: 16,
          }}
        >
          ← Back
        </Link>

        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.7rem, 7vw, 2.1rem)', letterSpacing: '-0.02em', lineHeight: 1.1, margin: '0 0 6px', color: 'var(--ink)' }}>
          Do these jobs
        </h1>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 18px' }}>
          Tick a job when it is done in real life. Your grown up approves it and the stars are yours.
        </p>

        {/* The asks first, because they are the reason a child tapped a badge
            to get here. A job a grown up has sent is something to DO; an ask
            is something already done and waiting, and burying it under an
            empty list is what made the number look made up. */}
        <KidWaitingAsks asks={waiting} />

        {quests.length === 0 ? (
          <div style={{
            // Sized to what it says. It was a full width slab with 20px of
            // padding and a heading two steps up from its own sentence, so an
            // empty day looked like the biggest thing on the screen.
            background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--lift)', padding: '16px 16px 15px', maxWidth: 420,
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', margin: '0 0 4px', lineHeight: 1.3 }}>
              No jobs today
            </p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 16px' }}>
              {/* A child with asks already waiting must not be told to go and
                  ask, which is what this sentence said to every child however
                  many they had outstanding. The ask cap counts those asks, so
                  the invitation could even be refused a moment later. */}
              {waiting.length > 0
                ? `When your grown up sends one, it lands here. ${waiting.length === 1 ? 'Your ask above is' : `Your ${waiting.length} asks above are`} still with them.`
                : 'When your grown up sends one, it lands here. Until then, you can ask for one yourself.'}
            </p>
            {/* THE ASK, NOT DIRECTIONS TO IT.
                Justin, 15 September 2026: "if first time it should just ask to
                request jobs." This card used to end with "you can pitch your own
                idea from your home screen any time", which tells a child to go
                somewhere else and find something. On a first ever day, when
                there are no jobs at all, this screen IS the moment to ask, so
                the ask is a button on it. */}
            <a
              href={`/k/${token}/suggest`}
              onClick={() => playKidSound('tap')}
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '12px 18px', textDecoration: 'none',
                borderRadius: 'var(--radius-btn)', border: 'var(--edge)',
                background: 'var(--terracotta)', color: 'var(--ink)',
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: 'var(--text-base)', boxShadow: 'var(--lift)',
              }}
            >
              Ask for a job
            </a>
          </div>
        ) : (
          <KidTodayList
            jobsOnly
            childName={childName}
            stageId={stageId}
            buddyName={who.name}
            buddyImg={who.img}
            buddyIsStar={who.key === 'digi'}
            quests={todayQuests}
            ticks={ticks}
            onToggleQuest={q => toggle(q)}
            burstQuestId={burst}
            giftStarsOwed={giftStarsOwed}
            inkSoft="rgba(26,26,46,0.60)"
            onSwapAsk={q => { playKidSound('tap'); setSwapFor(q) }}
            onCelebrate={() => {
              playKidSound('done')
              setHappyNews({
                character: who.key === 'digi' ? 'digi' : (who.key as CharacterKey),
                headline: 'Every job is done! 🎉',
                sub: `The whole list, ${childName}. Back to your five a day…`,
              })
              // Straight back to the next step, no tap needed. Justin, 11
              // August 2026: "Once today's jobs are done can it return
              // straight to next step on homepage."
              //
              // Two halves. The step is ticked FROM HERE, fire and forget
              // (the ask page's own pattern), so the five a day already shows
              // the next step the moment home paints rather than ticking jobs
              // in front of the child a beat after they arrive. Then a short
              // pause so the celebration lands as a celebration, and a full
              // navigation rather than a client push, so home renders fresh
              // from the server exactly as if they had walked back.
              fetch('/api/kid/day', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, step: 'jobs' }),
              }).catch(() => { /* home's own effect ticks it on arrival */ })
              setTimeout(() => { window.location.assign(`/k/${token}`) }, 1800)
            }}
          />
        )}

        {moreQuests.length > 0 && (
          <div style={{
            marginTop: 18, background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--lift)', padding: '16px 16px 14px',
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-lg)', color: 'var(--ink)', margin: '0 0 4px', lineHeight: 1.2 }}>
              If you fancy more
            </p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 12px' }}>
              {todayQuests.length} {todayQuests.length === 1 ? 'job' : 'jobs'} is plenty for one day. These can wait, or tap one to do it today.
            </p>
            {moreQuests.map(q => (
              <div key={q.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: '2px dotted rgba(26,26,46,0.15)' }}>
                <span aria-hidden style={{ lineHeight: 1, flexShrink: 0, display: 'inline-flex' }}><HappyIcon name={jobIconFor(q.emoji, q.title)} size={30} /></span>
                <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
                  {q.title}
                  {/* The space lives outside the nowrap span so the suffix can
                      drop to the next line as one piece at Larger Text. */}
                  {' '}<span style={{ color: 'var(--ink-muted)', fontWeight: 700, whiteSpace: 'nowrap' }}>· {q.is_family_job ? 'family job ❤️' : `${q.stars} ⭐`}</span>
                </span>
                <button
                  onClick={() => { playKidSound('tap'); setPromoted(prev => new Set(prev).add(q.id)) }}
                  style={{
                    flexShrink: 0, background: 'var(--terracotta)', color: 'var(--ink)', border: 'var(--edge)',
                    borderRadius: 'var(--radius-pill)', padding: '8px 13px', cursor: 'pointer', boxShadow: 'var(--lift)',
                    fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-sm)',
                  }}
                >
                  Do it today
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
