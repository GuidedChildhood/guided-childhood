import HeroPhoto from '@/components/marketing/HeroPhoto'

// WHO WROTE THIS PAGE (Justin, 10 December 2026: "me as founder").
//
// The app safety pages were credited to the company alone, on a topic where
// search engines and parents both weigh who stands behind an answer. The card
// says who that is in the words already on the homepage ("The dad who did the
// homework"), and splits what is sourced (the app's own rules, linked) from
// what is guidance (the settings to choose and what to say). It claims nothing
// the homepage does not: a parent, not a researcher or a clinician.

const PHOTO = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DfAawD3Umi5iqU3oLyR59j3JKD/hf_20260630_110934_b98c5da7-a06d-414d-b320-72540a7cc384.png'

// On a guide (14 December 2026) the same card, with the guide's own split: the
// research is linked just above it, and what to try is a parent's guidance.
// A guide has no maker, so leaving `maker` out is what picks that wording.
export default function AuthorCard({ maker, checked }: { maker?: string; checked: string }) {
  return (
    <aside aria-labelledby="author" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '48px', padding: '20px', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)' }}>
      <div style={{ position: 'relative', flex: '0 0 64px', width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', background: 'var(--cream)' }}>
        <HeroPhoto src={PHOTO} alt="Justin Phillips" sizes="64px" position="center 20%" />
      </div>
      <div>
        <p id="author" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', margin: 0 }}>Justin Phillips</p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '2px 0 10px' }}>Founder, Guided Childhood. Checked {checked}.</p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.65, margin: '0 0 8px' }}>
          I have three children and my wife is a teacher. I am not a researcher or a clinician.{' '}
          {maker
            ? <>Every fact about the app on this page links to where it came from: {maker}&apos;s own pages, the app stores or PEGI. The settings to choose and what to say are my guidance as a parent.</>
            : <>The research on this page links to where it came from, so you can read it yourself. What to try and what to say are my guidance as a parent.</>}
        </p>
        <a href="https://www.linkedin.com/in/justinphillipsuk/" rel="author noopener" target="_blank" style={{ fontSize: 'var(--text-sm)', color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>Justin on LinkedIn</a>
      </div>
    </aside>
  )
}
