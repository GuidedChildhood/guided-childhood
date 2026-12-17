import HeroFilm from '@/components/marketing/HeroFilm'
import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import AnnouncementBar from '@/components/marketing/AnnouncementBar'
import HeroPhoto from '@/components/marketing/HeroPhoto'
import HomeReveals from '@/components/marketing/HomeReveals'
import PassportSection from '@/components/marketing/PassportSection'
import DigiGreeter from '@/components/marketing/DigiGreeter'
import BackToTop from '@/components/marketing/BackToTop'
import MarketingNav from '@/components/marketing/MarketingNav'
import HeaderActions from '@/components/marketing/HeaderActions'
import FounderBadge, { FounderSaveLine } from '@/components/marketing/FounderBadge'
import SwipeDots from '@/components/marketing/SwipeDots'
import { STAGE_CHARACTERS } from '@/lib/content/stage-characters'
import { STAGES as PRODUCT_STAGES } from '@/lib/content/stages'
import { STAGE_OUTCOMES } from '@/lib/content/stage-outcomes'
import { TRY_LESSONS } from '@/lib/content/try-lessons'
import DigiCharacter from '@gc/shared/components/DigiCharacter'
import { CONTACT, hasAddress, hasCompany } from '@/lib/content/contact'
// The live origin, from the one place it is written down. This page had five
// copies of https://www.guidedchildhood.co.uk hardcoded, a domain the business
// does not own, in the two things that decide which address Google indexes:
// the canonical and the Organization and WebSite structured data. The 9 August
// pass fixed robots, the sitemap and the metadataBase and missed the home page,
// which is the page all of it points at.
import { SITE_URL } from '@/lib/config/site'
import { pageMetadata } from '@/lib/seo/meta'
import { GUIDES } from '@/lib/content/guides'
import { HOME_APPS } from '@/lib/app-safety/home-apps'
import { appBySlug } from '@/lib/app-safety/apps'
import { HUB_PATH, appPath } from '@/lib/app-safety/content'

// The homepage's own viewport (homepage finish, 17 December 2026). The root
// layout pins maximumScale to 1 for the apps; a marketing page should let a
// parent pinch to zoom, run edge to edge under the notch with the safe areas
// padded, and colour the browser bar white to match the header. Only this page
// changes; the apps keep the root viewport.
export const viewport: Viewport = {
  themeColor: '#FFFFFF', // hex-ok: a meta tag value, it cannot read a CSS token (this is --white)
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  // pageMetadata gives the canonical, the share card image and the Twitter
  // card. Before 19 November 2026 this page's own openGraph replaced the root
  // layout's whole object and left out the image, so a shared home page link
  // showed no picture.
  ...pageMetadata({
    title: 'Guided Childhood: first tablet to first phone, ages 4 to 16',
    absoluteTitle: true,
    // In the parent's words, not ours (the board's audience lens, 12 November
    // 2026): the nightly fight, the phone coming, what to say tonight. The
    // product names (the Digital Passport, the tracker) are inside the page.
    description: 'For UK parents of children aged 4 to 16: the words for the screen fights and the first phone, lessons for their age, and a Passport to 16. Free for 4 days.',
    path: '',
  }),
  keywords: [
    'digital parenting UK', 'screen time scripts', 'digital literacy for children',
    'child screen time advice', 'social media age UK', 'digital parenting pathway',
    'digital passport for children', 'Guided Digital Childhood Passport', 'screen time arguments', 'under 16 social media ban',
    'online safety for children UK', 'AI literacy for kids', 'screen time rewards',
    'chores for screen time', 'safe device settings by age',
  ],
}

// ── Stage definitions (ported unchanged: verbatim parent quotes per stage) ───
// `want` is ours, not a quote: what the parent is hoping for, beside the worry
// they arrive with. Added 23 September 2026 after Pam's review said the page
// only ever spoke in problems.

// THE PRODUCT'S OWN NAMES AND AGES (home-stage-names-match-product, 16 October
// 2026). This list said First Steps and Navigator, and 'Ages 11 to 13' beside
// 'Ages 13 to 15', so the parent of a 13 year old saw two stages here and the
// quiz then gave her one. The names and ages are now read from lib/content/
// stages.ts by stage number, the same list the stage check and the app use,
// so they cannot drift again. The rest of each card is the home page's own.
const HOME_STAGES = [
  {
    num: '01', name: 'Foundation', ks: 'EYFS and KS1', ages: 'Ages 4 to 7',
    device: 'Shared screen',
    tags: ['TV routines', 'Co viewing', 'No solo device'],
    quote: '"I cannot get my four year old off the iPad. What am I doing wrong?"',
    want: 'Screen time that ends calmly, because the routine decides, not you.',
    bg: 'var(--stage-1)', bold: 'var(--stage-1-bold)', text: 'var(--stage-1-text)',
  },
  {
    num: '02', name: 'Builder', ks: 'KS2, Year 3 to 5', ages: 'Ages 8 to 10',
    device: 'Restricted phone',
    tags: ['After school TV', 'Gaming time', 'Boredom'],
    quote: '"The moment he walks in from school it is TV or gaming. I cannot break the cycle."',
    want: 'An after school rhythm they know by heart, with screens in it and the fight taken out.',
    bg: 'var(--stage-2)', bold: 'var(--stage-2-bold)', text: 'var(--stage-2-text)',
  },
  {
    num: '03', name: 'Explorer', ks: 'KS2 and KS3, Year 6 to 8', ages: 'Ages 11 to 12',
    device: 'Guided smartphone',
    tags: ['Mood after screens', 'Sleep rules', 'Workarounds'],
    quote: '"Her mood drops every time she puts her phone down. I am worried."',
    want: 'A child who can tell you how their phone makes them feel, and wants to.',
    bg: 'var(--stage-3)', bold: 'var(--stage-3-bold)', text: 'var(--stage-3-text)',
    critical: true,
  },
  {
    num: '04', name: 'Shaper', ks: 'KS3 and KS4, Year 9 to 10', ages: 'Ages 13 to 15',
    device: 'Monitored social',
    tags: ['VPNs', 'Unknown accounts', 'Reputation'],
    quote: '"He has accounts I do not know about. What do I do?"',
    want: 'To be the first person they call when something online goes wrong.',
    bg: 'var(--stage-4)', bold: 'var(--stage-4-bold)', text: 'var(--stage-4-text)',
  },
  {
    num: '05', name: 'Independent', ks: 'KS4 and KS5, Year 11 up', ages: 'Ages 16 and above',
    device: 'Trust based',
    tags: ['Full access', 'AI literacy', 'Readiness'],
    quote: '"She is 16 next month. I have no idea if she is ready."',
    want: 'A young adult who knows what their phone gives them, and what it costs.',
    bg: 'var(--stage-5)', bold: 'var(--stage-5-bold)', text: 'var(--stage-5-text)',
  },
]

