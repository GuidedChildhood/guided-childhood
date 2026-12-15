import { pageMetadata } from '@/lib/seo/meta'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { SITE_URL } from '@/lib/config/site'
import { JsonLd, faqPage } from '@/lib/seo/json-ld'
import { LandingTop, LandingCta, TickList, Steps, Section, EYEBROW, BODY } from '@/components/marketing/EmailLanding'
import GuideScript from '@/components/guides/GuideScript'
import AuthorCard from '@/components/app-safety/AuthorCard'
import { scriptFor } from '@/lib/content/guide-script'

// THE CHILD'S APP, FOR A PARENT WHO IS NOT SIGNED IN (5 November 2026).
//
// The parent email "Their own app, and stars for getting outside" linked to
// /dashboard/setup#share, which a parent with no account meets as the login
// page. This is the page that link lands on now: what the child sees, what the
// parent sets, how it goes on the home screen, and one door. The account is
// made in the starter pack, which sends them on to the share step of the Setup
// Quest (lib/starter/next.ts). A member signing in goes there directly.
//
// THE FULL ANSWER (15 December 2026). The AI visibility check that day asked
// ChatGPT, Gemini and Perplexity "App where children earn screen time by doing
// jobs" (content/seo/ai-prompts.json, r5) and none named us, although that is
// exactly what this page describes. An answer engine quotes the page that
// answers the question plainly, early and in full, so the page now opens with
// the answer in those words, then the evidence, the ages, what makes it worse,
// one script in full, and the questions as FAQ data, in the shape the guides
// took in PR 1999. Edited in place: the new page freeze runs to 7 January.
//
// Every product line here is something the code does today:
//   stars to minutes at the parent's rate, 5 by default  lib/quests/templates.ts (STAR_MINUTES), lib/quests/time-tiers.ts (starMinutes, migration 225)
//   the weekly cap from the age guide                     lib/quests/star-week.ts (weeklyStarCap), lib/quests/screen-balance.ts
//   stars past the cap wait for the holidays             lib/quests/holiday-bank.ts
//   protected time, and a start inside it is an ask      lib/quests/time-tiers.ts (checkProtectedWindow), app/api/quests/time/start/route.ts
//   the free daily core, spent before stars              lib/quests/time-tiers.ts (coreMinutesDaily)
//   the parent approves each job                         app/api/quests (quest_ticks status approved)
//   no login for the child, the link is the key         app/k/[token]/page.tsx (kid_links token)
//   the paper star chart                                 components/printables/StarChartSheet.tsx, app/k/[token]/print/page.tsx
//   every yes prompts the parent to name what they saw   components/quests/QuestStatusBoard.tsx
//   the fade: ask, watch, trusted, and 16 plus reports   lib/quests/device-time.ts (readTrust), app/api/quests/time/start/route.ts
// The two figures were checked against their primary sources on 15 December
// 2026 (the PR body has the wording). The picture is a real capture of the
// child's page, a made up name and no face.

const NEXT = '/dashboard/setup#share'
const START = `/starter-pack?next=${encodeURIComponent(NEXT)}`
const SIGN_IN = `/login?next=${encodeURIComponent(NEXT)}`

// The one script shown in full, read from the scripts table at build time and
// once a day after, exactly as the guides do. "Asking for more screen time":
// the moment the earned minutes are spent and they want more.
const SCRIPT_ID = '598777d8-cdd9-4eb2-9024-698ecf5fb2e0'
export const revalidate = 86400

const TITLE = 'An app where children earn screen time by doing jobs'
const DESCRIPTION = 'Yes, Guided Childhood. Jobs earn stars, stars become minutes at your rate, 5 a star unless you change it, with a weekly cap and bedtime no stars can buy.'

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/kids-app',
})

// The answer, word for word as the page shows it, so the FAQ data and the
// page can never say two different things.
const ANSWER = 'Yes. Guided Childhood is an app where children earn screen time by doing jobs. Each job you agree earns stars, and stars become minutes of screen time at a rate you set, five minutes a star unless you change it. There is a weekly cap, taken from the screen time guidance for their age, so a busy week cannot turn into hours more. Bedtime, meals and school hours are protected time that no stars can buy, and if your child tries to start a screen inside them it comes to you as an ask rather than a flat no.'
const ANSWER_MORE = 'A small daily allowance can be theirs without doing anything, so the screen is never the only prize. Your child opens their own app from a link on their home screen, with no login and no account, and a child without a device runs the same chart on paper.'

