'use client'

import { useEffect, useState } from 'react'
import DigiAskLink from '@/components/digi/DigiAskLink'
import { yearLabel, type ClassWeek } from '@/lib/school/class-week'

// THIS WEEK AT SCHOOL (the RSHE scheme that goes home, migration 410).
//
// The school taught it, so the parent hears it the same week, in the lesson's
// own words: what the class learned and one question that hands the child the
// teaching role ("Can you teach me...?"). A child who explains a thing keeps
// it, and the parent did not have to know the topic first.
//
// One lesson, never a list. Shown only after the class had it, never ahead.
// Dismissed per lesson on this device, because a parent who has asked the
// question has no use for the card again.

export default function ClassWeekCard({ week, childName }: { week: ClassWeek; childName: string | null }) {
  const key = `gc-class-week-${week.moduleId}-${week.deliveredOn}`
  const [hidden, setHidden] = useState(true)
  useEffect(() => {
    try { setHidden(window.localStorage.getItem(key) === '1') } catch { setHidden(false) }
  }, [key])
  if (hidden) return null

  function dismiss() {
    try { window.localStorage.setItem(key, '1') } catch { /* private mode, back next load */ }
    setHidden(true)
  }

  const who = childName ? `${childName}'s class` : yearLabel(week.year)

  return (
    <section aria-label="This week at school" style={{
      background: 'var(--white)', border: 'var(--edge)', borderRadius: 'var(--radius-card)',
      padding: '18px 20px', marginBottom: 18, position: 'relative', boxShadow: 'var(--lift)',
    }}>
      <button className="tap-target" type="button" onClick={dismiss} aria-label="Done with this one" style={{
        position: 'absolute', top: 12, right: 12, width: 30, height: 30, borderRadius: '50%',
        border: 'var(--edge)', background: 'var(--cream)', color: 'var(--ink-muted)',
        fontSize: 'var(--text-base)', lineHeight: 1, cursor: 'pointer',
      }}>×</button>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 5, paddingRight: 34 }}>
        {yearLabel(week.year)} at school this week
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-xl)', color: 'var(--ink)', lineHeight: 1.2, letterSpacing: '-0.015em', margin: '0 0 8px', paddingRight: 34 }}>
        {who} learned {week.title.charAt(0).toLowerCase() + week.title.slice(1)}
      </h2>
      <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '0 0 12px' }}>
        {week.taught}
      </p>

      <div style={{ background: 'var(--tint-butter)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '11px 13px', marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 4 }}>
          Ask at tea tonight
        </div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.45, margin: 0 }}>
          &ldquo;{week.question}&rdquo;
        </p>
      </div>

      <DigiAskLink
        prompt={`My child's class had the lesson "${week.title}" at school this week. How do I follow it up at home without it feeling like homework?`}
        style={{
          display: 'inline-flex', padding: '11px 17px', textDecoration: 'none',
          background: 'var(--terracotta)', color: 'var(--ink)', borderRadius: 'var(--radius-tile)',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
          boxShadow: '0 3px 0 var(--terracotta-dark)',
        }}
      >
        Ask DiGi how to follow it up
      </DigiAskLink>
    </section>
  )
}
