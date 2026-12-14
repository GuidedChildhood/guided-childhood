import Link from 'next/link'

// ONE SCRIPT, SHOWN IN FULL ON A GUIDE (Justin, 14 December 2026: "yes").
//
// The guides named the scripts and locked them, so a parent who searched for
// the words to say found a list of titles and a button. The search audit of
// 14 December found that is most of why Google had not indexed them: a page
// that withholds its answer reads as a door, and Google's own wording for that
// is "pages generated to funnel visitors".
//
// So each rewritten guide shows one script: the moment, what to say and what
// not to say. That is exactly what the script's public page (/say/<id>) has
// shown to anyone with the link since October, so the line between free and
// paid has not moved. What stays in the app is what stayed there on /say: the
// comeback, the step before, why it works, the check back and the child's note.
//
// Presentation only. The page does the fetch (scripts live in the database,
// non negotiable 6), and renders nothing here when the fetch fails.

export type GuideScriptData = { id: string; title: string; situation: string; sayThis: string; notThis: string }

const LABEL = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' as const, margin: '0 0 8px' }
const WORDS = { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)', lineHeight: 1.45, color: 'var(--ink)', margin: 0, whiteSpace: 'pre-line' as const }

export default function GuideScript({ script, heading }: { script: GuideScriptData; heading: string }) {
  return (
    <section aria-labelledby="the-words" data-guide-script style={{ marginTop: '40px' }}>
      <h2 id="the-words" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 10px' }}>{heading}</h2>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 16px', maxWidth: '64ch' }}>{script.situation}</p>
      <div style={{ background: 'var(--white)', border: '2.5px solid var(--ink)', borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
        <div style={{ padding: 'clamp(18px, 4vw, 24px)', borderBottom: '1.5px solid var(--border)' }}>
          <p style={{ ...LABEL, color: 'var(--terracotta-dark)' }}>Say this</p>
          <p style={WORDS}>{script.sayThis}</p>
        </div>
        <div style={{ padding: 'clamp(18px, 4vw, 24px)', background: 'var(--cream)' }}>
          <p style={{ ...LABEL, color: 'var(--danger)' }}>Not this</p>
          <p style={{ ...WORDS, fontWeight: 600, fontSize: 'var(--text-md)', color: 'var(--ink-soft)' }}>{script.notThis}</p>
        </div>
      </div>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '12px 0 0' }}>
        From the script <Link href={`/say/${script.id}`} data-track="guide-script-open" style={{ color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }}>{script.title}</Link>. Their likely comeback, and your reply to it, are in the app.
      </p>
    </section>
  )
}
