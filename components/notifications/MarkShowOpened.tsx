'use client'

import { useEffect } from 'react'
import { NOTIFS_CHANGED_EVENT } from '@/components/dashboard/NotificationsBell'

// Tells the child it has been opened, once the steps are really on a screen.
// From the browser and not from the page's own render, because Next fetches a
// linked page ahead of the tap, and a page nobody has looked at must never
// tell a child that somebody has. For the same reason it waits while the tab
// is hidden, and tries again if the first go does not land.
export default function MarkShowOpened({ id }: { id: string }) {
  useEffect(() => {
    let done = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const mark = async () => {
      if (done || document.hidden) return
      done = true
      try {
        const res = await fetch('/api/notifications/told', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }),
        })
        if (!res.ok) throw new Error('not saved')
        window.dispatchEvent(new Event(NOTIFS_CHANGED_EVENT))
      } catch {
        done = false
        timer = setTimeout(mark, 5000)
      }
    }
    mark()
    document.addEventListener('visibilitychange', mark)
    return () => { done = true; clearTimeout(timer); document.removeEventListener('visibilitychange', mark) }
  }, [id])
  return null
}
