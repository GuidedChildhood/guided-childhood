'use client'

import { useEffect, useState } from 'react'
import { canPrintHere } from '@/lib/kid/print-anywhere'
import { canShareFiles, sheetsToPdf } from '@/lib/quests/chart-file'

// Print, and make sure it actually prints.
//
// Justin, 30 November 2026: "make sure preview and print button works", and
// then on 1 December, from the installed app on his iPhone: "Print button
// doesn't work." It did not. window.print() does nothing inside an installed
// iPhone app, and the old fallback opened this same signed in page in a new
// window, which either stayed inside the app (still no dialog) or reached
// Safari with nobody logged in.
//
// So where the dialog cannot open, the button now hands real Safari the login
// free print page (`safariPath`, a short lived signed pass, see
// lib/quests/print-pass.ts) through the x-safari-https link iOS provides for
// exactly this. That page has one Print button to tap. Older iPhones ignore that link, so
// the same tap also shows a Copy link button and says what to do with it:
// a button that might do nothing has to say so.

export default function PrintChartButton({ auto = false, label = 'Print', safariPath = null, shareHint = false }: {
  auto?: boolean; label?: string; safariPath?: string | null
  /** On the Safari print page: say how to print if the dialog does not open by itself. */
  shareHint?: boolean
}) {
  const [handed, setHanded] = useState(false)
  const [copied, setCopied] = useState(false)
  // The chart as a PDF, made in the app, for a phone that cannot print from
  // here (lib/quests/chart-file.ts). 'none' means this phone prints the
  // ordinary way, or cannot share a file, and the older paths below apply.
  const [file, setFile] = useState<File | null>(null)
  const [share, setShare] = useState<'none' | 'making' | 'ready' | 'failed'>('none')

  useEffect(() => {
    if (canPrintHere() || !canShareFiles()) return
    let live = true
    setShare('making')
    const make = async () => {
      // After the fonts, so the file is in Nunito and not a fallback.
      if (document.fonts?.ready) await document.fonts.ready.catch(() => null)
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('.asl-page'))
      if (nodes.length === 0) throw new Error('no sheets')
      return sheetsToPdf(nodes, 'star-chart.pdf')
    }
    make()
      .then(f => { if (live) { setFile(f); setShare('ready') } })
      .catch(() => { if (live) setShare('failed') })
    return () => { live = false }
  }, [])

  useEffect(() => {
    if (!auto) return
    // Inside the installed iPhone app there is no print dialog to ask for, so
    // a tap on Print in the app goes straight on to Safari, which has one,
    // without a second Print button to find first (Justin, 1 December 2026:
    // "when I click print chart it does not print"). If iOS will not follow
    // the link without a tap, the button and its note are still there.
    if (!canPrintHere()) {
      // The share menu needs a tap, so nothing starts by itself where the
      // file is being made: the button below is the way.
      if (canShareFiles()) return
      if (safariPath) {
        setHanded(true)
        window.location.href = `x-safari-https://${window.location.host}${safariPath}`
      }
      return
    }
    // Wait for the fonts, so the sheet prints in Nunito and not a fallback.
    const go = () => window.setTimeout(() => window.print(), 300)
    if (document.fonts?.ready) document.fonts.ready.then(go).catch(go)
    else go()
  }, [auto, safariPath])

  const safariUrl = () => `${window.location.host}${safariPath ?? ''}`

  async function onClick() {
    if (canPrintHere()) { window.print(); return }
    if (share === 'making') return
    if (share === 'ready' && file) {
      try {
        await navigator.share({ files: [file], title: 'Star chart' })
        return
      } catch (e) {
        // Closing the menu is a choice, not a failure.
        if ((e as { name?: string })?.name === 'AbortError') return
        setShare('failed')
      }
    }
    setHanded(true)
    if (safariPath) window.location.href = `x-safari-https://${safariUrl()}`
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://${safariUrl()}`)
      setCopied(true)
    } catch { setCopied(false) }
  }

  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 8, maxWidth: 360 }}>
      <button type="button" onClick={onClick} className="btn btn-gold" style={{ alignSelf: 'flex-start', minHeight: 52, padding: '12px 24px', fontSize: 'var(--text-md)' }}>
        {share === 'making' ? 'Getting it ready' : share === 'ready' ? 'Print or save' : label}
      </button>
      {share === 'ready' && (
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
          Opens your phone&apos;s share menu, here in the app. Choose Print, or Save to Files to print later.
        </span>
      )}
      {shareHint && (
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.4 }}>
          No print window? In Safari, tap the menu beside the address, then Share, then Print.
        </span>
      )}
      {handed && (
        <span role="status" style={{ display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '10px 12px', fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.45 }}>
          {safariPath
            ? 'Safari should open with the chart ready to print. Nothing happened? Copy the link and paste it into Safari. It works for half an hour.'
            : 'This app cannot print by itself. Open guidedchildhood.com in Safari, go to Jobs and star chart, and print from there.'}
          {safariPath && (
            <button type="button" onClick={copy} className="btn btn-outline" style={{ alignSelf: 'flex-start', minHeight: 44, padding: '8px 16px', fontSize: 'var(--text-base)' }}>
              {copied ? 'Link copied' : 'Copy the print link'}
            </button>
          )}
        </span>
      )}
    </span>
  )
}
