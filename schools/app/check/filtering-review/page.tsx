import type { Metadata } from 'next'
import Link from 'next/link'
import { PAGE, PAGE_SHELL } from '@gc/shared/page-scale'
import { CHECKER_DISCLAIMER } from '@gc/shared/schools-checker'
import { body, eyebrow } from '../GuideKit'
import FilteringReview from './FilteringReview'

// /check/filtering-review: THE YEARLY FILTERING AND MONITORING REVIEW, AS A
// RECORD A SCHOOL FILLS IN AND PRINTS (3 December 2026,
// plans/week-of-2026-11-30-checklist-gap-help-plan.md, later phases).
//
// Filtering is "not something we do" on the checklist, and it stays that way:
// this page sells nothing and sets nothing up. KCSIE 2026 paragraph 173 asks
// for a review at least once every academic year with a record kept, and the
// research found no provider gives a non technical senior lead a form they
// can finish. So this is the form. Every prompt on it comes from the
// register's own lines (KCSIE-03, DFE-FM-01, DFE-FM-02), which the register
// guard holds to the sources.
//
// NOTHING LEAVES THE BROWSER. It holds staff names, so it is one localStorage
// entry and a print. Open but never indexed: it is a tool reached from a
// school's own checklist, and a search page would need its own facts review.

export const metadata: Metadata = {
  title: 'Filtering and monitoring review record',
  description: 'A free record for the yearly filtering and monitoring review schools are asked to keep. Fill it in, print it, file it.',
  robots: { index: false, follow: false },
}

export default function FilteringReviewPage() {
  return (
    <main className="gc-fr" style={{ minHeight: '100vh', background: 'var(--cream)', padding: PAGE_SHELL }}>
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <p className="no-print" style={{ marginBottom: 'var(--space-4)' }}>
          <Link href="/check" style={{ ...body, color: 'var(--ink)', fontWeight: 700, textDecoration: 'none' }}>‹ The online safety checklist</Link>
        </p>
        <p style={{ ...eyebrow, marginBottom: '10px' }}>Free record to fill in and print</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, ...PAGE.page, color: 'var(--ink)', marginBottom: 'var(--space-3)', textWrap: 'balance' }}>
          Filtering and monitoring review
        </h1>
        <p className="no-print" style={{ ...body, maxWidth: '640px', marginBottom: 'var(--space-3)' }}>
          Keeping children safe in education 2026 asks schools to review how well their filtering and monitoring works at least once every academic year, and to keep a record of the checks. This page is that record. Work through it with your DSL and your IT provider, then print it for your file.
        </p>
        <p className="no-print" style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', maxWidth: '640px', marginBottom: 'var(--space-5)' }}>
          What you type is saved in this browser only and never sent to us. We do not set up, test or supply filtering. Your IT provider does that.
        </p>

        <FilteringReview />

        <p style={{ ...body, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 'var(--space-5)' }}>
          <strong style={{ color: 'var(--ink)' }}>{CHECKER_DISCLAIMER}</strong> The prompts follow Keeping children safe in education 2026 and the DfE filtering and monitoring standards. Read the sources for the full wording.
        </p>
      </div>
    </main>
  )
}