const SEES = [
  { title: 'Today’s jobs', body: 'The jobs you have agreed, with outside and play jobs at the top of the list.' },
  { title: 'Their star bank', body: 'How many stars they have, and how many minutes of screen time those stars are worth.' },
  { title: 'Something to save for', body: 'A goal of their own, like a film night, with a bar that fills as they earn.' },
  { title: 'Short lessons', body: 'Lessons about life online with the Planet Friend they choose, at their own stage.' },
]

const SETS = [
  { title: 'Which jobs, and what each one pays', body: 'You approve every job, including the ones your child suggests, and set its stars.' },
  { title: 'What a star is worth', body: 'Five minutes a star unless you change it. The week is capped by the screen time guidance for their age, and stars earned past it wait for the school holidays.' },
  { title: 'Time no stars can buy', body: 'Bedtime, meals and school hours stay protected. A start inside them comes to you as an ask.' },
  { title: 'A free daily core, if you want one', body: 'Some time that is simply theirs, so the screen is never the only prize.' },
]

const STEPS = [
  { title: 'Make your free account', body: 'Three questions about your child, then an email and a password. No card needed.' },
  { title: 'Open Share the app', body: 'It is a step on your Setup Quest. Your child scans the QR code on their phone or tablet.' },
  { title: 'Add it to the home screen', body: 'On an iPhone or iPad tap Share, then Add to Home Screen. On Android open the menu, then Add to home screen. No app store, no login and no account for them.' },
  { title: 'No device of their own?', body: 'Print the star chart and run the same quest on paper, or let them open it on your phone.' },
]

// Why it works, and when it does not. Both figures are from
// content/packs/2026-08-26-star-system-evidence/rewards-evidence.md and were
// read again on the primary source before this shipped.
const WORKS_Q = 'Does earning screen time make children want screens more?'
const WORKS = [
  'It depends on what the stars are paid for, and how. In a review of 128 studies, Deci, Koestner and Ryan found that an expected reward for something a person already enjoys lowered how much they chose to do it later, and that this was stronger in children than in college students. Rewards for dull tasks were different, because there is little enjoyment there to lose. Specific praise went the other way and raised interest.',
  'So stars work best on the jobs a child would not choose for themselves: the table, the bag for school, the reading practice. For the things they already love, say what you saw. In the app, the moment you agree a job, it reminds you to say what you saw.',
  'Where it goes wrong is the screen used to control behaviour. In 10,048 children aged 12 to 13 in the United States, parents using screens as a reward or a punishment was linked to more screen time, and so were screens at meals and in bedrooms. That study is a snapshot, so it shows a link rather than a cause, and no study has yet tested a capped earning system like this one. The design keeps to what the evidence draws: a cap, protected time, and stars that pay for jobs rather than for good behaviour.',
]
const WORKS_FAQ = WORKS.join(' ')

const AGE_Q = 'How does earning screen time change with age?'
const BY_AGE = [
  { age: '4 to 7', body: 'Keep it on paper or on your phone, with two or three small jobs and a reward that comes the same day. Screens start resting an hour before a typical bedtime for the age, and you can move that to suit your family.' },
  { age: '8 to 10', body: 'Their own app on their home screen, and jobs they suggest for you to agree. Each screen starts as an ask to you unless you change it, and that is where the habit of planning their time starts.' },
  { age: '11 to 13', body: 'As they show they can manage it, you can make a star buy more minutes and let them start a screen themselves while you get a heads up. The deal loosens without going away.' },
  { age: '14 and over', body: 'More of the balance is theirs. From 16, a child you trust to start their own screens is no longer stopped at the day’s guide, and you get a calm note instead. The aim is that they no longer need the app at all.' },
]