const STAGES = HOME_STAGES.map((s, i) => ({ ...s, name: PRODUCT_STAGES[i].name, ages: PRODUCT_STAGES[i].ages }))

// ── The only real testimonials. Never invent a fourth. ───────────────────────

const TESTIMONIALS = [
  {
    quote: 'I was so nervous about giving my 11 year old a smartphone. With DiGi I can ask for help at every step, it shows me exactly how to set things up safely, and it settles me whenever a problem comes up.',
    name: 'Rachel',
  },
  {
    quote: 'It was gone midnight and I still could not get my 12 year old to sleep. I have so many moments like that in a week, and DiGi remembers them. It catches up with me on Sunday with a plan to make it better, and I do not feel like a bad parent anymore.',
    name: 'Joanne Reed',
  },
  {
    quote: 'I was worried Lilly was on her device too much. Now I can track how she is doing, and the quests help her balance her screen time with getting outside to play.',
    name: 'Maria Daniels',
  },
]

// ── Photography (Higgsfield Soul, candid editorial). To swap a photo, replace
//    the URL. The bright 12 Aug batch lives in the Higgsfield gallery. ───────

const HF = 'https://d8j0ntlcm91z4.cloudfront.net/user_3DfAawD3Umi5iqU3oLyR59j3JKD/'
const PHOTO_FAMILY_GRASS = HF + 'hf_20260812_114033_5c4f1927-62b5-4b85-98a7-f11dd12dc2cd.png'

// The four questions parents ask most, each with the page that answers it.
const ASKED = [
  { key: 'phone', ask: 'What age should my child get a phone?', answer: 'It is less about the number and more about the stage they are at. See where your child is, and what comes before the phone.', cta: 'Is my child ready', href: '/should-my-child-have-a-phone' },
  { key: 'meltdown', ask: 'He melts down every time screen time ends.', answer: 'Jobs earn stars, stars become minutes, and a timer you both agreed ends it. You get the words for the moment it does.', cta: 'Why it happens, and what to try', href: '/guides/meltdown-when-screen-time-ends' },
  { key: 'apps', ask: 'Is my 12 year old allowed Snapchat or TikTok?', answer: 'The age each app sets, what it is like at your child’s stage, and the settings to switch on first.', cta: 'App age limits', href: '/app-age-limits' },
  { key: 'settings', ask: 'What do I lock on their first phone?', answer: 'Every step in order, with the menus to tap, checked against the maker’s own help pages.', cta: 'Settings, step by step', href: '/parental-controls' },
]

// The three cards under the hero. One real screen each, a heading and a line.
// On cream since 17 December 2026: the stage pastels they wore meant nothing
// here, and the stage colours now appear only where they mean a stage.
const INSIDE = [
  { title: 'What to say tonight.', line: 'The words for the hard moment, one line at a time.', src: '/marketing/inside-script.png', h: 1180, alt: 'A script card in the app: Say this, with the words to use tonight in short lines' },
  { title: 'Jobs, stars and a timer.', line: 'Jobs earn stars. Stars become screen time, on a timer you both see.', src: '/marketing/inside-jobs.png', h: 1180, alt: "The child's app: today's jobs, each with a circle to tick when it is done" },
  { title: 'A Passport they earn.', line: 'Five stages from 4 to 16, stamped as they learn.', src: '/marketing/passport-mobile-stage.png', h: 1460, alt: 'The Digital Passport in the app, open at a stage page' },
] as const

// ─────────────────────────────────────────────────────────────────────────────


// The ten questions parents actually type, answered once. This one list
// renders the visible FAQ section AND the FAQPage structured data below,
// so what Google is told always matches what a visitor can read.
const FAQS = [
  { q: 'At what age should my child get their first phone?',
    a: "There is no single right age. Guided Childhood uses a five stage pathway from ages 4 to 16. The right time depends on your child's stage of development, your family structure, and what boundaries you have in place. Stage 2 (ages 8 to 10) is typically when children get a restricted first device. Stage 3 (ages 11 to 12) is when smartphones become more common. How you get there matters more than the date." },
  { q: 'How do I deal with screen time arguments every day?',
    a: 'Screen time arguments happen when limits are inconsistent or when structure is missing. Guided Childhood gives you the exact scripts for the most common daily battles including after school TV demands, bedtime phone fights, and gaming meltdowns. One consistent routine takes most of the daily negotiation out of it, and you rate the worry each day and watch your own number move.' },
  { q: 'When should children be allowed on social media?',
    a: 'The UK minimum age for most platforms is 13. Research by Dr Amy Orben at Cambridge identifies ages 11 to 13 as the highest sensitivity window, particularly for girls. Guided Childhood Stage 3 covers exactly this: the conversation to have before access, what to watch for during access, and the boundaries that protect without destroying trust.' },
  { q: 'Is screen time really harmful for children?',
    a: 'The research is more nuanced than most headlines suggest. Professor Candice Odgers at UC Irvine and Professor Andrew Przybylski at Oxford both find that the effects depend heavily on context, vulnerability, and structure. Screen time is not uniformly harmful. Too much, too early, without structure, for already vulnerable children is where risk concentrates.' },
  { q: 'What is Guided Childhood and how does it work?',
    a: 'Guided Childhood is a clear digital pathway from first screen to 16 for UK families: you find your child\'s stage, and the pathway gives you the exact words for the hard conversations, lessons you can teach at home, a Digital Passport your child earns stage by stage, real jobs that earn agreed screen time in their own app, device settings by age, and DiGi whenever you need the specific words. It takes around ten minutes a day, and if you miss a few days the pathway catches you up.' },
  { q: 'Does Guided Childhood prepare my child for the UK under 16 social media ban?',
    a: 'Yes, that is the core of it. From 26 May 2027 the big social media platforms will have to keep under 16s off, once Parliament approves the rules. A deadline delays the apps. It does not teach children anything. Guided Childhood builds the judgement in the years before: a five stage pathway from age 4, lessons in misinformation, algorithms and AI literacy, and a Digital Passport earned stage by stage, so 16 arrives as a step rather than a cliff edge.' },
  { q: 'How does screen time work on Guided Childhood?',
    a: 'You set a daily screen allowance for each child, and a timer you can both see counts it down. If you want, real jobs and outside time can earn extra minutes, with outside play paying the most. Screens rest an hour before bed by default. Families without a child device run the whole thing from the parent app.' },
  // Board task home-faq-why-not-a-chatbot. The answer is the lines in
  // CHATBOT_CANNOT (components/upgrade/WhatAChatbotCannot.tsx), which carry
  // their own proof paths. It names no model.
  { q: 'Why pay when I can ask a chatbot for free?',
    a: 'A free chatbot will answer a general question well. It starts from zero every night, so you explain your child again each time. DiGi remembers what you told it last week, the worry you are tracking and the words that worked. Your child has their own app with their jobs, stars and lessons. You tap a face for each worry from the first day and see where it started and where it is now. The scripts are written in advance from the research and you can print them. Every answer follows our rules: safety first, never a flat yes or no, and a worrying message gets the helpline before anything else.' },
  { q: 'How do I teach my child about AI and chatbots?',
    a: 'Guided Childhood includes age by age AI literacy lessons: what an AI chatbot is, why it sounds confident when it is wrong, how algorithms and recommendation feeds work, and how to spot AI generated content. By 16 your child is AI literate.' },
  { q: 'Is banning devices better than teaching digital literacy?',
    a: 'OECD research finds device access among UK teenagers is now nearly universal, so the gap that remains is not who owns a device but who is taught to use one well. A ban does not close that gap. It removes the deep end from the child who was never taught, while the child already getting lessons is unaffected. Guided Childhood teaches digital literacy in stages instead, the same way children are taught to swim.' },
]

