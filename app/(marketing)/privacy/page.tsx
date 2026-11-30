import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/meta'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { companyLine } from '@/lib/content/contact'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description: 'How Guided Childhood collects, uses and protects your family’s information, and your rights under UK data protection law.',
  path: '/privacy',
})

// Bumped 8 August 2026: the child section now describes the optional birthday
// and interests, which the app had been collecting while this page said it did
// not ask for a date of birth. A policy that changes and keeps its old date is
// the same problem one level up, so the date moves with the words.
// Bumped 20 October 2026: the section on asking us through Meta's Muse.
// Bumped 19 November 2026: what we do when the police, a court or anyone else
// asks for data. Meta's Muse review asks how such requests are handled, and
// "no documented process" was the honest answer until this section existed.
// Bumped 30 November 2026: Ask before you tap, the one thing kept when a child
// chooses to tell their grown up from their own app.
const EFFECTIVE = '30 November 2026'

const WRAP: CSSProperties = { maxWidth: '760px', margin: '0 auto', padding: '48px 22px 80px' }
const H1: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: '10px' }
const H2: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.15rem, 3.5vw, 1.4rem)', letterSpacing: '-0.02em', margin: '34px 0 10px', color: 'var(--ink)' }
const P: CSSProperties = { fontSize: 'var(--text-base)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 12px' }
const LI: CSSProperties = { fontSize: 'var(--text-base)', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '0 0 7px' }