const AVOID_Q = 'What makes earned screen time worse?'
const AVOID = [
  { title: 'The screen as the punishment for everything', body: 'Taking minutes away for rudeness turns the screen into the prize everything is measured against. Keep stars for jobs done, and deal with behaviour on its own.' },
  { title: 'A rate that changes when you are tired', body: 'Five minutes a star on Monday and three on Thursday, because it has been a long day, tells a child the deal is a mood. Change the rate on a calm day, and say why.' },
  { title: 'Paying for what they already love', body: 'Stars for an hour outside or a book they cannot put down can make it feel like work. Put those at the top of the list, and praise the thing you saw.' },
  { title: 'No stopping point agreed', body: 'Earned minutes still end, and the ending is where most arguments start. Agree what ends a screen before it starts.' },
]

const SCRIPT_Q = 'What do I say when the minutes are spent and they want more?'

// The short questions, answered from the product. Shown on the page as well
// as in the FAQ data, because structured data the page does not show is
// ignored by search engines.
const QUESTIONS = [
  { q: 'How many minutes is a star worth?', a: 'Five minutes a star unless you change it, and you can set a different rate for each child. Stars start again each Monday, and unused time turns into stickers, so using less is worth something too.' },
  { q: 'Can stars buy screen time at bedtime?', a: 'No stars can buy protected time: bedtime, meals and school hours. If your child tries to start a screen inside one, it comes to you as an ask, and you decide.' },
  { q: 'Does my child need a login or their own phone?', a: 'No login and no account. They open their app from a link you share, on a phone, a tablet or your phone, and the star chart prints for a child with no device at all.' },
  { q: 'Is there free screen time as well?', a: 'Yes, if you want it. A small daily core is theirs without doing anything and is spent before their stars, so the screen is never the only prize.' },
]

const SOURCES = [
  { name: 'Deci, Koestner and Ryan, A meta analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation, Psychological Bulletin, 1999', url: 'https://doi.org/10.1037/0033-2909.125.6.627' },
  { name: 'Nagata and others, Associations between media parenting practices and early adolescent screen use, Pediatric Research, 2024', url: 'https://doi.org/10.1038/s41390-024-03243-y' },
]

const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.6rem, 4.6vw, 2.1rem)', letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--ink)', margin: '0 0 14px' }
const H3: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', lineHeight: 1.35, color: 'var(--ink)', margin: '0 0 4px' }
const P: CSSProperties = { ...BODY, maxWidth: '64ch', marginBottom: 14 }
const WRAP: CSSProperties = { maxWidth: 760, margin: '0 auto', padding: 'clamp(44px, 7vw, 72px) 20px' }
const CARD: CSSProperties = { background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-card)', padding: '16px 18px' }
const LINK: CSSProperties = { color: 'var(--ink)', textDecorationColor: 'var(--terracotta-dark)', textUnderlineOffset: '3px' }

