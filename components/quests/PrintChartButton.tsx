'use client'

import { useEffect, useState } from 'react'
import { printOrOpen } from '@/lib/kid/print-anywhere'

// Print, and make sure it actually prints (Justin, 30 November 2026: "make
// sure preview and print button works"). window.print() does nothing inside an
// installed iPhone app, so printOrOpen opens this same page in Safari instead,
// with ?print=1, and `auto` asks for the dialog the moment the page has drawn.

export default function PrintChartButton({ auto = false, label = 'Print' }: { auto?: boolean; label?: string }) {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if (!auto) return
    // Wait for the fonts, so the sheet prints in Nunito and not a fallback.
    const go = () => window.setTimeout(() => window.print(), 300)
    if (document.fonts?.ready) document.fonts.ready.then(go).catch(go)
    else go()
  }, [auto])

  function onClick() {
    const target = `${window.location.pathname}${window.location.search ? `${window.location.search}&` : '?'}print=1`
    if (printOrOpen(target) === 'opened') setOpened(true)
  }

  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
      <button type="button" onClick={onClick} className="btn btn-gold" style={{ minHeight: 52, padding: '12px 24px', fontSize: 'var(--text-md)' }}>
        {label}
      </button>
      {opened && <span role="status" style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>Opened in Safari to print.</span>}
    </span>
  )
}