// PROBLEM, THEN THE FIX (Justin, 26 November 2026: "flash up one at a time
// the solutions we offer"). Every section opens on the problem in a parent's
// words, then names the fix and shows the real screen. Scrolling sections, not
// an auto playing carousel, because a parent reading on a phone misses slides
// that move on their own. Quote marks only where the words are a real parent's
// (research/homepage-audience-language.md, the Mumsnet thread).
// plans/2026-11-26-problem-solution-homepage-plan.md
// n stays on the call sites as the order, but is no longer printed: numbered
// eyebrows on every section were one of the repeated tells (9 December 2026).
// The topic eyebrow is optional since 17 December 2026: mono eyebrows on about
// four headings, not eleven (plans/2026-12-17-homepage-finish-notes.md).
function Problem({ topic, children }: { n?: number; topic?: string; children: React.ReactNode }) {
  return (
    <>
      {topic && <p className="eyebrow fu" style={{ marginBottom: '12px' }}>{topic}</p>}
      <p className="fu problem-line">{children}</p>
    </>
  )
}

// One edge per surface (homepage finish, 17 December 2026): a white card on
// the page gets a layered soft shadow and a 1px inner highlight, never a
// border as well. A phone frame is a 4px ink bezel at the one device radius
// (.phone-frame in globals.css), never a bezel and a shadow.
const CARD_SHADOW = '0 1px 2px rgba(26,26,46,.04), 0 8px 24px rgba(26,26,46,.06), inset 0 1px 0 rgba(255,255,255,.7)'