export default async function KidsAppPage() {
  const script = await scriptFor(SCRIPT_ID)
  const faq = [
    { q: 'Is there an app where children earn screen time by doing jobs?', a: `${ANSWER} ${ANSWER_MORE}` },
    { q: WORKS_Q, a: WORKS_FAQ },
    { q: AGE_Q, a: BY_AGE.map(i => `${i.age}: ${i.body}`).join(' ') },
    { q: AVOID_Q, a: AVOID.map(i => `${i.title}. ${i.body}`).join(' ') },
    ...(script ? [{ q: SCRIPT_Q, a: `${script.situation} Say this: ${script.sayThis} Not this: ${script.notThis}` }] : []),
    ...QUESTIONS,
  ]

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100dvh' }}>
      <JsonLd data={[
        faqPage(faq),
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/kids-app`,
          dateModified: '2026-12-15',
          publisher: { '@id': `${SITE_URL}/#organization` },
          citation: SOURCES.map(s => s.url),
        },
      ]} />
      <LandingTop signInHref={SIGN_IN} />

      <section style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(20px, 5vw, 48px) 20px clamp(44px, 7vw, 72px)', display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px, 6vw, 64px)', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ flex: '1 1 340px', maxWidth: 520 }}>
          <p style={{ ...EYEBROW, marginBottom: 12 }}>The star quest</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6.4vw, 3.1rem)', letterSpacing: '-0.03em', lineHeight: 1.06, color: 'var(--ink)', margin: '0 0 18px' }}>
            An app where children earn screen time by doing jobs
          </h1>
          <p style={{ ...BODY, fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', color: 'var(--ink)', marginBottom: 14 }}>
            {ANSWER}
          </p>
          <p style={{ ...BODY, marginBottom: 26 }}>
            {ANSWER_MORE}
          </p>
          <LandingCta
            href={START}
            label="Create your free account"
            signInHref={SIGN_IN}
            note="Free to start, no card. The child’s app is part of membership, and yours to try in the four free days."
          />
        </div>

        {/* A real capture of the child's page, framed as a phone. Made up
            name, no photograph of anybody. */}
        <figure style={{ flex: '0 1 300px', margin: 0, textAlign: 'center' }}>
          <div style={{ width: 'min(300px, 78vw)', margin: '0 auto', borderRadius: 34, padding: 10, background: 'var(--ink)', boxShadow: '0 18px 40px rgba(26,26,46,0.18)' }}>
            <Image
              src="/marketing/kid-page.png"
              alt="The child’s app: their star bank worth 105 minutes, today’s goal, a film night they are saving for, and today’s jobs"
              width={390}
              height={780}
              priority
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 26 }}
            />
          </div>
          <figcaption style={{ ...BODY, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 12 }}>
            The real app, on a child’s phone.
          </figcaption>
        </figure>
      </section>

      <Section eyebrow="On their side" title="What your child sees" tint>
        <TickList items={SEES} />
      </Section>

      <Section eyebrow="On your side" title="What you control">
        <TickList items={SETS} />
      </Section>

      <section aria-labelledby="works" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={WRAP}>
          <p style={{ ...EYEBROW, marginBottom: 10 }}>The evidence</p>
          <h2 id="works" style={H2}>{WORKS_Q}</h2>
          {WORKS.map(p => <p key={p.slice(0, 24)} style={P}>{p}</p>)}
        </div>
      </section>

      <section aria-labelledby="by-age">
        <div style={WRAP}>
          <p style={{ ...EYEBROW, marginBottom: 10 }}>By age</p>
          <h2 id="by-age" style={H2}>{AGE_Q}</h2>
          <p style={P}>A starting point for each age, never a rule. You know your child.</p>
          <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {BY_AGE.map(item => (
              <div key={item.age} style={CARD}>
                <dt style={{ ...EYEBROW, color: 'var(--ink-muted)', margin: '0 0 6px' }}>{item.age}</dt>
                <dd style={{ ...BODY, margin: 0 }}>{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="avoid" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={WRAP}>
          <p style={{ ...EYEBROW, marginBottom: 10 }}>What to avoid</p>
          <h2 id="avoid" style={H2}>{AVOID_Q}</h2>
          {AVOID.map(item => (
            <div key={item.title} style={{ margin: '0 0 18px' }}>
              <h3 style={H3}>{item.title}</h3>
              <p style={{ ...BODY, maxWidth: '64ch' }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {script && (
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 20px' }}>
          <GuideScript script={script} heading={SCRIPT_Q} />
        </div>
      )}

      <Section eyebrow="Set up in a few minutes" title="On their home screen like any other app">
        <Steps steps={STEPS} />
      </Section>

      <section aria-labelledby="questions" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={WRAP}>
          <p style={{ ...EYEBROW, marginBottom: 10 }}>Questions</p>
          <h2 id="questions" style={H2}>What parents ask first</h2>
          {QUESTIONS.map(item => (
            <div key={item.q} style={{ margin: '0 0 18px' }}>
              <h3 style={H3}>{item.q}</h3>
              <p style={{ ...BODY, maxWidth: '64ch' }}>{item.a}</p>
            </div>
          ))}
          <p style={{ ...BODY, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: 24 }}>
            Sources:{' '}
            {SOURCES.map((src, i) => (
              <span key={src.url}>{i > 0 && '; '}<a href={src.url} target="_blank" rel="noopener noreferrer" style={LINK}>{src.name}</a></span>
            ))}.
          </p>
          <AuthorCard checked="15 December 2026" />
        </div>
      </section>

      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(44px, 7vw, 72px) 20px clamp(64px, 9vw, 96px)' }}>
        <h2 style={H2}>
          Start with three questions about your child
        </h2>
        <p style={{ ...BODY, marginBottom: 24 }}>
          The stage check sets up your account and your child, then takes you straight to sharing their app.
        </p>
        <LandingCta
          href={START}
          label="Create your free account"
          signInHref={SIGN_IN}
          note="No card needed to start."
        />
      </section>
    </div>
  )
}
