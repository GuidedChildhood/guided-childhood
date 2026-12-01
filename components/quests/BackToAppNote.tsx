'use client'

import { useState } from 'react'

// The way back from the Safari print page (Justin, 1 December 2026: "when I
// try to go back from print out it logs me out").
//
// This page is opened by the installed iPhone app in real Safari, because an
// installed app cannot print. Safari does not share the app's login, so the
// old "After school list" link landed on the login screen and read as being
// logged out. Nothing was logged out: the app is still open behind Safari.
//
// A web page cannot reopen an installed app, so the honest button closes this
// tab where Safari allows it, and the line under it names the iPhone's own
// back arrow, which always works.
export default function BackToAppNote() {
  const [stuck, setStuck] = useState(false)
  return (
    <div style={{ marginBottom: 10 }}>
      <button
        type="button"
        onClick={() => { window.close(); window.setTimeout(() => setStuck(true), 400) }}
        style={{
          display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '8px 14px', cursor: 'pointer',
          borderRadius: 'var(--radius-tile)', border: 'var(--edge)', background: 'var(--white)',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--ink)',
        }}
      >
        ← Done, back to the app
      </button>
      <p aria-live="polite" style={{ fontSize: 'var(--text-sm)', color: stuck ? 'var(--ink)' : 'var(--ink-soft)', fontWeight: stuck ? 700 : 400, lineHeight: 1.4, margin: '6px 0 0', maxWidth: 340 }}>
        {stuck
          ? 'Tap the small back arrow at the very top left of your screen. You are still signed in there.'
          : 'You are still signed in to the app. On iPhone, the small back arrow at the very top left takes you there.'}
      </p>
    </div>
  )
}