export default function HomePage() {
  return (
    <div className="home-v2" style={{ background: 'var(--white)', overflowX: 'hidden' }}>
      <style>{`.home-v2 .eyebrow{font-size:var(--text-xs)} .home-v2 h1,.home-v2 h2{text-wrap:balance} .home-v2 p{text-wrap:pretty} html:has(.home-v2){scroll-behavior:smooth} @media(prefers-reduced-motion:reduce){html:has(.home-v2){scroll-behavior:auto}} .home-v2 h2{font-family:var(--font-display);font-size:clamp(1.375rem,.75rem + 2.6vw,2.7rem);font-weight:900;letter-spacing:-.03em;line-height:1.1;color:var(--ink)} .home-v2 .faq details{border-bottom:1px solid var(--border)} .home-v2 .faq details:last-child{border-bottom:none} .home-v2 .faq summary{cursor:pointer;font-family:var(--font-display);font-weight:800;font-size:var(--text-md);color:var(--ink);padding:16px 0;min-height:44px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:14px} .home-v2 .faq summary::-webkit-details-marker{display:none} .home-v2 .faq summary::after{content:"+";display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--terracotta-lt);font-weight:800;font-size:1.1rem;line-height:1;color:var(--ink);flex-shrink:0;transition:transform .18s ease} .home-v2 .faq details[open] summary::after{transform:rotate(45deg)} @media(max-width:520px){.home-v2 .brand-word{display:none}}`}</style>

      <AnnouncementBar />
      <HomeReveals />

      {/* JSON-LD structured data, aligned with the locked message */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Guided Childhood',
            url: SITE_URL,
            description: 'A clear digital pathway from first screen to 16.',
            publisher: { '@id': `${SITE_URL}/#organization` },
            // The SearchAction that sat here pointed at /search, which has
            // never existed. Removed 19 November 2026; the Organization moved
            // to the root layout so every page carries it.
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Guided Childhood',
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'Web, iOS, Android',
            url: SITE_URL,
            description: 'The words to say tonight, a plan for your child\'s age from 4 to 16, a check in that shows what is working, and your child\'s own app where jobs earn screen time.',
            publisher: { '@id': `${SITE_URL}/#organization` },
            // The standing prices, as the pricing section below shows them.
            // The founder rate is left out on purpose: it is capped at 50 and
            // structured data that outlives the last seat would be wrong.
            offers: [
              { '@type': 'Offer', name: 'Free start', price: '0', priceCurrency: 'GBP' },
              { '@type': 'Offer', name: 'Monthly', price: '12.99', priceCurrency: 'GBP' },
              { '@type': 'Offer', name: 'Annual', price: '99', priceCurrency: 'GBP' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(f => ({
              '@type': 'Question', name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]) }}
      />

      {/* ================================================================
          NAV
          ================================================================ */}
      <header className="home-header">
        <Link href="/" className="home-logo" aria-label="Guided Childhood, home">
          <div className="logo-tile" aria-hidden>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2.5px', height: '16px' }}>
              {[5, 9, 14, 8].map((h, i) => (
                <div key={i} style={{ width: '3px', height: `${h}px`, background: 'var(--white)', borderRadius: '1.5px' }} />
              ))}
            </div>
          </div>
          <span className="brand-word" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.9rem, 4vw, 1rem)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-.03em' }}>
            Guided Childhood
          </span>
        </Link>

        <MarketingNav />

        {/* The two buttons know whether they are talking to a stranger or a
            member. Signed in, they read Account and My dashboard instead of Log
            in and Get Started, so a parent who types the brand into the address
            bar is not sold a trial for the thing they already pay for.
            The check runs in the BROWSER, inside HeaderActions, so this page
            stays static for the people who have never heard of us. See that
            file for why a server side session read would have been the wrong
            trade. */}
        <HeaderActions />
      </header>

      {/* Everything between the header and the footer is the page's main
          content, so it says so (the search plan's landmark step, done
          17 December 2026). */}
      <main className="home-main">

      {/* ================================================================
          1 · HERO — the locked message, one CTA, and the pathway itself
          drawn with the Planet Friends the child will actually meet
          ================================================================ */}
      {/* Rebuilt 15 December 2026 on the page Justin pointed at: the words on
          the left, the film filling the right half edge to edge, nothing else.
          The chips, the climbing Planet Friends and the passport badge left
          the hero; the three cards under it say the same things with a real
          screen each, and the friends lead the stages section below. The
          butter glow went too: a flat warm paper lets the film sit in the page
          rather than on a spotlight. */}
      <section id="hero" aria-label="Hero" style={{ background: 'var(--cream)', overflow: 'hidden' }}>
        <div className="hero-split">
          <div className="hero-copy">
            <p className="fu eyebrow hero-eyebrow" style={{ marginBottom: 'clamp(10px, 1.6vw, 18px)' }}>
              For parents of children aged 4 to 16
            </p>
            {/* One type scale (17 December 2026): the H1 is 1.27 times the H2
                on a phone, where the two were 10 per cent apart and a price
                was bigger than both. The old phone override in globals.css is
                gone; this clamp is the only size. */}
            <h1 className="fu hero-h1" style={{ fontSize: 'clamp(1.75rem, .8rem + 3.9vw, 4.2rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-.035em', color: 'var(--ink)', maxWidth: '560px', marginBottom: 'clamp(10px, 1.6vw, 18px)' }}>
              From first tablet to first phone.
            </h1>
            {/* What the parent gets, not what the product contains. The line
                used to list features (lessons, habits, quests, the passport);
                an outside review on 24 September 2026 said the hero should
                carry the benefit, and the benefit is our own one line story
                (THE-STORY.md, section 1). The features are the sections below. */}
            <p className="fu hero-sub" style={{ fontSize: 'clamp(.9375rem, .8rem + .55vw, 1.1875rem)', color: 'var(--ink-soft)', lineHeight: 1.5, maxWidth: '490px', marginBottom: 'clamp(16px, 2vw, 26px)' }}>
              Less of the nightly fight over screens. The words to say tonight, lessons for their age, and a plan that has them ready before 16.
            </p>
            {/* The stage check, named. Every CTA routes to /starter-pack, the
                three question stage check, and THE-STORY.md says the hook is
                used everywhere, identical. This button said "Start for free",
                which asks a parent to decide on a product; "Find my child's
                stage" asks the question they arrived with. */}
            <div className="fu" style={{ marginBottom: '12px' }}>
              <Link href="/starter-pack" data-track="home-hero" className="btn btn-gold btn-lg hero-btn">
                Find my child&rsquo;s stage
              </Link>
            </div>
            <p className="fu hero-fine" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.45, maxWidth: '46ch', color: 'var(--ink-muted)', fontWeight: 600, marginBottom: '14px' }}>
              Three questions, two minutes, and you see your child&rsquo;s stage and what comes next. Free for 4 days. No card, so nothing is ever charged unless you pick a plan.
            </p>
          </div>
          <HeroFilm photo={PHOTO_FAMILY_GRASS} photoAlt="A mum and two children lying on the grass laughing, a phone and a tablet left face down beside them" />
        </div>
      </section>

      {/* The proof line and the one real quote, moved out of the hero so the
          first screen is one message and one button. A strip, so it gets the
          strip padding, not a feature section's. */}
      <section aria-label="Proof" className="home-strip" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="proof-bar">
          <p className="proof-line">
            Every lesson shows its source and follows the RSHE guidance schools use. Schools teach the same lessons, so home and class say the same thing.
          </p>
          <p className="proof-quote">
            &ldquo;I do not feel like a bad parent anymore.&rdquo; <span style={{ fontStyle: 'normal', fontWeight: 700 }}>Joanne Reed, parent</span>
          </p>
        </div>
      </section>

      {/* ================================================================
          WHAT THE STAGE CHECK GIVES YOU. Every button on this page asks for
          the stage check, and until 15 December 2026 the page never showed
          what comes back (all four reviewers, plans/2026-12-15-homepage-
          four-reviews-plan.md). The picture is the real result screen
          (/ref-reveal?name=Ava&tidy=1, the example child), never a drawing.
          ================================================================ */}
      <section aria-label="What the stage check gives you" style={{ background: 'var(--cream)' }}>
        <div className="shot-split wrap">
          <div>
            <p className="fu eyebrow" style={{ color: 'var(--stage-1-text)', margin: '0 0 12px' }}>Three questions, two minutes</p>
            <h2 className="fu" style={{ margin: '0 0 12px' }}>This is what you get back</h2>
            <p className="fu sec-lead" style={{ maxWidth: '46ch', margin: '0 0 32px' }}>
              Your child&rsquo;s stage, a plan that starts from the worry you told us about, and one conversation to have this week with the words written out.
            </p>
            <Link href="/starter-pack" data-track="home-result-cta" className="fu btn btn-gold btn-lg">
              Find my child&rsquo;s stage
            </Link>
          </div>
          <div className="shot-media">
            <div className="fu shot-phone phone-frame">
              <Image src="/marketing/stage-result.png" alt="The stage check result in the app: Ava's plan is ready, Stage 3 Explorer, starting from the worry the parent chose" width={780} height={1400} sizes="(max-width: 640px) 70vw, 280px" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <p className="shot-cap">The real result screen, with an example child.</p>
          </div>
        </div>
      </section>

      {/* ================================================================
          INSIDE GUIDED CHILDHOOD — three cards, one real screen each, a
          heading and one line (Justin, 15 December 2026: "his seems
          clearer"). Each line is something the product does: the script
          deck, jobs and the shared timer, the Passport. One of the page's two
          moments with real scale (17 December 2026): wider phones, more air.
          ================================================================ */}
      <section id="inside" aria-label="Inside Guided Childhood" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <h2 className="fu" style={{ margin: '0 0 32px' }}>Inside Guided Childhood</h2>
          <div className="inside-row swipe-row">
            {INSIDE.map(card => (
              <article key={card.title} className="fu inside-card">
                <div style={{ padding: 'clamp(22px, 2.6vw, 32px) clamp(20px, 2.6vw, 32px) 0' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1.15, color: 'var(--ink)', margin: '0 0 8px' }}>{card.title}</h3>
                  <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.55, margin: 0, maxWidth: '30ch' }}>{card.line}</p>
                </div>
                <div className="inside-phone-wrap">
                  <div className="inside-phone">
                    <Image src={card.src} alt={card.alt} width={780} height={card.h} sizes="(max-width: 640px) 70vw, 300px" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <SwipeDots count={INSIDE.length} />
        </div>
      </section>
      {/* ================================================================
          4 · DIGI THAT REMEMBERS — back in on 26 November 2026. The
          pricing review named it the part a parent is most likely to pay
          for, and the 25 November rebuild had cut it. The conversation is
          an illustration of how DiGi answers, labelled as one; the memory
          claim rests on digi_conversations per child and Joanne's own words
          below in the testimonials.
          ================================================================ */}
      <section aria-label="DiGi remembers your family" style={{ background: 'var(--cream)' }}>
        <div className="sec-split wrap">
          <div className="sec-head">
            <Problem n={4} topic="DiGi">
              It&rsquo;s eleven at night, you&rsquo;ve just seen something on their phone, and there&rsquo;s nobody to ring.
            </Problem>
            <h2 className="fu" style={{ margin: '0 0 12px' }}>
              Ask DiGi, and it remembers your family
            </h2>
            <p className="fu sec-lead">
              It knows your child&rsquo;s age and stage and what you told it last week, so the answer starts from your family, with the words to say tonight. A free chatbot starts from zero every night.
            </p>
          </div>
          <div className="fu sec-media" style={{ maxWidth: '520px', background: 'var(--white)', borderRadius: 'var(--radius-card)', boxShadow: CARD_SHADOW, overflow: 'hidden' }}>
            <div style={{ background: 'var(--cream)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border)' }}>
              <DigiCharacter mood="speak" size={44} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--ink)' }}>DiGi</div>
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>An example</span>
            </div>
            <div style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div className="bubble-parent home-bubble">Every day he comes in from school and wants the TV on straight away. If I say no it&rsquo;s a meltdown.</div>
              </div>
              <div className="bubble-digi home-bubble">
                That&rsquo;s really common at nine, and it was bedtime you told me about last week, so let&rsquo;s keep the same idea: one routine he knows by heart. Say it once, warmly: &ldquo;Shoes off, snack, five minutes outside, then TV.&rdquo; Then hold it.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          WHAT PARENTS ASK MOST (15 December 2026). Justin: "research top
          Reddit parent issues and answer with our service". Reddit could not
          be read from the build session, so these are the four most repeated
          questions in our own Mumsnet count (content/seo/question-bank.md,
          14 December 2026), in the words parents use. Each card opens the
          page of ours that answers it, so every line has a proof path.
          On cream bubbles since 17 December 2026, a swipe row on a phone.
          ================================================================ */}
      <section id="asked" aria-label="What parents ask most" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <p className="fu eyebrow" style={{ marginBottom: '12px' }}>What parents ask most</p>
          <h2 className="fu" style={{ margin: '0 0 32px', maxWidth: '620px' }}>The same four questions. Here is what we do about each.</h2>
          <div className="asked-grid swipe-row">
            {ASKED.map(q => (
              <Link key={q.href} href={q.href} data-track={`home-asked-${q.key}`} className="fu asked-card">
                <span className="asked-bubble">&ldquo;{q.ask}&rdquo;</span>
                <span style={{ fontSize: 'var(--text-base)', lineHeight: 1.55, color: 'var(--ink-soft)' }}>{q.answer}</span>
                <span className="asked-cta">{q.cta}</span>
              </Link>
            ))}
          </div>
          <SwipeDots count={ASKED.length} />
          <div className="fu" style={{ marginTop: '32px' }}>
            <Link href="/starter-pack" data-track="home-asked-cta" className="btn btn-gold btn-lg">
              Find my child&rsquo;s stage
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          2 · THE CURRICULUM — what children their age learn this year.
          Justin, 25 November 2026: lead with the curriculum and the
          Passport, "ready before 16". Each line is a lesson's own outcome,
          quoted word for word from content/modules through
          lib/content/stage-outcomes.ts, which the stage outcomes guard holds
          to the lessons, so this section can only say what we teach.
          ================================================================ */}
      <section id="stages" aria-label="What children learn at each stage" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="wrap">
          <div className="sec-head">
            <Problem n={1} topic="What school teaches">
              You find out what they covered about phones and the internet after it has happened, if you find out at all.
            </Problem>
            <h2 className="fu" style={{ margin: '0 0 12px' }}>
              Know what school teaches, and <span className="hl">get there first</span>
            </h2>
            <p className="fu sec-lead">
              Short lessons for each age that follow the RSHE guidance schools use, so you can do them together at home first. Here is some of what each stage covers. The lessons are in the app, in a set order for your child&rsquo;s age.
            </p>
          </div>

          {/* The stage row is where the stage pastels mean something, so it
              keeps them: one tint per stage, the band and the label. */}
          <div className="stage-row swipe-row">
            {STAGES.map((s, i) => {
              const friend = STAGE_CHARACTERS[i]
              const outcomes = STAGE_OUTCOMES[(i + 1) as 1 | 2 | 3 | 4 | 5] ?? []
              return (
                <div key={s.num} className="fu stage-card" style={{ background: s.bg }}>
                  <div style={{ background: s.bold, padding: '14px 18px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.06em', color: s.text }}>{s.ages}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, color: s.text, letterSpacing: '-.02em' }}>{s.name}</div>
                    </div>
                    {friend && (
                      <Image src={friend.cutout} alt={`${friend.name}, the ${s.ages} Planet Friend`} width={512} height={512} sizes="44px" loading="lazy" style={{ width: '44px', height: 'auto', flexShrink: 0 }} />
                    )}
                  </div>
                  <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: s.text, marginBottom: '10px' }}>
                      Lessons include
                    </div>
                    {/* Lesson titles only, three a stage (Justin, 15 December
                        2026: one sample of a bit of a lesson, and the others
                        "just short text to show what's covered"). The titles
                        are the lessons' own, from lib/content/stage-outcomes. */}
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                      {outcomes.map(o => (
                        <li key={o.moduleId} style={{ fontSize: 'var(--text-base)', color: 'var(--ink)', fontWeight: 600, lineHeight: 1.4 }}>{o.title}</li>
                      ))}
                    </ul>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginTop: '14px' }}>
                      {s.ks}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <SwipeDots count={STAGES.length} />

          <p className="swipe-hint" aria-hidden>Swipe for all five stages</p>
          <div className="fu" style={{ marginTop: '32px' }}>
            <div className="btn-pair">
              <Link href="/starter-pack" data-track="home-curriculum" className="btn btn-gold btn-lg">
                Find my child&rsquo;s stage
              </Link>
              <Link href={`/try/${TRY_LESSONS[2]}`} data-track="home-try-2" className="btn-secondary">
                Try a sample lesson
              </Link>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: '12px 0 0' }}>
              The sample is the first part of a Builder lesson, ages 8 to 10. No account.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          2 · GETTING THE BALANCE RIGHT — the stars and the timer,
          in Justin's words (25 November 2026). The allowance comes first
          and earning is the extra, because a Mumsnet parent read earning as
          "screens to avoid screens". Every tile is a setting that exists:
          core daily minutes and the bedtime window are in
          lib/quests/time-tiers.ts.
          ================================================================ */}
      <section aria-label="Getting the balance right" style={{ background: 'var(--cream)' }}>
        <div className="sec-split wrap">
          <div className="sec-head">
            <Problem n={2}>
              &ldquo;It&rsquo;s utterly miserable constantly policing screen time.&rdquo;
            </Problem>
            <h2 className="fu" style={{ margin: '0 0 12px' }}>
              Getting the balance right
            </h2>
            <p className="fu sec-lead">
              Real jobs, a star chart for the fridge and a timer you can both see. Screen time ends because the timer says so, not because you&rsquo;re the bad guy.
            </p>
          </div>
          <div className="sec-media">
            <div className="fu phone-frame" style={{ width: 260, maxWidth: '100%' }}>
              <Image src="/marketing/kid-page.png" alt="The child app: star bank, daily goal, a saving goal for film night, and today's jobs" width={780} height={1460} sizes="260px" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
          <ul className="balance-points">
            {[
              ['A daily allowance you set', 'Pick the minutes for each child. The timer counts them down where you can both see it.'],
              ['Extra minutes, if you want them', 'Real jobs and outside time can earn more, and outside play pays the most. It works from your phone if they have no device yet.'],
              ['Screens rest before bed', 'Bedtime starts an hour before they sleep, set for their age, and you can change it any time.'],
            ].map(([title, body]) => (
              <li key={title} className="fu">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-.02em', margin: '0 0 6px' }}>{title}</h3>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0 }}>{body}</p>
              </li>
            ))}
          </ul>

          {/* The star chart, named and shown (2 December 2026, Justin, looking
              at this page on his phone: "surely we should have quests").
              The picture is the real print page with a made up family. Every
              line is something the product does: the chart prints from Jobs
              and star chart, a tick in the child's app or a photo of the
              paper adds the stars, and one star is five minutes. */}
          <div className="fu star-card" style={{ boxShadow: CARD_SHADOW }}>
            <div style={{ flex: '1 1 280px', minWidth: 0 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-.02em', margin: '0 0 8px' }}>A star chart for the fridge</h3>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', lineHeight: 1.6, margin: 0, maxWidth: '52ch' }}>
                Their jobs print on one page, in the order the day runs: shoes away, homework, teeth. It goes on the fridge. They colour a star when a job is done. Tick it in the app or take a photo of the paper, and the stars count towards screen time.
              </p>
            </div>
            <Image src="/marketing/star-chart-fridge.png" alt="A printed weekly star chart: a child's jobs down the side, a star to colour for each day, and a line saying one star is five minutes of screen time" width={1100} height={1554} sizes="(max-width: 640px) 80vw, 340px" loading="lazy" style={{ flex: '0 1 340px', width: '100%', maxWidth: '340px', height: 'auto', borderRadius: 'var(--radius-tile)', border: '1px solid var(--border)' }} />
          </div>
        </div>
      </section>

      {/* ================================================================
          3 · THE PASSPORT — earned stage by stage, done by 16
          ================================================================ */}
      <PassportSection problem={<Problem n={3} topic="The road to 16">The phone and the apps arrive at once, and nothing before it felt like getting ready.</Problem>} />

      {/* ================================================================
          6 · SAFE SETTINGS BY AGE — last, because settings guides are free
          elsewhere (Internet Matters, the phone makers). What we add is the
          settings growing with the child and a check every two weeks.
          ================================================================ */}
      <section aria-label="Safe settings by age" style={{ background: 'var(--cream)' }}>
        <div className="wrap">
          <div className="shot-split">
          <div className="sec-head">
            <Problem n={6} topic="Phone settings">
              &ldquo;This was a huge waste of money time and energy.&rdquo; A parent, on a parental control app.
            </Problem>
            <h2 className="fu" style={{ margin: '0 0 12px' }}>
              Safe settings that grow with them
            </h2>
            <p className="fu sec-lead">
              Step by step settings for their age on the phone, tablet and console they actually have, each menu checked on the maker&rsquo;s own help page. Every two weeks DiGi asks if anything new has arrived, and the settings loosen as they show they&rsquo;re ready.
            </p>
            <div className="fu" style={{ marginTop: '32px' }}>
              <Link href="/starter-pack" data-track="home-settings-cta" className="btn btn-gold btn-lg">
                Find my child&rsquo;s stage
              </Link>
            </div>
          </div>
          <div className="shot-media">
            <div className="fu shot-phone phone-frame">
              <Image src="/marketing/settings-walk.png" alt="Set it up with me in the app: step 4 of 13 for Ava's iPad, lock the settings with a passcode, with the menus to tap in order" width={780} height={1384} sizes="(max-width: 640px) 70vw, 280px" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <p className="shot-cap">One step a screen. Here, step 4 of 13 for an iPad.</p>
          </div>
          </div>
          {/* The ten apps parents look up most (lib/app-safety/home-apps.ts), so
              the homepage passes its trust to the app pages that answer
              "is it safe" (search plan step 4, 10 December 2026). On a phone
              the chips are one swipe row (17 December 2026) rather than hidden,
              so a parent sees them there too. */}
          <nav aria-labelledby="home-apps" className="home-apps-nav">
            <p id="home-apps" className="eyebrow" style={{ margin: '0 0 12px' }}>Is it safe? The apps parents look up most</p>
            <ul className="home-apps">
              {HOME_APPS.map(slug => {
                const app = appBySlug(slug)
                if (!app) return null
                return (
                  <li key={slug}>
                    <Link href={appPath(slug)} data-track={`home-app-${slug}`} className="app-chip">{app.name}</Link>
                  </li>
                )
              })}
            </ul>
            <Link href={HUB_PATH} data-track="home-apps-all" className="text-link">Every app, by age</Link>
          </nav>
        </div>
      </section>


      {/* ================================================================
          5 · THE DAD WHO DID THE HOMEWORK — trust from the sources and the
          schools, never from a title (Justin, 25 November 2026: never claim
          expert or clinical status). Facts from
          content/brand-story/founder-context.md: a dad of three, his wife a
          teacher.
          ================================================================ */}
      <section id="about" aria-label="Founder and research" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <div className="two-col-wide">
            <div className="founder-photo-col">
              <div style={{
                position: 'relative',
                width: '200px',
                height: '250px',
                maxWidth: '100%',
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                boxShadow: CARD_SHADOW,
              }}>
                <HeroPhoto
                  src={HF + 'hf_20260630_110934_b98c5da7-a06d-414d-b320-72540a7cc384.png'}
                  alt="Justin Phillips, founder of Guided Childhood"
                  sizes="200px"
                  position="center 20%"
                />
              </div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ink)', marginTop: '14px' }}>
                Justin Phillips
              </p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: '2px' }}>Founder, Guided Childhood</p>
            </div>

            <div>
              <p className="eyebrow fu" style={{ marginBottom: '12px' }}>Who is behind this</p>
              <h2 className="fu" style={{ marginBottom: '12px' }}>
                The dad who did the homework
              </h2>
              <p className="fu body-copy" style={{ marginBottom: '14px' }}>
                I am Justin Phillips. I have three children and my wife is a teacher. I am not a researcher or a clinician. I read the researchers, and turned what they found into lessons and words you can use this week.
              </p>
              <p className="fu body-copy" style={{ marginBottom: '32px' }}>
                Every lesson shows where it comes from. The lessons follow the RSHE guidance schools work to, and schools teach the same ones, so what your child hears at home matches what they hear in class.
              </p>
              <Link href="/starter-pack" data-track="home-about" className="btn btn-gold btn-lg fu">
                Find my child&rsquo;s stage
              </Link>
            </div>
          </div>

          <div className="fu science-box">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--ink)', margin: '0 0 6px' }}>
              The science moves. So do we.
            </p>
            <p className="body-copy" style={{ color: 'var(--ink-soft)', margin: '0 0 8px' }}>
              The leading researchers in children, social media and mental health, and live data from national bodies, NHS and NSPCC among them. DiGi is tested every Monday against a fixed set of hard cases and the research library is refreshed twice a month with a human deciding what goes in.
            </p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', margin: 0 }}>
              For schools: <Link href="https://schools.guidedchildhood.com" className="inline-link">see the school programme</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          9 · REAL WORDS, REAL PRICE
          ================================================================ */}
      <section aria-label="Testimonials and pricing" style={{ background: 'var(--cream)' }}>
        <div className="wrap">

          <p className="sec-head-el eyebrow fu" style={{ marginBottom: '12px' }}>From our first families</p>
          <h2 className="sec-head-el fu" style={{ margin: '0 0 12px' }}>
            Real words from real parents
          </h2>
          <p className="sec-head-el fu sec-lead" style={{ maxWidth: '440px', margin: '0 0 32px' }}>
            You are not doing this wrong, and you are not doing it alone.
          </p>
          <div className="quotes-row swipe-row">
            {TESTIMONIALS.map((p) => (
              <figure key={p.name} className="quote-card" style={{ boxShadow: CARD_SHADOW }}>
                <div aria-hidden style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', color: 'var(--terracotta-dark)', lineHeight: 0.7, marginBottom: '10px' }}>&ldquo;</div>
                <blockquote style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.6, margin: '0 0 18px', flex: 1 }}>
                  {p.quote}
                </blockquote>
                <figcaption>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--ink)' }}>{p.name}</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--ink-muted)', marginTop: '2px' }}>Guided Childhood parent</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <SwipeDots count={TESTIMONIALS.length} />

          {/* Pricing has its own heading now (the homepage review, 15 December
              2026: the nav's Pricing link landed on an empty anchor). The
              founder badge moved here from the hero, where a struck through
              price sat beside a free, no card button. It still reads the real
              seat count, see FounderBadge. */}
          <div id="pricing" className="pricing-head">
            <p className="eyebrow fu" style={{ marginBottom: '12px' }}>Pricing</p>
            <h2 className="fu" style={{ margin: '0 0 16px' }}>Start free, pick a plan only if it helps</h2>
            <div style={{ display: 'inline-block', textAlign: 'left' }}><FounderBadge /></div>
          </div>

          <div className="price-grid fu">
            {[
              {
                tier: 'Try it first', name: 'Free for 4 days', price: 'Free', period: '',
                save: 'No card, so nothing is ever charged unless you pick a plan.' as React.ReactNode,
                features: [
                  ['✓', 'Four days inside the platform'],
                  ['✓', 'DiGi, with a daily limit'],
                  ['✓', 'A starter set of scripts'],
                  ['✓', 'Your age stage roadmap'],
                ],
                cta: 'Find my child\u2019s stage', href: '/starter-pack', primary: true,
                note: 'The founder rate is offered after your first check in, first 50 families only. Start free and see it working first.',
                best: false,
              },
              {
                tier: 'Best value', name: 'Annual plan', price: '£99', period: '/year',
                save: '£8.25 a month. Save £56.88 against paying monthly.' as React.ReactNode,
                // The full product, star quest first, per THE-STORY §10: the
                // star quest leads every list of what is inside. This list was
                // five stages, a stale "weekly three action plan" and DiGi,
                // about half of what a subscription actually holds. The
                // complete honest list lived only on /dashboard/upgrade
                // (WhatYouAreBuying), a page seen after the buying decision.
                // Same rows, condensed for a pricing card.
                features: [
                  ['✓', 'The road to 16, every stage'],
                  ['✓', 'The Passport, and printables with their name on'],
                  ['✓', 'Every lesson for their age, at home'],
                  ['✓', 'All 160 scripts, with what to say when they push back'],
                  ['✓', 'Phone and device setup by age'],
                  ['✓', 'The timer, daily allowance and jobs, in their own app'],
                  ['✓', 'Ask DiGi, unlimited'],
                  ['✓', 'The wellbeing tracker, and what is working'],
                ],
                cta: 'Find my child\u2019s stage', href: '/starter-pack', primary: false,
                note: '',
                best: true,
              },
              {
                tier: 'Monthly', name: 'Monthly plan', price: '£12.99', period: '/month',
                // Reads the founder seat count, so it stops offering 7.99 once
                // the fiftieth place is gone (FounderSaveLine).
                save: <FounderSaveLine />,
                features: [
                  ['✓', 'Everything in annual'],
                  ['✓', 'Pay month to month'],
                  ['✓', 'Cancel any time'],
                ],
                cta: 'Find my child\u2019s stage', href: '/starter-pack', primary: false,
                note: '',
                best: false,
              },
            ].map((plan, i) => (
              <div key={i} className={plan.best ? 'plan-card plan-best' : 'plan-card'}>
                <div className="plan-tier">
                  {plan.tier}
                </div>
                <div className="plan-name">
                  {plan.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', marginBottom: '6px' }}>
                  {plan.period && <span style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)' }}>£</span>}
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1.2rem + 1.6vw, 2.6rem)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1, letterSpacing: '-.04em', fontVariantNumeric: 'tabular-nums' }}>
                    {plan.price.replace('£', '')}
                  </span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginLeft: '2px' }}>{plan.period}</span>
                </div>
                <div className="plan-save">
                  {plan.save}
                </div>
                <div style={{ height: '1px', background: 'var(--border)', margin: '0 0 18px' }} />
                <ul className="plan-features">
                  {plan.features.map(([check, label], fi) => (
                    <li key={fi}>
                      <span aria-hidden style={{ fontWeight: 900, fontSize: 'var(--text-xs)', marginTop: '3px', flexShrink: 0, color: 'var(--stage-1-text)' }}>{check}</span>
                      {label}
                    </li>
                  ))}
                </ul>
                <Link href={plan.href} className={plan.primary ? 'btn btn-gold btn-lg plan-btn' : 'btn-secondary plan-btn'}>
                  {plan.cta}
                </Link>
                {plan.note && (
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', lineHeight: 1.5, margin: '12px 0 0' }}>
                    {plan.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          FAQS — the same ten answers the structured data carries,
          visible, because a page must show what it tells Google it has
          ================================================================ */}
      <section id="faqs" aria-label="Questions parents ask" style={{ background: 'var(--white)' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <p className="sec-head-el eyebrow fu" style={{ marginBottom: '12px' }}>FAQs</p>
          <h2 className="sec-head-el fu" style={{ margin: '0 0 24px' }}>
            Questions parents ask us
          </h2>
          <div className="faq fu">
            {FAQS.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="body-copy" style={{ color: 'var(--ink-soft)', margin: '0 0 18px' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          10 · FINAL CTA — one button, said once
          ================================================================ */}
      {/* The family photo is back (15 December 2026, Justin: "can we use the
          images of children we had before"). It left the hero for the film and
          sits here, beside the line about the evenings still ahead. */}
      <section aria-label="Start today" style={{ background: 'var(--cream)', borderTop: '1px solid var(--border)' }}>
        <div className="close-split">
        <div className="fu close-photo" style={{ position: 'relative', aspectRatio: '4 / 3', borderRadius: 'var(--radius-card)', overflow: 'hidden', boxShadow: CARD_SHADOW }}>
          <HeroPhoto src={PHOTO_FAMILY_GRASS} alt="A mum and two children lying on the grass laughing, a phone and a tablet left face down beside them" sizes="(max-width: 860px) 90vw, 520px" />
        </div>
        <div className="close-copy">
          {/* A plain line, not a badge pill over the heading (one of the tells). */}
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--stage-1-text)', margin: '0 0 12px' }}>
            Your family&rsquo;s pathway starts free today
          </p>
          <h2 className="fu" style={{ marginBottom: '12px' }}>
            It is not too late.<br />
            It is not too <span className="hl">early</span> either.
          </h2>
          <p className="fu sec-lead" style={{ color: 'var(--ink)', marginBottom: '32px' }}>
            There are more school pickups, more car journeys, more evenings ahead of you than behind you. Start tonight. One account covers all your children.
          </p>
          <div style={{ marginBottom: '14px' }}>
            <Link href="/starter-pack" className="btn btn-gold btn-lg fu">
              Find my child&rsquo;s stage
            </Link>
          </div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: 0 }}>
            Free for 4 days. No card, so nothing is ever charged unless you pick a plan.
          </p>
        </div>
        </div>
      </section>

      {/* ================================================================
          GUIDES · a quiet strip under the last stage check button, never
          above it (plans/2026-11-02-guides-plan.md). Three cards, no feed.
          ================================================================ */}
      <section aria-label="Guides for parents" className="home-strip" style={{ background: 'var(--cream)', borderTop: '1px solid var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '4px 12px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, letterSpacing: '-.02em', margin: 0 }}>Guides for the questions parents ask most</h2>
            <Link href="/guides" data-track="home-guides-all" className="text-link">All guides</Link>
          </div>
          <div className="guides-row">
            {GUIDES.slice(0, 3).map(g => (
              <Link key={g.slug} href={`/guides/${g.slug}`} data-track={`home-guide-${g.slug}`} className="guide-card">
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>{g.ages}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-base)', lineHeight: 1.3, color: 'var(--ink)' }}>{g.question}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </main>

      {/* ================================================================
          FOOTER — the Digital Health Check's one and only link lives here
          ================================================================ */}
      <footer className="home-footer">
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="footer-grid">

            <div className="footer-brand">
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
                <div className="logo-tile" aria-hidden style={{ width: '32px', height: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2.5px', height: '15px' }}>
                    {[5, 9, 14, 8].map((h, i) => (
                      <div key={i} style={{ width: '3px', height: `${h}px`, background: 'var(--white)', borderRadius: '1.5px' }} />
                    ))}
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--white)', letterSpacing: '-.02em' }}>Guided Childhood</span>
              </div>
              <p className="ft-soft" style={{ fontSize: 'var(--text-base)', lineHeight: 1.6, maxWidth: '260px' }}>
                A clear digital pathway from first screen to 16. For UK families. Built on the research.
              </p>

              {/* WHO YOU ARE BUYING FROM, in words rather than behind a link.
                  The email used to be the label on a Contact link and the name
                  was in a copyright line at 35 per cent opacity, so a visitor
                  could not tell who was behind this without opening the terms.
                  It is a legal requirement for selling online as well as the
                  decent thing, so it is set at a readable weight rather than
                  tucked away at footnote grey. */}
              <address className="ft-soft" style={{ fontStyle: 'normal', marginTop: '18px', fontSize: 'var(--text-base)', lineHeight: 1.6, maxWidth: '260px' }}>
                <div style={{ fontWeight: 700, color: 'var(--white)' }}>{CONTACT.founder}</div>
                <div>{CONTACT.product}</div>
                {hasAddress() && (
                  <div style={{ marginTop: '8px' }}>
                    {CONTACT.address.map(line => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                )}
                <a href={`mailto:${CONTACT.email}`} className="ft-email">
                  {CONTACT.email}
                </a>
              </address>
            </div>

            <div>
              <div className="ft-label">Guides</div>
              {PRODUCT_STAGES.map(st => [`Stage ${st.id}, ${st.ages.replace('Ages ', 'ages ')}`, '#stages']).map(([label, href]) => (
                <div key={label}>
                  <Link href={href} className="ft-link">{label}</Link>
                </div>
              ))}
            </div>

            <div>
              <div className="ft-label">Tools</div>
              {[['Free Trial', '/starter-pack'], ['Digital Health Check', 'https://www.guidedchildhood.com/digitalwellbeing'], ['Ask DiGi', '/starter-pack'], ['For Schools', 'https://schools.guidedchildhood.com'], ['Parent pack for schools', '/schools/parent-pack'], ['Five questions before a screen', '/five-questions'], ['Free family week pack', '/free/family-week'], ['The evidence', '/evidence'], ['Pricing', '#pricing']].map(([label, href]) => (
                <div key={label}>
                  <Link
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="ft-link"
                  >{label}</Link>
                </div>
              ))}
            </div>

            <div>
              <div className="ft-label">Company</div>
              {[['About', '/pathway'], ['Contact', 'mailto:hello@guidedchildhood.com'], ['Privacy', '/privacy'], ['Terms', '/terms'], ['Login', '/login']].map(([label, href]) => (
                <div key={label}>
                  <Link href={href} className="ft-link">{label}</Link>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-base">
            <div className="ft-quiet" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', lineHeight: 1.7 }}>
              © 2026 {CONTACT.business}, {CONTACT.founder}
              {hasCompany() && (
                <span style={{ display: 'block' }}>
                  {CONTACT.companyName}, company number {CONTACT.companyNumber}, registered in England and Wales
                </span>
              )}
            </div>
            <div className="ft-quiet" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
              {['Online Safety Act 2023', 'DfE', 'Ofcom', 'Statutory RSE'].map(tag => (
                <span key={tag} style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <DigiGreeter />
      <BackToTop />
    </div>
  )
}
