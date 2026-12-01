'use client'

import { useEffect, useState } from 'react'

// The parent's switch for Tell me what is happening (DiGi feature G), one per
// child, on Settings beside the child's details. Off by default. Draws nothing
// at all unless the KID_ASK_BOX config flag is on (the GET says offered), so a
// parent is never shown a switch for a feature that is not live.
//
// The words under it tell the parent exactly what they are turning on, and
// exactly what they will never see, in the same plain terms the child's own
// What my grown up can see note uses.

export default function AskBoxSwitch({ childId, childName }: { childId: string; childName: string }) {
  const [offered, setOffered] = useState(false)
  const [on, setOn] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const who = childName && childName !== 'Your child' ? childName : 'your child'

  useEffect(() => {
    let live = true
    fetch(`/api/children/ask-box?child=${encodeURIComponent(childId)}`)
      .then(r => r.json())
      .then(d => { if (live) { setOffered(d?.offered === true); setOn(d?.on === true) } })
      .catch(() => { /* not offered */ })
    return () => { live = false }
  }, [childId])

  if (!offered) return null

  async function toggle() {
    if (busy) return
    const next = !on
    setOn(next)
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/children/ask-box', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child: childId, on: next }),
      })
      const body = await res.json().catch(() => null)
      if (!res.ok || body?.on !== next) throw new Error('save failed')
    } catch {
      setOn(!next)
      setError('That did not save. Try again in a moment.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ background: 'var(--cream)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '12px 14px', margin: '16px 0 0' }}>
      <button type="button" role="switch" aria-checked={on} onClick={toggle} disabled={busy} data-ask-box-switch
        style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', minHeight: 44, textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: busy ? 'default' : 'pointer', color: 'var(--ink)' }}>
        <span aria-hidden style={{ flexShrink: 0, width: 44, height: 26, borderRadius: 13, position: 'relative', background: on ? 'var(--retro-green)' : 'var(--white)', border: '1.5px solid var(--ink)', transition: 'background 160ms' }}>
          <span style={{ position: 'absolute', top: 2, left: on ? 20 : 2, width: 19, height: 19, borderRadius: '50%', background: on ? 'var(--white)' : 'var(--ink)', transition: 'left 160ms' }} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3 }}>
            Let {who} type a worry in Ask before you tap
          </span>
          <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, marginTop: 2 }}>
            {on
              ? `On. ${who === 'your child' ? 'Your child' : who} can write what is happening in their own words. DiGi only picks which of the six reviewed answers fits; it never writes back to them. Their words are not saved and you will not see them.`
              : 'Off. Turn it on to add a Tell me what is happening box under the six worries. DiGi only picks the reviewed answer that fits. Nothing they type is saved, and you only ever see which worry it was.'}
          </span>
        </span>
      </button>
      {error && <p role="status" style={{ margin: '8px 0 0', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--terracotta-dark)' }}>{error}</p>}
    </div>
  )
}
