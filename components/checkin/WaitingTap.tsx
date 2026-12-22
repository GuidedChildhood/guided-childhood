'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { finishTaps } from '@/lib/checkin/waiting-tap'

/** Finishes a check in tap the parent walked away from. Draws nothing. Not on
 *  the check in itself, where the tap is still being made. */
export default function WaitingTap() {
  const pathname = usePathname()
  const router = useRouter()
  useEffect(() => {
    if (pathname === '/dashboard/checkin') return
    // A beat first, so a save already on its way gets there before this asks.
    const t = setTimeout(() => { finishTaps().then(saved => { if (saved) router.refresh() }) }, 1200)
    return () => clearTimeout(t)
  }, [pathname, router])
  return null
}
