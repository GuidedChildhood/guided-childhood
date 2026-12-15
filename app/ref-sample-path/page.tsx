import SamplePath from '@/components/marketing/SamplePath'

// Layout fixture for the path under a sample lesson (app/(marketing)/try),
// which otherwise needs the database. The titles are the real Key Stage 2
// lessons in their real order, copied on 15 December 2026.
//
// 404s in production via middleware, like every other ref-* page.

export const dynamic = 'force-dynamic'

const KS2 = [
  ['ks2-04-screen-routines', 'Screen routines that work'],
  ['ks2-05-gaming-time-spend', 'Gaming: time, intensity and spend'],
  ['ks2-06-how-algorithms-work', 'How algorithms work'],
  ['ks2-07-privacy-reputation', 'Privacy and digital reputation'],
  ['ks2-08-kind-safe-online', 'Being kind and safe with others online'],
  ['ks2-09-copyright-ownership', 'My work and other people’s work'],
  ['ks2-23-when-a-machine-talks-like-a-friend', 'When a machine talks like a friend'],
  ['ks2-25-stay-the-maker', 'Stay the maker'],
  ['ks2-26-why-thirteen', 'Why thirteen?'],
  ['ks2-35-who-made-this-and-why', 'Who made this, and why?'],
  ['should-people-wear-smart-glasses', 'Should people wear smart glasses?'],
].map(([module_id, title]) => ({ module_id, title }))

export default function RefSamplePath() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100dvh', padding: '24px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <SamplePath stage={KS2} moduleId="ks2-06-how-algorithms-work" />
      </div>
    </div>
  )
}
