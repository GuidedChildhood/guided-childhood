'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import type { PostHog } from 'posthog-js'
import { isTrackedPath, cleanEvent, type STAGE_CHECK_STEPS, type ACCOUNT_ERROR_KINDS } from '@/lib/analytics/posthog-policy'
import { aiSourceOf } from '@/lib/analytics/ai-source'

// PostHog, on the public pages only. What it may see, and why, is
// lib/analytics/posthog-policy.ts; this file only decides when to load it.
//
// Off until NEXT_PUBLIC_POSTHOG_KEY is set. The SDK is a dynamic import that
// runs the first time a public page is open, so the child app and the
// dashboard never download it unless a parent arrived from a public page,
// and then cleanEvent drops everything they do there.
//
// persistence 'memory' is the privacy page's promise in code: no cookie and
// nothing in localStorage, so there is nothing to consent to. The cost is
// that a returning visitor counts as new, which the question we are asking
// (which page sends parents to the stage check) does not need.

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY

let loading: Promise<PostHog> | null = null

function start(): Promise<PostHog> {
  loading ??= import('posthog-js').then(({ default: posthog }) => {
    const host = window.location.host
    posthog.init(KEY!, {
      // First party: /ingest is rewritten to PostHog's EU cloud in next.config.ts.
      api_host: '/ingest',
      ui_host: 'https://eu.posthog.com',
      persistence: 'memory',
      person_profiles: 'never',
      capture_pageview: 'history_change',
      capture_pageleave: 'if_capture_pageview',
      autocapture: false,
      rageclick: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      disable_web_experiments: true,
      disable_external_dependency_loading: true,
      advanced_disable_flags: true,
      before_send: event => cleanEvent(event, host),
      // AI search tagging (19 November 2026). Worked out once, on the first
      // public page of the visit, from the referrer and utm_source, and
      // registered before the first pageview so every event of the visit
      // carries ai_source. Memory persistence means it ends with the tab.
      loaded: ph => {
        const source = aiSourceOf(document.referrer, window.location.search)
        if (!source) return
        ph.register({ ai_source: source })
        ph.capture('ai_referral', { ai_source: source })
      },
    })
    return posthog
  })
  return loading
}

/**
 * Send one of our own named events. Starts PostHog itself when needed,
 * because React runs a page's effects before the layout's, so the stage
 * check's first step would otherwise fire before Analytics had loaded it.
 */
export function track(event: 'stage_check_step', props: { step: (typeof STAGE_CHECK_STEPS)[number] }): void
export function track(event: 'account_created' | 'account_email_saved'): void
export function track(event: 'account_error', props: { kind: (typeof ACCOUNT_ERROR_KINDS)[number] }): void
export function track(event: 'link_click', props: { to?: string; label?: string }): void
export function track(event: 'mini_check_done', props: { app: string }): void
export function track(event: 'phone_plan_offer_seen', props: { from: 'result' | 'free' }): void
export function track(event: 'phone_plan_emailed', props: { from: 'result' | 'free'; consent: boolean }): void
export function track(event: 'phone_plan_downloaded', props: { from: 'result' | 'free' }): void
export function track(event: string, props?: Record<string, unknown>) {
  if (!KEY || !isTrackedPath(window.location.pathname)) return
  // The stage check reports its step from an effect that can run twice for
  // the same step as the page settles (24 November 2026: every visit showed
  // two intro events a third of a second apart, which doubled the top of the
  // funnel). A step is counted once until the step changes.
  if (event === 'stage_check_step') {
    const step = String(props?.step)
    if (step === lastStep) return
    lastStep = step
  }
  start().then(ph => ph.capture(event, props)).catch(() => {})
}

let lastStep: string | null = null

/**
 * Every link click on a public page, and any button that carries a
 * data-track label. One listener on the document, so no page needs wiring:
 * a link reports where it went, and a data-track on it or on an ancestor
 * names which one it was (the homepage has five buttons to the stage check).
 * The link's text is never read. Capture phase, so a link that navigates
 * straight away still reports first; PostHog sends with a beacon on unload.
 */
function onClick(e: MouseEvent) {
  const el = (e.target as Element | null)?.closest?.('a[href], [data-track]')
  if (!el) return
  const label = el.closest<HTMLElement>('[data-track]')?.dataset.track
  const href = el instanceof HTMLAnchorElement ? el.href : undefined
  if (!href && !label) return
  track('link_click', { ...(href ? { to: href } : {}), ...(label ? { label } : {}) })
}

export default function Analytics() {
  const pathname = usePathname()
  useEffect(() => {
    if (!KEY || !isTrackedPath(pathname)) return
    start().catch(() => {})
  }, [pathname])
  useEffect(() => {
    if (!KEY) return
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
