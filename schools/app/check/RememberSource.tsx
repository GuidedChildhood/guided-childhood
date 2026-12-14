'use client'

import { useEffect } from 'react'
import { CHECKER_SOURCE_KEY, checkerSource, hasSource, SOURCE_FIELDS } from '@/lib/checker/source'

// Keeps the link's src and utm values for this visit, because opening a
// school's page drops the query (lib/checker/source.ts). First link wins.
// Renders nothing; a blocked sessionStorage just means no source is kept.
export default function RememberSource() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(CHECKER_SOURCE_KEY)) return
      const s = checkerSource(new URLSearchParams(window.location.search))
      if (hasSource(s)) sessionStorage.setItem(CHECKER_SOURCE_KEY, JSON.stringify(s))
    } catch { /* private window: nothing kept */ }
  }, [])
  return null
}

/** Adds the kept values to a form's data before it is sent. */
export function addRememberedSource(fd: FormData) {
  try {
    const kept = JSON.parse(sessionStorage.getItem(CHECKER_SOURCE_KEY) ?? '{}') as Record<string, string>
    for (const k of SOURCE_FIELDS) if (kept[k]) fd.set(k, kept[k])
  } catch { /* nothing kept */ }
}