export default function PrivacyPage() {
  return (
    <div style={WRAP}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)', marginBottom: '10px' }}>Privacy</p>
      <h1 style={H1}>Privacy Policy</h1>
      <p style={{ ...P, color: 'var(--ink-muted)' }}>Last updated {EFFECTIVE}</p>

      <p style={P}>
        Guided Childhood helps parents guide their children through the digital world. We take your family’s privacy seriously, and we keep to the data we genuinely need to run the service. This policy explains what we collect, why, who we share it with, and the rights you have under UK data protection law.
      </p>

      <h2 style={H2}>Who we are</h2>
      <p style={P}>
        {companyLine() ? `${companyLine()} It` : 'Guided Childhood'} is the data controller for the information described here. You can reach us any time at <a href="mailto:hello@guidedchildhood.com" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>hello@guidedchildhood.com</a>.
      </p>

      <h2 style={H2}>What we collect</h2>
      <ul>
        <li style={LI}><strong>Your account:</strong> your name and email address, and your login details.</li>
        <li style={LI}><strong>About your child:</strong> a first name and an age band, so the pathway and lessons fit their stage. You can also add their birthday and their interests if you want to, and both are optional. The birthday is only used to move them into the next stage on the right day instead of you having to remember, and the interests only to make the scripts and lessons sound like your child rather than a generic one. We do not ask for a surname, a photo, or a school, and you can clear the birthday and the interests at any time in settings.</li>
        <li style={LI}><strong>What you tell us:</strong> the wellbeing check ins you record, the concerns you flag, and the questions you ask DiGi.</li>
        <li style={LI}><strong>How you use the app:</strong> the quests, lessons and scripts you complete, so we can show your progress and pick the next step.</li>
        <li style={LI}><strong>Payment:</strong> your subscription is handled by Stripe. We never see or store your card number.</li>
        <li style={LI}><strong>If you tell a friend:</strong> your share code, which friends joined with it and how far along they are, and the PayPal email you give us. We use the email only to send you your £5 rewards, and your friends never see it.</li>
      </ul>

      <h2 style={H2}>Your child’s information</h2>
      <p style={P}>
        Children do not have accounts and never log in. When you share a quest link with your child it is a private code that opens only their quests, with no way back to your account or anyone else’s. We hold the minimum about a child, a first name and an age band, plus a birthday and interests if you chose to add them, and only ever because you chose to add them. You are always in control of it and can remove it at any time. If your child uses Ask before you tap in their app and taps Tell my grown up, we keep which of the six worries they chose and when, so we can let you know. Nothing they read there is kept, there is nowhere to type, only you can see it, and it is deleted after 90 days.
      </p>

      <h2 style={H2}>How your child is doing, and why we ask</h2>
      <p style={P}>
        If you use the weekly check in, you tell us how your child seems: their mood, their sleep, how they are with friends, how they are after screens, and whether they are talking to you. You can add a note in your own words.
      </p>
      <p style={P}>
        This is the most personal thing we hold, and the law treats it that way too. It counts as health information, which means we only keep it if you have said yes to it specifically, separately from signing up. You will be asked plainly, before anything is saved, and nothing is written down until you have.
      </p>
      <p style={P}>
        We use it for one thing: so DiGi understands what your week has actually been like, and gives you advice that fits it rather than advice for a family you are not. It is never sold, never shared, and never used to make a judgement about your child. DiGi will tell you what you have logged and what has helped other families. It will not tell you what is wrong with your child, because that is not something an app should do and not something we would trust one to.
      </p>
      <p style={P}>
        Change your mind whenever you like. Turning it off stops us keeping any more, and asking us to delete what is there means it goes, properly. If you are worried about your child, please talk to your GP, and if it is urgent, NHS 111 or Childline on 0800 1111.
      </p>

      <h2 style={H2}>Why we use it, and our lawful bases</h2>
      <ul>
        <li style={LI}>To provide the service you signed up for (our contract with you).</li>
        <li style={LI}>To personalise DiGi and your pathway from what you have told us (your consent, which you can withdraw).</li>
        <li style={LI}>To keep what you record about how your child is doing, which is health information, we rely on your explicit consent, given separately and withdrawable at any time.</li>
        <li style={LI}>To send you service and lifecycle emails, which every email lets you unsubscribe from (legitimate interests).</li>
        <li style={LI}>To keep the service safe and improve it using aggregated, non identifying patterns (legitimate interests).</li>
      </ul>

      <h2 style={H2}>Who we share it with</h2>
      <p style={P}>
        We do not sell your data, ever. We use a small number of trusted providers who process it only on our instructions to run the service:
      </p>
      <ul>
        <li style={LI}><strong>Supabase</strong> and <strong>Vercel</strong> for secure database and hosting. Vercel also measures how fast our public pages load, with no cookie and nothing about who you are.</li>
        <li style={LI}><strong>Stripe</strong> for payments.</li>
        <li style={LI}><strong>PayPal</strong> to send referral rewards, if you have asked for one.</li>
        <li style={LI}><strong>Resend</strong> for our emails.</li>
        <li style={LI}><strong>PostHog</strong>, hosted in the EU, to count visits to our public pages and see how far parents get through the stage check, so we know which pages help. It sets no cookie, keeps nothing on your device, and does not know who you are. It never runs on your child’s pages or inside your account, and it never sees anything you type.</li>
        <li style={LI}><strong>Anthropic</strong> to power DiGi: your questions are sent to the AI model to generate a reply. They are not used to train the model, and they are not sold or shared beyond answering you.</li>
      </ul>

      <h2 style={H2}>If you ask us through Muse</h2>
      <p style={P}>
        You can ask DiGi questions inside Meta’s Muse assistant without a Guided Childhood account. Muse sends us your question and, if you give it, your child’s age, and we send back a next step and the words to say. We do not keep the question or the age. We count that a question was asked, and when, and nothing else. The one exception is safety: if our automatic check flags an answer, we keep that question and answer, with nothing that identifies you, so a person can review it. Please do not include your child’s name, school or where you live. What Muse itself keeps is covered by Meta’s own privacy policy, not this one.
      </p>

      <h2 style={H2}>If the police, a court or anyone else asks for your data</h2>
      <p style={P}>
        We only hand over information when the law requires it, such as a court order, a warrant or a request we are legally bound to answer. When a request comes in, this is what we do:
      </p>
      <ul>
        <li style={LI}><strong>Check it is real and lawful.</strong> We confirm who it comes from, that they have the authority to ask, and the legal basis they are relying on.</li>
        <li style={LI}><strong>Give only what it requires.</strong> If a request asks for more than the law allows, or more than it needs, we ask for it to be narrowed, and we refuse a request that is not lawful.</li>
        <li style={LI}><strong>Tell you.</strong> We let you know about a request for your information, unless the law forbids it or telling you would put a child at risk.</li>
        <li style={LI}><strong>Keep a record.</strong> We note every request, who made it, and exactly what we gave.</li>
      </ul>
      <p style={P}>
        We never hand over information because someone asked informally, and we never sell it or give it to anyone for marketing. Much of what you might expect us to hold, we simply do not keep, so there is often nothing to give.
      </p>

      <h2 style={H2}>How long we keep it</h2>
      <p style={P}>
        We keep your information while your account is open. Weekly check in entries are kept for two years and then removed, because guidance built on a week three years ago is not guidance, it is clutter. You can delete your account yourself at any time from Settings, and when you do it goes for good, your children's records with it, other than payment records we have to keep for six years because HMRC says so.
      </p>

      <h2 style={H2}>Your rights</h2>
      <p style={P}>
        Under UK GDPR you can ask to see the data we hold, correct it, delete it, restrict or object to how we use it, or receive a copy to take elsewhere. Email us and we will help. You also have the right to complain to the Information Commissioner’s Office at ico.org.uk, though we hope you will give us the chance to put things right first.
      </p>

      <h2 style={H2}>Cookies</h2>
      <p style={P}>
        We use only the essential cookies needed to keep you logged in and the site working. We do not use advertising or tracking cookies. The visit counting on our public pages works without any cookie at all.
      </p>
      <p style={P}>
        When you arrive through one of our own links, from a post, a newsletter or a school, a small cookie of ours remembers which link and which post it was for a few weeks, so we can count which posts help parents. It holds the name of the post, never anything about you, and it is not shared with anyone.
      </p>

      <h2 style={H2}>Security</h2>
      <p style={P}>
        Your data is encrypted in transit and held with reputable providers. No system is ever perfect, but we design for the least data, the fewest hands, and the strongest sensible protection.
      </p>

      <h2 style={H2}>Changes</h2>
      <p style={P}>
        If we change this policy we will update the date above and, for anything significant, tell you by email. Questions are always welcome at <a href="mailto:hello@guidedchildhood.com" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>hello@guidedchildhood.com</a>.
      </p>

      <p style={{ ...P, marginTop: '36px' }}>
        <Link href="/terms" style={{ color: 'var(--terracotta-dark)', fontWeight: 700 }}>Read our Terms →</Link>
      </p>
    </div>
  )
}
