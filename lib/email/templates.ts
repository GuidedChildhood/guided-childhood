// The lifecycle and nurture emails. Plain warm HTML in the butter and ink
// system, table based so every client renders it, Justin's voice
// throughout. No dashes in any copy.

import { EFCW_STRANDS } from '@gc/shared/efcw'
import type { WeeklyReview } from '@/lib/digi/weekly-review'
import type { MonthPace } from '@/lib/balance/pace'
import { SCHOOL_EVENTS, yearGroupFromDob } from '@/lib/learning/calendar'
import { transitionFor } from '@/lib/learning/transition'
import {
  bandedWrapper, eyebrow, friendMark, h1, linkList, rule, sectionHead, tickList, p as bp, verb,
  type Band,
} from '@/lib/email/blocks'
import { emailFriend, emailDigi } from '@/lib/email/friends'
import { APP_ORIGIN } from '@/lib/config/site'
import { isFounderRate, rateWords } from '@/lib/paywall/rate'
import type { Note } from '@/lib/email/note-content'
import type { MonthProgress } from '@/lib/email/month-progress'
import { bandWordOf, type MomentumBlock } from '@/lib/email/momentum'
import { bandOf } from '@/lib/concerns/bands'
import { BAND_WORDS } from '@/lib/concerns/outcome'

const INK = '#1A1A2E'
const INK_SOFT = '#52526A'
const INK_MUTED = '#8888A0'
const BUTTER = '#E9B949'
const BUTTER_DARK = '#C29018'
const CREAM = '#F9F8F6'
const BORDER = '#EAEAF0'

const APP = APP_ORIGIN

function button(label: string, url: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0"><tr><td style="background:${BUTTER};border-radius:16px;box-shadow:0 5px 0 ${BUTTER_DARK}">
    <a href="${url}" style="display:inline-block;padding:15px 32px;font-family:'IBM Plex Mono',Menlo,monospace;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${INK};text-decoration:none">${label}</a>
  </td></tr></table>`
}

// ── THE WORDS FOR THEIR OWN WORRY (28 November 2026) ────────────────────────
//
// The first emails used to be the same for everyone. Every parent who joined in
// the sixty days before this added a child, ticked their worries and never
// opened a script, so the welcome and day 2 emails now open with the script for
// a worry they gave us (lib/email/worry-script.ts picks it). The say line is cut
// at a whole sentence so a long one still reads as a line, not a wall.
/** `path` is where the button goes when the script page is not open to them (worryPath). */
export type EmailWorry = { worry: string; title: string; sayThis: string; sortOrder: number; path?: string }

function firstSentences(text: string, max = 240): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const parts = t.match(/[^.!?]+[.!?]+/g) ?? [t]
  let out = ''
  for (const part of parts) {
    if ((out + part).trim().length > max) break
    out += part
  }
  return (out.trim() || t.slice(0, max).replace(/\s+\S*$/, '')).trim()
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Labels that are a sentence on their own, said as something you can name. */
const SAID_AS: Record<string, string> = {
  'They get round the rules': 'getting round the rules',
  'What they come across online': 'what they see online',
}

/** A worry's label inside a sentence. Only the first letter drops, so "Endless
 *  YouTube" and "Morning TV" keep their capitals and "AI chatbots" is left alone. */
export function worryInSentence(label: string): string {
  const t = label.trim()
  return SAID_AS[t] ?? (/^[A-Z](?![A-Z])/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)
}

function worryBlock(w: EmailWorry, second = false): string {
  const worry = `<strong>${escapeHtml(worryInSentence(w.worry))}</strong>`
  const lead = second ? `You also told us ${worry} is hard.` : `You told us ${worry} is the hard one.`
  return p(`${lead} Here are the words for tonight, from <strong>${escapeHtml(w.title)}</strong>:`) +
    `<p style="margin:0 0 6px;padding:16px 18px;background:${CREAM};border-left:4px solid ${BUTTER};border-radius:12px;font-size:18px;line-height:1.55;color:${INK}">&ldquo;${escapeHtml(firstSentences(w.sayThis))}&rdquo;</p>` +
    button('Use it tonight', `${APP}${w.path ?? `/dashboard/scripts/${w.sortOrder}`}`)
}

// ── DAY 3: DID YOU TRY THE WORDS? (28 November 2026) ────────────────────────
//
// The habit review found nothing in the first week asked a parent whether the
// script worked: days 1 to 7 were a tour and a sales email. Asking is the
// feedback and review step the behaviour change evidence rates highest
// (Michie et al 2013), and the answer is the same rating the script page
// already records (/api/completions, worked), so DiGi learns from it too.
// Yes and Sort of are recorded on the script page the link opens; Not yet
// records nothing and simply puts the words back in front of them.
export function triedTheWordsEmail(params: { worry: EmailWorry; unsubscribe: string }): EmailContent {
  const { worry: w, unsubscribe } = params
  const base = `${APP}/dashboard/scripts/${w.sortOrder}`
  const worry = escapeHtml(worryInSentence(w.worry))
  const answer = (label: string, tried: string) =>
    `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 10px"><tr><td style="background:#fff;border:2px solid ${INK};border-radius:14px;box-shadow:0 3px 0 ${INK}">
    <a href="${base}?tried=${tried}" style="display:inline-block;padding:13px 24px;font-size:16px;font-weight:700;color:${INK};text-decoration:none">${label}</a>
  </td></tr></table>`
  return {
    subject: `Did you get to try the words for ${worry}?`,
    html: wrapper(
      heading('Did you get to try the words?') +
      p(`A few days ago you told us <strong>${worry}</strong> was the hard one, and we sent you <strong>${escapeHtml(w.title)}</strong>. One tap tells us how it went, and it shapes what DiGi suggests next.`) +
      answer('Yes, it helped', 'yes') +
      answer('Sort of', 'somewhat') +
      answer('Not yet', 'notyet') +
      p(`Not yet is a perfectly good answer. Most evenings do not go to plan, and the words will keep until the next one.`),
      unsubscribe,
    ),
  }
}

// ── DAY 1: HOW DID IT GO? (22 December 2026) ───────────────────────────────
//
// One question, five answers, no sign in (lib/asks/how-did-it-go.ts). Worded so
// it is true whether or not they opened anything we sent.
export function howDidItGoEmail(params: { worry: string; url: (band: number) => string; unsubscribe: string }): EmailContent {
  const worry = escapeHtml(params.worry.trim())
  const answer = (label: string, band: number) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px"><tr><td style="background:#fff;border:2px solid ${INK};border-radius:14px;box-shadow:0 3px 0 ${INK}">
    <a href="${params.url(band).replace(/&/g, '&amp;')}" style="display:block;padding:13px 20px;font-size:16px;font-weight:700;color:${INK};text-decoration:none">${label}</a>
  </td></tr></table>`
  return {
    subject: `How was last night? (${params.worry.trim()})`,
    html: wrapper(
      heading('How was last night?') +
      p(`You told us about <strong>${worry}</strong>. Whether or not you tried anything, how did it go? Tap one. You don&rsquo;t need to sign in.`) +
      BAND_WORDS.map((w, i) => answer(w, i + 1)).reverse().join('') +
      p(`We keep each answer, so you can see if it moves. If it was a bad night, the page you land on has more words to try.`),
      params.unsubscribe,
    ),
  }
}

// ── THE WORDS, SENT THE MOMENT THEY ASK (22 December 2026) ─────────────────
//
// The stage check offers to email the plan, and until now nothing was sent for
// at least a day. This is what they asked for, so it goes at once, once.
export function starterWordsEmail(params: { worry: string | null; sayThis: string; notThis: string; cta: string; unsubscribe: string }): EmailContent {
  const worry = params.worry ? worryInSentence(params.worry) : null
  return {
    subject: worry ? `The words for ${worry}` : 'The words to try first',
    html: wrapper(
      heading('Here are your words') +
      p(worry ? `You said <strong>${escapeHtml(worry)}</strong> is the one to start with. Try this the next time it comes up:` : `This is the one we&rsquo;d start with at their age. Anything in square brackets is yours to fill in:`) +
      `<p style="margin:0 0 16px;padding:16px 18px;background:${CREAM};border-left:4px solid ${BUTTER};border-radius:12px;font-size:18px;line-height:1.55;color:${INK};white-space:pre-line">&ldquo;${escapeHtml(params.sayThis)}&rdquo;</p>` +
      p(`<strong>Not this:</strong> ${escapeHtml(params.notThis)}`) +
      p(`Pick a calm moment, say it once, then let them answer.`) +
      p(`If you haven&rsquo;t finished making your account, the rest of the plan is waiting. It&rsquo;s free for 4 days and we don&rsquo;t ask for a card.`) +
      button('Open my plan', params.cta) +
      p(`If it doesn&rsquo;t work, reply and tell me what they said back. It comes to me.`),
      params.unsubscribe,
    ),
  }
}

// ── THE STARTER PACK BUTTON KNOWS WHO IS READING ────────────────────────────
//
// Justin, 15 October 2026, holding the printable email on his phone: "The link
// to the starter pack needs to be clever enough to know if already has an
// account."
//
// Every pre sign up email ended on "See the free starter pack", and so did the
// seven weekly teases a LAPSED member gets after their trial, because they reuse
// the same bank. Inviting somebody to go and start the thing they already have
// an account for is the product forgetting who they are, in writing.
//
// So a caller that knows the reader is a member says so, and the button becomes
// the way back into their own app. A caller that does not know (a lead) passes
// the signed click time link from starterCtaUrl, which checks again at the
// moment of the tap, because an account made the morning after the email was
// sent is invisible to any send time check.
export type Reader = 'lead' | 'member'

function starterButton(cta: string, reader: Reader = 'lead'): string {
  return reader === 'member'
    ? button('Open my app', `${APP}/dashboard`)
    : button('See the free starter pack', cta)
}

// A yes and a no of equal weight. A big butter YES next to a grey no is a
// leading question, and the whole point of asking is to find out whether to
// build the thing, not to collect the answer we hoped for.
function twoButtons(yesLabel: string, yesUrl: string, noLabel: string, noUrl: string): string {
  const cell = (label: string, url: string, bg: string, border: string, colour: string) =>
    `<td style="padding-right:10px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${bg};border:1.5px solid ${border};border-radius:16px">
      <a href="${url}" style="display:inline-block;padding:14px 22px;font-family:'IBM Plex Mono',Menlo,monospace;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:${colour};text-decoration:none">${label}</a>
    </td></tr></table></td>`
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0"><tr>
    ${cell(yesLabel, yesUrl, BUTTER, BUTTER_DARK, INK)}
    ${cell(noLabel, noUrl, '#ffffff', '#EAEAF0', INK)}
  </tr></table>`
}

function wrapper(body: string, unsubscribe: string, why = 'You get these because you joined Guided Childhood.', preview = ''): string {
  return `<!doctype html><html><body style="margin:0;padding:0;background:${CREAM}">
  ${preview ? `<div style="display:none;max-height:0;overflow:hidden">${preview}</div>` : ''}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};padding:32px 16px"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border:1px solid ${BORDER};border-radius:20px">
      <tr><td style="padding:36px 32px 8px">
        <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:20px">Guided Childhood</div>
        <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.7;color:${INK}">
        ${body}
        </div>
      </td></tr>
      <tr><td style="padding:8px 32px 32px">
        <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:${INK_SOFT}">Justin<br><span style="color:${INK_MUTED};font-size:13px">Founder, Guided Childhood · Bath, UK</span></div>
      </td></tr>
    </table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px"><tr><td style="padding:18px 8px;text-align:center">
      <span style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;color:${INK_MUTED}">
        ${why}
        <a href="${unsubscribe}" style="color:${INK_MUTED}">Stop the emails</a>
      </span>
    </td></tr></table>
  </td></tr></table>
</body></html>`
}

function heading(text: string): string {
  return `<h1 style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:24px;font-weight:800;line-height:1.2;color:${INK};margin:0 0 18px">${text}</h1>`
}

function p(text: string): string {
  return `<p style="margin:0 0 16px">${text}</p>`
}

export interface EmailContent {
  subject: string
  html: string
}

// 1 · Welcome, sent the moment onboarding completes
// ── 1 · THE WELCOME ─────────────────────────────────────────────────────────
//
// Rewritten 2 January 2027 (Justin: "the most researched best welcoming email we
// can create"). The research, and what each line is there for, is in
// plans/2027-01-02-best-welcome-email.md. In short:
//
//   their own worry first   advice fitted to the family beat generic advice
//   when, not only what     deciding the moment is what gets a plan carried out
//   why, and encouragement  a tip on its own did less than a tip with both
//   one button              the old one had two and a list of five features
//   a person, and a reply   his own true story (founder-context.md, DiGi)
//
// It used to say a child would be "safe online" by sixteen. We never promise
// that. welcome-now.test.ts holds the rules.
export function welcomeEmail(params: {
  /** Their first name, or null when all we have is an email address (lib/email/parent-name). */
  parentName: string | null
  childName: string
  unsubscribe: string
  /** The script for the worry they ticked, when we have one. Leads the email. */
  worry?: EmailWorry | null
  /** They were emailed these same words as they signed up (app/api/starter/lead). */
  hadTheWords?: boolean
  /** "Wednesday 6 January", only while free days are running with no card taken. */
  freeUntil?: string | null
}): EmailContent {
  const { parentName, childName, unsubscribe, worry, hadTheWords, freeUntil } = params
  const named = worry ? worryInSentence(worry.worry) : ''
  const subject = `Welcome. First up: ${named}`
  const say = worry ? firstSentences(worry.sayThis) : ''
  const first = worry
    ? p(hadTheWords
        ? `You&rsquo;ve already had our words for <strong>${escapeHtml(named)}</strong>. Here they are again:`
        : `You told us about <strong>${escapeHtml(named)}</strong>, so let&rsquo;s start there. Say this, or something close to it:`) +
      `<p style="margin:0 0 16px;padding:16px 18px;background:${CREAM};border-left:4px solid ${BUTTER};border-radius:12px;font-size:18px;line-height:1.55;color:${INK}">&ldquo;${escapeHtml(say)}&rdquo;</p>` +
      (say.includes('[') ? p(`Anything in square brackets is yours to fill in.`) : '') +
      p(`<strong>Now pick your moment.</strong> Something like: &ldquo;When we&rsquo;re clearing up after tea, I&rsquo;ll say it.&rdquo; People who decide when they&rsquo;ll do a thing are more likely to do it.`) +
      button('See the whole script', `${APP}${worry.path ?? `/dashboard/scripts/${worry.sortOrder}`}`) +
      p(`That&rsquo;s all for today. The rest of the app can wait.`)
    : p(`Let&rsquo;s start with one question: how are things with screens right now? It takes a couple of minutes, and it helps us fit what we show you to ${escapeHtml(childName)}.`) +
      button('Answer the first question', `${APP}/dashboard/setup`) +
      p(`That&rsquo;s all for today. The rest of the app can wait.`)
  return {
    subject: worry && subject.length <= 50 ? subject : 'Welcome. Start with one small thing',
    html: wrapper(
      heading(parentName ? `Hello ${escapeHtml(parentName)}, and welcome.` : 'Hello, and welcome.') +
      first +
      p(`I&rsquo;m Justin. I built this. When one of my children was about four, I had to stop a dance video. They got very upset, and I threatened to take away Saturday football. Straight away I knew that wasn&rsquo;t right. But what should I have said? That question is part of why this exists.`) +
      p(worry
        ? `You won&rsquo;t get it right every time either. If it goes badly, reply and tell me what they said back. It comes to me.`
        : `If you get stuck, reply and tell me what&rsquo;s happening at home. It comes to me.`) +
      (freeUntil ? p(`Your free days run until ${freeUntil}. We haven&rsquo;t asked for a card, so nothing gets charged unless you pick a plan.`) : ''),
      unsubscribe,
      undefined,
      worry ? 'What to say, and when to say it.' : 'One question to begin with.',
    ),
  }
}

// 1b · Day 1, their app tonight (27 November 2026)
//
// The only trial email about the child's side. The jobs, the stars and the
// timer run on it, and the existing nudge for it arrives on day fourteen, ten
// days after a four day trial has ended. Sent the morning after joining, only
// to a family with a child old enough who has never opened their app and has
// not said no to a device (lib/handover/settled childrenAwaitingApp). The
// button opens the jobs page with the QR code already up.
export function openTheirAppEmail(params: { childNames: string[]; unsubscribe: string }): EmailContent {
  const names = params.childNames.filter(n => n && n !== 'Your child')
  const who = names.length === 0 ? 'your child' : names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  const theirs = names.length > 1 ? 'their own app' : 'their app'
  return {
    subject: `Tonight: open ${who === 'your child' ? 'their' : `${who}'s`} app`,
    html: wrapper(
      heading(`Tonight, open ${theirs} with ${who}.`) +
      p(`Everything you set up yesterday runs on it. The jobs you picked, the stars they earn, and a timer you can both see, so screen time ends because the timer says so, not because you are the bad guy.`) +
      p(`<strong>It takes two minutes.</strong> Open the link below on your phone, scan the QR code with their tablet or phone, and sit with them while they look round. Doing it together is half the point.`) +
      button('Show the QR code', `${APP}/dashboard/quests?share=1`) +
      p(`If ${names.length > 1 ? 'they do not have' : `${who} does not have`} a device of their own, that is fine. The star chart prints for the fridge, and you can tell us in Jobs so we stop asking.`),
      params.unsubscribe
    ),
  }
}

// 2 · Day 2, the stage guide
export function day2StageEmail(params: {
  childName: string
  stageName: string
  stageFocus: string
  unsubscribe: string
  /** Only when the child genuinely has one. See lib/email/friends.ts. */
  stageId?: number | null
  /** A second worry they ticked, when we have a script for it. Leads the email. */
  worry?: EmailWorry | null
}): EmailContent {
  const { childName, stageName, stageFocus, unsubscribe, stageId, worry } = params
  // THIS email earns a Friend: it is the one whose entire subject is the stage,
  // and the Friend is what marks a stage everywhere else in the product.
  const friend = emailFriend(stageId)
  return {
    subject: `What the ${stageName} stage is really about`,
    html: wrapper(
      heading(`${childName} ${verb(childName, 'is', 'are')} in the ${stageName} stage.`) +
      (worry ? worryBlock(worry, true) : '') +
      (friend ? friendMark({
        src: friend.src,
        alt: friend.alt,
        line: `This is ${friend.name}, who marks the ${stageName} stage. ${childName} will meet them on the road and on their passport.`,
      }) : '') +
      p(`Here is the one sentence version: ${stageFocus}.`) +
      p(`Every script, weekly action and DiGi answer you get is calibrated to this stage. Not generic advice for children, the right move for this age, right now.`) +
      button('See my stage pathway', `${APP}/dashboard/pathway`) +
      p(`Five minutes on the pathway page and you will know exactly where you are and what comes next.`),
      unsubscribe
    ),
  }
}

// 3 · Day 3, the full tour: every service, one line each, one link each.
// Every earlier email is about ONE thing. This is the only one that
// walks through everything on offer, step by step, so nothing gets
// missed inside the app itself.
export function day3TourEmail(params: {
  parentName: string
  childName: string
  unsubscribe: string
}): EmailContent {
  const { parentName, childName, unsubscribe } = params
  const step = (num: number, title: string, body: string, label: string, url: string): string =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px">
      <tr>
        <td width="34" valign="top" style="padding-right:12px">
          <div style="width:26px;height:26px;border-radius:50%;background:${BUTTER};color:${INK};font-family:'IBM Plex Mono',Menlo,monospace;font-weight:700;font-size:13px;text-align:center;line-height:26px">${num}</div>
        </td>
        <td valign="top">
          <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;color:${INK};margin-bottom:4px">${title}</div>
          <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:${INK_SOFT};margin-bottom:8px">${body}</div>
          <a href="${url}" style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:12px;font-weight:700;letter-spacing:0.04em;color:${BUTTER_DARK};text-decoration:none">${label} →</a>
        </td>
      </tr>
    </table>`

  return {
    subject: `Everything Guided Childhood does for ${childName}, in one email`,
    html: wrapper(
      heading(`${parentName}, here is the whole toolkit.`) +
      p(`Three days in, so here is every piece in one place, what each one is for and where to find it. Save this one, it works as a map any time you are not sure where something lives.`) +
      step(1, 'Scripts', `The exact words for the moment you are in: what to say, what not to say, and why it works. This is the one to open when a screen fight is happening right now.`, 'Open scripts', `${APP}/dashboard/scripts`) +
      step(2, 'DiGi', `Your evidence led guide for the question too small for a professional and too specific for a book. Ask it anything about ${childName} and screens, any time.`, 'Ask DiGi', `${APP}/dashboard/digi`) +
      step(3, 'Family Quests', `${childName}'s everyday jobs, packing a bag, getting dressed, being kind, earn stars. Stars buy the screen time you both agree on. They tick, you approve.`, 'Set up quests', `${APP}/dashboard/quests`) +
      step(4, 'Family Agreement', `The rules decided together, not handed down, covering screens off time, where devices sleep, and what happens when something goes wrong. Signed by both of you.`, 'Build your agreement', `${APP}/dashboard/agreement`) +
      step(5, 'School emails, caught automatically', `Forward school emails to your private address and PE kit days, forms and deadlines land as reminders here, straight into the platform, never buried in an inbox.`, 'Connect your school', `${APP}/dashboard/school`) +
      step(6, 'Your Progress page', `Streaks, wellbeing signals and where ${childName} sits on the pathway to 16, all in one view. This is the page that answers is it working.`, 'See your progress', `${APP}/dashboard/pathway#is-it-working`) +
      step(7, 'Help now', `The gold button at the bottom of every screen. Mid meltdown, tap it, pick the situation, the calm script is on screen in seconds.`, 'Open the dashboard', `${APP}/dashboard`) +
      p(`Every one of these is built on the actual research on kids, screens and growing up online, not opinion. More on that another time.`),
      unsubscribe
    ),
  }
}

// 4 · Day 4, the DiGi nudge
export function day4DigiEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'The 11pm question',
    html: wrapper(
      heading(`The question you cannot ask anyone else.`) +
      p(`Every parent has one. The thing with ${childName} and screens that feels too small for a professional and too specific for a book.`) +
      p(`That is exactly what DiGi is for. Ask it the real question, the messy one, at 11pm if that is when it surfaces. It knows ${childName}'s stage and it answers with the actual words to say, not theory.`) +
      button('Ask DiGi now', `${APP}/dashboard/digi`),
      unsubscribe
    ),
  }
}

// 4 · Day 7, founder rate with the live counter
export function day7FounderEmail(params: {
  remaining: number
  unsubscribe: string
}): EmailContent {
  const { remaining, unsubscribe } = params
  return {
    subject: `${remaining} founding places left`,
    html: wrapper(
      heading(`You have been here a week.`) +
      p(`So here is the honest pitch, once, and then I will stop mentioning it.`) +
      p(`The first 50 families lock in £7.99 a month for life. The price never rises for you, whatever the platform grows into. Right now <strong>${remaining} of the 50 places are left</strong>, and the counter is real, it is enforced in the code.`) +
      p(`That unlocks every stage as your child grows, unlimited DiGi, all 300 plus scripts, the wellbeing tracker and the family agreement builder.`) +
      button('Claim a founding place', `${APP}/dashboard/upgrade`) +
      p(`And if now is not the moment, the app waits for you. Nothing you set up is lost.`),
      unsubscribe
    ),
  }
}

// ── The service drip ──
// One benefit email per service, spaced through the second week and each only
// sent when that service is NOT set up yet, so it is a genuine "here is why,
// here is where" nudge and never nags about something already done. Justin's
// voice, benefit first, one clear door.

// Child's own app on their device
export function childPhoneEmail(params: { childName: string; unsubscribe: string }): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: `Give ${childName} their own version`,
    html: wrapper(
      heading(`${childName} can have their own app.`) +
      p(`${childName} ${verb(childName, 'opens', 'open')} their own screen and ${verb(childName, 'sees', 'see')} their jobs, ${verb(childName, 'ticks', 'tick')} them off, and ${verb(childName, 'watches', 'watch')} their stars grow into screen time they earned.`) +
      p(`No app store, no logins, nothing to install. You hold up a code, they point their tablet or phone at it, and they are in. You approve everything from your side, and there is nothing they can break.`) +
      button('Set up their app', `${APP}/dashboard/quests`) +
      p(`For a little one with no device, the same app opens on your phone and you do it together.`),
      unsubscribe
    ),
  }
}

// Family Quests and earned screen time
export function screenTimeEmail(params: { childName: string; unsubscribe: string }): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'Screen time, without the fight',
    html: wrapper(
      heading(`Turn screen time into something earned.`) +
      p(`The daily battle usually comes from screens being a thing you give or take away. Family Quests flips it: ${childName}'s everyday jobs earn stars, stars buy the minutes you both agreed, and ${childName} ${verb(childName, 'chooses', 'choose')} when to spend them.`) +
      p(`No timer standoff, no nagging. When the time is up, their own screen says so, and yours gets a quiet heads up too. When they have run out, the answer is never a telling off, it is do another job.`) +
      button('Set up quests and screen time', `${APP}/dashboard/quests`) +
      p(`This is the bit backed by the research on self regulation: a child who earns and spends their own time learns to manage it.`),
      unsubscribe
    ),
  }
}

// Watch together lessons
export function lessonsEmail(params: { childName: string; unsubscribe: string }): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'Five minutes that does the hard talk for you',
    html: wrapper(
      heading(`The talks you dread, done in five minutes.`) +
      p(`Comparison, strangers, staying kind online, knowing when to stop. Big talks, and hard to start. The lessons do the starting for you.`) +
      p(`Short films you watch together on your device, or send straight to ${childName}'s phone to play on their own. Each one lands one idea in ${childName}'s language, then earns them a star for finishing.`) +
      button('Watch one together', `${APP}/dashboard/lessons`) +
      p(`No lecture from you needed. DiGi even nudges you the next one when the time is right.`),
      unsubscribe
    ),
  }
}

// School reminders
// Justin, 9 August 2026: "the school alerts system is not set up yet so maybe
// we could say coming soon but let us know if this is a feature you would
// use."
//
// It said "sorted" and "add your weekly routines once" about something that
// does not exist yet, with a button to a page that cannot do it. That is the
// worst kind of email: it spends trust it has not earned, and the parent finds
// out at the click. Now it describes the idea in the future tense and asks the
// one question worth asking before building it.
//
// Two links rather than a reply, because a reply cannot be counted, it lands
// in an inbox somebody has to read, and hardly anybody writes a sentence to
// answer yes or no. The yes list is also exactly who to tell when it ships.
export function schoolRemindersEmail(params: {
  childName: string; unsubscribe: string; yesUrl: string; noUrl: string
}): EmailContent {
  const { childName, unsubscribe, yesUrl, noUrl } = params
  return {
    subject: 'Would you use this one?',
    html: wrapper(
      heading(`PE kit, forms and deadlines, coming soon.`) +
      p(`Here is the idea. You add your weekly routines once, or forward a school email to a private address, and the night before you get a reminder while there is still time to pack the bag or sign the form. The child friendly ones would reach ${childName} too, so the swimming kit becomes their job rather than something you carry in your head.`) +
      p(`It is not built yet, and before we build it we would rather know whether you actually want it. One tap, either way, and it genuinely decides what we do next.`) +
      twoButtons('Yes, I would use this', yesUrl, 'Not for me', noUrl) +
      p(`Either answer helps. If it is a yes, you will be the first to know when it lands.`),
      unsubscribe
    ),
  }
}

// Family agreement
export function familyAgreementEmail(params: { childName: string; unsubscribe: string }): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'The rules that actually stick',
    html: wrapper(
      heading(`Agree the screen rules together, once.`) +
      p(`Rules handed down get fought. Rules a child helped write get kept. The family agreement walks you both through five short talks: screens off times, where devices sleep at night, what happens when something goes wrong, and turns them into one simple sheet you both sign.`) +
      p(`It takes one sitting with ${childName}, and it ends the daily renegotiation because the answer is already agreed and on the wall.`) +
      button('Build your agreement', `${APP}/dashboard/agreement`) +
      p(`Not a contract to police them. A promise you make to each other.`),
      unsubscribe
    ),
  }
}

// 5 · Weekly digest with the child's progress
export function weeklyDigestEmail(params: {
  childName: string
  stageName: string
  scriptsDoneTotal: number
  scriptsDoneThisWeek: number
  unsubscribe: string
  // The one balance signal worth reaching a parent who has not opened the app:
  // the young age phone flag. Optional, and deliberately the only screen time
  // line in the weekly digest, so the parent is never marked on the clock every
  // week. Rendered as a calm note with its own link when present.
  balanceNote?: string | null
  // One service a week, chosen by lib/email/spotlights.ts. It lives inside this
  // email rather than in one of its own on purpose: the digest already arrives
  // weekly, already carries the unsubscribe, and already has the parent's
  // attention. A second weekly send is how a list starts opting out.
  //
  // Absent when a parent has seen them all, and a digest with no spotlight is a
  // perfectly good digest. Never repeated, or the section teaches itself to be
  // skipped.
  spotlight?: { title: string; body: string; cta: string; href: string } | null
  // Each child's passport page in one row (passport journey plan, PR 3,
  // 17 October 2026): the page's one count and its one next step, from
  // lib/pathway/passport-today.ts, the same words as the passport card on
  // Home. Every child, per Justin's 18 August rule for weekly summaries.
  passport?: {
    line: string; nextLine: string; href: string; img: string; pace?: string | null; recordHref?: string | null
    // A way through a long page (lib/pathway/catchup-plan.ts, 15 December
    // 2026). At most one row carries it, chosen by the route.
    plan?: { heading: string; week: string; talks: string | null; lessons: string | null; why: string; talksHref: string } | null
  }[] | null
  // Every child's name. With two or more, the email is framed as the family's
  // (15 December 2026): it carried each child's page under a subject and a
  // heading that named only the lead child, so it read as one child's digest
  // with a sibling's page mixed in. One child reads exactly as before.
  kidNames?: string[] | null
}): EmailContent {
  const { childName, stageName, scriptsDoneTotal, scriptsDoneThisWeek, unsubscribe, balanceNote, spotlight, passport } = params
  const names = (params.kidNames ?? []).filter(Boolean)
  const family = names.length > 1
  const allNames = family
    ? (names.every(n => n !== 'your child') ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : 'your children')
    : childName
  const planBlock = (pl: NonNullable<NonNullable<typeof passport>[number]['plan']>) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px;background:#fff;border:1.5px solid ${INK};border-radius:12px"><tr><td style="padding:12px 14px;font-family:'Nunito',Helvetica,Arial,sans-serif;color:${INK}">
       <div style="font-size:15px;font-weight:800;line-height:1.3;margin-bottom:6px">${pl.heading}</div>
       <div style="font-size:14px;line-height:1.55;margin-bottom:6px">${pl.week}</div>
       ${pl.lessons ? `<div style="font-size:14px;line-height:1.55;margin-bottom:6px">${pl.lessons}</div>` : ''}
       ${pl.talks ? `<div style="font-size:14px;line-height:1.55;margin-bottom:6px">${pl.talks} <a href="${pl.talksHref}" style="color:${INK};font-weight:700">See the talks</a></div>` : ''}
       <div style="font-size:14px;line-height:1.55;color:#4A3B25">${pl.why}</div>
     </td></tr></table>`
  const passportRows = passport && passport.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 22px;background:#FEF7E0;border:2px solid ${INK};border-radius:16px"><tr><td style="padding:16px 18px 6px">
         <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:6px">The passport</div>
         ${passport.map(r => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px"><tr>
           <td width="52" valign="top" style="padding:2px 12px 0 0"><img src="${r.img}" width="44" height="44" alt="" style="display:block;border-radius:50%;background:#fff;border:2px solid ${INK}"></td>
           <td valign="top" style="font-family:'Nunito',Helvetica,Arial,sans-serif;color:${INK}">
             <div style="font-size:17px;font-weight:800;line-height:1.3">${r.line}</div>
             <div style="font-size:15px;line-height:1.55;margin-top:2px">${r.nextLine} <a href="${r.href}" style="color:${INK};font-weight:700">Open the passport</a></div>
             ${r.pace ? `<div style="font-size:14px;line-height:1.5;margin-top:4px;color:#4A3B25">${r.pace}${r.recordHref ? ` <a href="${r.recordHref}" style="color:${INK};font-weight:700">Print the steps</a>` : ''}</div>` : ''}
           </td></tr></table>${r.plan ? planBlock(r.plan) : ''}`).join('')}
       </td></tr></table>`
    : ''
  const weekLine = scriptsDoneThisWeek > 0
    ? `You used ${scriptsDoneThisWeek === 1 ? 'one script' : `${scriptsDoneThisWeek} scripts`} this week. That is ${scriptsDoneThisWeek === 1 ? 'a real conversation' : 'real conversations'} that went differently because you had the words.`
    : `No scripts this week. No guilt about that, life happens. One two minute script tonight puts the week back on track.`
  return {
    subject: family ? `Your family's week on the pathway` : `${childName}'s week on the pathway`,
    html: wrapper(
      heading(`Your week with ${allNames}.`) +
      passportRows +
      p(weekLine) +
      p(family
        ? `All together you have completed <strong>${scriptsDoneTotal === 1 ? 'one script' : `${scriptsDoneTotal} scripts`}</strong>. Every one of them is a pattern your children will carry into the next stage.`
        : `All together you have completed <strong>${scriptsDoneTotal === 1 ? 'one script' : `${scriptsDoneTotal} scripts`}</strong> on the ${stageName} stage. Every one of them is a pattern ${childName} will carry into the next stage.`) +
      (balanceNote ? p(balanceNote) + button('See the balance', `${APP}/dashboard/stats`) : '') +
      button('Open this week’s script', `${APP}/dashboard/scripts/recommended`) +
      p(`Ten minutes this week. That is the whole ask.`) +
      // Set apart from the week's own news by a rule and a tint, so it reads as
      // one extra thing worth knowing rather than as more of the report.
      (spotlight
        ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:32px 0 8px;border-top:1px solid ${BORDER}"><tr><td style="padding:26px 0 0">
             <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:10px">Something you already have</div>
             <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:20px;font-weight:800;line-height:1.25;color:${INK};margin:0 0 12px">${spotlight.title}</div>
             <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.7;color:${INK}">${spotlight.body}</div>
             ${button(spotlight.cta, spotlight.href)}
           </td></tr></table>`
        : ''),
      unsubscribe
    ),
  }
}

// 10 · The weekly note to a parent who said yes to emails and has not joined
// (lib/email/note-plan.ts has when, lib/email/note-content.ts has the words).
// It replaced the generic "start the free trial" nudge on 22 December 2026.
export function interestNoteEmail(params: { note: Note; cta: string; unsubscribe: string }): EmailContent {
  const { note, cta, unsubscribe } = params
  const source = note.sources
    .map(s => `<a href="${escapeHtml(s.url)}" style="color:${INK_SOFT}">${escapeHtml(s.name)}</a>`).join('<br>')
  return {
    subject: note.subject,
    html: wrapper(
      `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(note.preview)}</div>` +
      heading(escapeHtml(note.subject)) +
      note.paragraphs.map(t => p(escapeHtml(t))).join('') +
      (note.tryThis ? p(`<strong>Try this:</strong> ${escapeHtml(note.tryThis)}`) : '') +
      (note.say ? `<p style="margin:0 0 16px;padding:16px 18px;background:${CREAM};border-radius:12px;font-size:18px;line-height:1.55;color:${INK}">&ldquo;${escapeHtml(note.say)}&rdquo;</p>` : '') +
      p(`${escapeHtml(note.inApp)} It&rsquo;s free for 4 days and we don&rsquo;t ask for a card.`) +
      button('See the plan for their age', cta) +
      (source ? `<p style="margin:0 0 16px;font-size:13px;line-height:1.6;color:${INK_SOFT}">Where the figures come from:<br>${source}</p>` : ''),
      unsubscribe,
      'You asked for these notes.',
    ),
  }
}

// 8 · Trial ending, the gentle nudge two days before a no card trial runs
// out. No pressure, a reminder of what they would keep, one clear door.
export function trialEndingEmail(params: {
  childName: string
  /** From trialEndsWord in lib/email/lifecycle.ts: today, tomorrow or in N days. */
  when: string
  unsubscribe: string
}): EmailContent {
  const { childName, when, unsubscribe } = params
  return {
    subject: `Your free trial ends ${when}`,
    html: wrapper(
      heading('A quick heads up.') +
      p(`Your free trial ends ${when}. No card was taken, so nothing happens automatically, this is just so it does not catch you out.`) +
      p(`If it has helped with ${childName}, keeping it means the daily moments, the scripts for the hard conversations, and DiGi whenever you need the words all stay on.`) +
      button('Keep everything on', `${APP}/dashboard/upgrade`) +
      // WHAT ACTUALLY HAPPENS ON DAY FIVE, corrected 14 August 2026. This line
      // promised a free tier to fall back to, and migration 187 closed it: the
      // app locks and everything waits behind the membership. Setting an
      // expectation the product then breaks is worse than the news itself, and
      // a parent who plans around it finds out the hard way.
      p(`And if the timing is not right, that is completely fine. Everything you have done is saved and waiting, and it all comes straight back whenever you join.`),
      unsubscribe
    ),
  }
}

// 8b · THE DAY 3 PRE CHARGE REMINDER, path one only.
//
// Justin, 14 August 2026: "Send a reminder email on day 3, before the first
// charge. UK subscription rules under the new consumer act expect a pre charge
// reminder."
//
// He is right, and the rule is worth stating because it decides how this is
// sent as well as what it says. The Digital Markets, Competition and Consumers
// Act 2024 is built around a parent never being charged by surprise at the end
// of something free, so the reminder has to reach them BEFORE the money moves
// and it has to say the amount, the date, and how to stop it. That makes it a
// transactional email, not a marketing one: the cron sends it whatever the
// programme throttle says and whatever their marketing preference is, exactly
// like a receipt, because suppressing it is the one outcome the rule exists to
// prevent. See the pre charge pass in app/api/email/cron/route.ts.
//
// It sells nothing. A parent who reads this and cancels is a parent who was
// going to cancel anyway, and finding out here rather than on a bank statement
// is the difference between a decision and a dispute.
export function founderPrechargeEmail(params: {
  childName: string
  /** When the free days end, already formatted for a UK reader. */
  chargeDate: string
  unsubscribe: string
  /** The Stripe tier on the subscription. A card trial after the fifty is standard, not founder. */
  tier?: string | null
}): EmailContent {
  const { childName, chargeDate, unsubscribe } = params
  const standard = !isFounderRate(params.tier)
  return {
    subject: `Your first payment is on ${chargeDate}`,
    html: wrapper(
      heading('Before anything is charged.') +
      p(`Your free days end on <strong>${chargeDate}</strong>, and that is when your ${standard ? 'membership' : 'founder rate'} starts: <strong>${rateWords(params.tier)}</strong>, on the card you added when you joined. Nothing has been taken yet.`) +
      p(standard
        ? `You do not need to do anything. It carries on ${params.tier === 'annual' ? 'year by year' : 'month by month'}, and you can cancel in one tap whenever you like.`
        : `You do not need to do anything. It carries on, and £7.99 is your price for life, whatever the platform grows into and whatever it costs anybody joining later.`) +
      p(`If it is not right for ${childName}, cancel before ${chargeDate} and you pay nothing at all. It is one tap in Settings, no forms and no phone call.`) +
      button('See my plan', `${APP}/dashboard/settings`) +
      p(standard ? `Either way, thank you for giving it a proper go. That genuinely matters at this end.` : `Either way, thank you for being one of the first fifty families. That genuinely matters at this end.`),
      unsubscribe
    ),
  }
}

// 9 · Win back, sent once a short while after a trial lapses unpaid. Warm,
// no guilt, the door left open.
//
// And the one tap question (Justin, 28 November 2026: "a poll?"). This is the
// first email every lapsed family gets, so it is where we ask what stopped
// them. The question page is the same one the stalled ask uses
// (lib/asks/stalled.ts), so one tap is already an answer and the founder's
// page reads it. One of the answers is the price screen, which is what tells
// us whether an offer is needed at all.
export function winBackEmail(params: {
  childName: string
  askUrl: string
  /**
   * The one tap free week back (lib/comeback.ts), or null once it is used.
   * Justin, 12 December 2026: the offer came in the second and third win
   * backs, which put it about five weeks after a four day trial ended. It
   * leads here now, the first email after the lapse.
   */
  comebackUrl?: string | null
  unsubscribe: string
}): EmailContent {
  const { childName, askUrl, comebackUrl = null, unsubscribe } = params
  return {
    subject: comebackUrl ? 'A free week back, and one question' : 'The door is still open, and one question',
    html: wrapper(
      heading('No rush, just a hello.') +
      p(`Your free days wrapped up, and everything you set up for ${childName} is saved. No guilt here.`) +
      (comebackUrl
        ? p(`If the four days went by before you had a proper go, here is a free week back, on me. One tap opens the app again for seven days, no card, and nothing is charged when it ends.`) +
          p(`And can I ask one thing? What stopped you carrying on is the most useful thing I can learn right now. It is one tap, and I read every answer myself.`) +
          twoButtons('Give me a free week', comebackUrl, 'Tell me what stopped you', askUrl)
        : p(`Can I ask one thing? What stopped you carrying on is the most useful thing I can learn right now. It is one tap, and I read every answer myself.`) +
          twoButtons('Tell me what stopped you', askUrl, 'Pick up where I left off', `${APP}/dashboard/upgrade`)) +
      p(`One small thing this week is the whole idea. That is all it ever asks.`),
      unsubscribe
    ),
  }
}

// 7 · School reminder, the belt and braces channel alongside the push. A
// strong, specific subject so it stands out in a busy inbox, the list of
// what is due, and a plain link to fix it if DiGi picked it up wrong from a
// forwarded school email.
export function schoolReminderEmail(params: {
  titles: string[]
  adjustUrl: string
  unsubscribe: string
}): EmailContent {
  const { titles, adjustUrl, unsubscribe } = params
  const subject = titles.length === 1
    ? `Tomorrow: ${titles[0]} 🎒`
    : `Tomorrow for school: ${titles[0]} and ${titles.length - 1} more 🎒`
  const list = titles.map(t => `<li style="margin:0 0 6px">${t}</li>`).join('')
  return {
    subject,
    html: wrapper(
      heading('From school, due tomorrow.') +
      p('Here is what to sort tonight while it is still easy:') +
      `<ul style="margin:0 0 16px;padding-left:20px;font-size:16px;color:${INK}">${list}</ul>` +
      button('Open my school reminders', `${APP}/dashboard/school`) +
      p(`Not right, or DiGi picked it up wrong from an email? <a href="${adjustUrl}" style="color:${BUTTER_DARK};font-weight:700">Adjust or clear it here</a>.`),
      unsubscribe
    ),
  }
}

// 6 · Lead magnet delivery, sent the moment a parent asks for a free
// printable. Warm, short, and it points gently on to the free pathway
// without a hard sell. There is no account yet, so unsubscribe is a
// plain reply address rather than a signed link.
export function magnetEmail(params: {
  magnetTitle: string
  downloadUrl: string
  cta?: string
  /** What the download is, in one line. A multi page printable says so. */
  blurb?: string
  /** The other prints of it (Letter, ink saver, booklet), full URLs. */
  files?: { label: string; url: string }[]
  /** A member gets the way back into their app, never the starter pack pitch. */
  reader?: Reader
  /** They ticked the box for the five day series (13 November 2026): say what comes tomorrow. */
  seriesNext?: boolean
  /** How many emails that series is: five for a three page taster, fewer for a mini pack's (16 November 2026). */
  seriesDays?: number
}): EmailContent {
  const { magnetTitle, downloadUrl } = params
  const reader = params.reader ?? 'lead'
  const cta = params.cta ?? `${APP}/starter-pack`
  const blurb = params.blurb ?? 'It is one page, made to print and stick on the fridge. No login needed.'
  const more = params.files && params.files.length > 0
    ? p(`Also ready to print: ${params.files.map(f => `<a href="${f.url}" style="color:${BUTTER_DARK}">${f.label}</a>`).join(' · ')}`)
    : ''
  return {
    subject: `Your download: ${magnetTitle}`,
    html: wrapper(
      heading('Here is your download.') +
      p(`Thanks for grabbing <strong>${magnetTitle}</strong>. ${blurb}`) +
      button('Download the printable', downloadUrl) +
      (params.seriesNext ? p(`Tomorrow morning, page 1 comes to your inbox with one tip for using it. ${seriesCount(params.seriesDays ?? 5)} short emails, one a day, and the stop link is at the bottom of every one.`) : '') +
      more +
      p(`If the button does not work, paste this into your browser: <a href="${downloadUrl}" style="color:${BUTTER_DARK}">${downloadUrl}</a>`) +
      (reader === 'member'
        ? p(`Every printable is in your app too, next to the jobs and stars it goes with.`)
        : p(`This is the free front door to Guided Childhood. When you want the calm plan behind it, the starter pack picks the first small move for your child in about two minutes.`)) +
      starterButton(cta, reader),
      'mailto:hello@guidedchildhood.com?subject=Unsubscribe'
    ),
  }
}

// The family phone plan (2 January 2027), asked for on the stage check result
// or /free/phone-plan. The plan itself is the attached PDF. No child's name in
// here, ever: the name box is typed by whoever holds the form, so it only ever
// reaches the sheet, never an inbox's words (same rule as starterWordsEmail).
export function phonePlanEmail(params: {
  stageName: string
  ages: string
  consented: boolean
  /** Where it was asked for: the result page has done the stage check already. */
  from: 'result' | 'free'
  cta: string
  unsubscribe: string
}): EmailContent {
  return {
    subject: 'Your family phone plan',
    html: wrapper(
      heading('Here is your family phone plan.') +
      p(`It is attached as a PDF, made to print and put on the fridge. Every line in it comes from the Guided Childhood pathway for the ${params.stageName} stage (${params.ages.charAt(0).toLowerCase() + params.ages.slice(1)}).`) +
      p('<strong>Start with page 2 tonight.</strong> It has the words to say. Then agree page 1 together, and both sign it.') +
      (params.consented
        ? p('You said yes to an idea to try at home. One a week at most, and the stop link is at the bottom of every one.')
        : '') +
      p('When you want the plan to keep going, the app turns it into ten minute lessons, the words for the hard nights and a check in that shows what is getting better.') +
      button(params.from === 'free' ? 'Take the stage check' : 'Start free', params.cta),
      params.unsubscribe,
      'You get this because you asked for your family phone plan.',
      'Your plan is attached, ready to print.',
    ),
  }
}

// The series length in words, for the line under the download.
function seriesCount(n: number): string {
  return ['Three', 'Four', 'Five'][n - 3] ?? String(n)
}

// Minutes to a short label for the weekly review stats block.
function fmtMinsEmail(mins: number): string {
  const m = Math.max(0, Math.round(mins))
  const h = Math.floor(m / 60)
  const r = m % 60
  if (h <= 0) return `${r} min`
  if (r === 0) return `${h}h`
  return `${h}h ${r}m`
}

// The DiGi weekly catch up. The clever per family read the Sunday review
// already builds, turned into an email so it reaches a parent who lives in
// their inbox, not only the phone push: the week's own numbers, one warm note,
// one gentle watch for, and one thing to set up for next week. Nothing is
// shared or compared, the numbers are the family's own.
// ── THE MOMENTUM BLOCK (7 October 2026) ─────────────────────────────────────
//
// One nugget with its source, one line on why it works, one line for the
// parent. Picked in lib/email/momentum.ts, drawn here, under the family's
// own successes in both reviews. Nothing in it is a number without a name
// beside it, and a week with no fitting nugget simply has no nugget.
function momentumHtml(m: MomentumBlock): string {
  const eyebrow = (text: string) => `<div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:8px">${text}</div>`
  return `<div style="background:#fff;border:1px solid ${BORDER};border-radius:14px;padding:16px 18px;margin:0 0 20px">
    ${m.nugget
      ? `${eyebrow('Worth knowing this week')}
         <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;color:${INK};line-height:1.45">${m.nugget.finding}</div>
         <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:13px;color:${INK_MUTED};margin-top:6px">${m.nugget.source}${m.nugget.url ? ` · <a href="${m.nugget.url}" style="color:${BUTTER_DARK};font-weight:700;text-decoration:none">Read it</a>` : ''}</div>
         <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};line-height:1.5;margin-top:14px">${m.why.line}</div>`
      : `${eyebrow('Why it works')}
         <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};line-height:1.5">${m.why.line}</div>`}
    <div style="border-top:1px solid ${BORDER};margin-top:14px;padding-top:12px">
      ${eyebrow('For you, not the children')}
      <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};line-height:1.5">${m.support.line}</div>
      <div style="margin-top:10px">
        <a href="${m.support.href}" style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;font-weight:800;color:${BUTTER_DARK};text-decoration:none">${m.support.cta}</a>
      </div>
    </div>
  </div>`
}

export function weeklyReviewEmail(params: {
  parentName: string
  childLabel: string
  review: WeeklyReview
  unsubscribe: string
  poll?: { question: string; results: { label: string; pct: number }[]; total: number } | null
  /** What has actually moved, one line per worry, longest arc first. */
  movement?: { label: string; from: number; to: number; span: string }[] | null
  /** A nugget with its source, why it works, a line for the parent. See lib/email/momentum. */
  momentum?: MomentumBlock | null
  /** Worries still open or improving on the family's check in, so the email can say we are still on them. */
  openWorries?: number | null
}): EmailContent {
  const { childLabel, review, unsubscribe, poll, movement, momentum, openWorries } = params
  const s = review.stats
  const statRow = (label: string, value: string) => `<tr>
    <td style="padding:8px 4px;font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT}">${label}</td>
    <td style="padding:8px 4px;font-family:'IBM Plex Mono',Menlo,monospace;font-size:14px;font-weight:700;color:${INK};text-align:right">${value}</td>
  </tr>`
  const rows = [
    statRow('Jobs done', `${s.questsApproved}`),
    // Priced at each child's own star rate (migration 225), so the email and
    // the timer promise the same minutes.
    statRow('Stars earned', s.earnedMinutes ? `${s.starsEarned} (${fmtMinsEmail(s.earnedMinutes)})` : `${s.starsEarned}`),
    statRow('Screen time', s.deviceMinutes > 0 ? fmtMinsEmail(s.deviceMinutes) : 'none logged'),
    ...(s.lessonsDone.length ? [statRow('Lessons', `${s.lessonsDone.length}`)] : []),
    ...(s.momentsDone ? [statRow('Calm moments', `${s.momentsDone}`)] : []),
    statRow('Days you showed up', `${s.activeDays} of 7`),
    // The reward loop, so Sunday carries the star system story and not just
    // the work: stickers that landed in the book, the holiday pot moving, and
    // what tonight's unspent time is about to become.
    ...(s.newStickers && s.newStickers.length ? [statRow('New stickers', s.newStickers.slice(0, 3).join(', '))] : []),
    ...(s.holidayMinutes ? [statRow('Holiday pot', `${fmtMinsEmail(s.holidayMinutes)} banked`)] : []),
    ...(s.savedMinutes ? [statRow('Still unspent', fmtMinsEmail(s.savedMinutes))] : []),
  ].join('')

  return {
    subject: `${childLabel}'s week with DiGi`,
    html: wrapper(
      heading(`This week with ${childLabel}`) +
      p(review.summary) +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};border:1px solid ${BORDER};border-radius:14px;padding:8px 16px;margin:0 0 20px">${rows}</table>` +
      (s.savedMinutes
        ? p(`Time still unspent when Monday arrives turns into sticker book credits. The one who uses less gets more.`)
        : '') +

      // ── WHAT MOVED, and why it belongs in this email ──────────────────────
      //
      // Justin, 13 August 2026: "the check in movement and results into the
      // weekly summary email that already goes out. Numbers moving is the
      // payoff and it is currently invisible."
      //
      // He is right, and this was the gap that mattered most in the whole
      // loop. The table above is ACTIVITY: jobs done, stars, minutes, days
      // showed up. Every one of those is a measure of effort, and a parent
      // eight weeks in already knows they turned up. What they do not know,
      // because nothing has ever told them, is whether the thing they came
      // here worried about is any better. That number exists, they typed it in
      // themselves every week, and it has been sitting in a table nobody read
      // back to them.
      //
      // Effort in the first block, RESULT in this one. It sits above the watch
      // for and the suggestion deliberately: good news before homework.
      //
      // Per concern, never summed, for the same reason the page refuses to sum
      // them. Three at most, because this is an email and the page holds the
      // rest.
      (movement && movement.length > 0
        ? `<div style="background:#fff;border:1px solid ${BORDER};border-radius:14px;padding:16px 18px;margin:0 0 20px">
             <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:10px">What has moved</div>
             ${/* STACKED, not two columns. A label beside a fixed right hand
                   column is the obvious layout and it breaks on the first real
                   concern: "Gaming on school nights" against a 150px nowrap
                   column wrapped to four lines on a phone, while the number it
                   was meant to sit beside floated in the middle of them. Email
                   has no reliable media query to rescue that, so the label
                   takes the full width and the movement sits under it, which
                   holds at every width there is. */''}
             ${movement.slice(0, 3).map(m => `<div style="margin:0 0 12px">
               <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;color:${INK};line-height:1.3">${m.label}</div>
               <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:13px;font-weight:700;color:${m.to > m.from ? '#2F8F6B' : m.to < m.from ? '#C94F3D' : INK_SOFT};margin-top:2px">${bandOf(m.from) === bandOf(m.to) ? `holding at ${bandWordOf(bandOf(m.to))}` : `${bandWordOf(bandOf(m.from))} to ${bandWordOf(bandOf(m.to))}`}${m.span ? ` ${m.span}` : ''}</div>
             </div>`).join('')}
             <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:14px;color:${INK_MUTED};line-height:1.5;margin-top:10px">Your own numbers, one line each. Nothing here is added together or set against anyone else.</div>
             <div style="margin-top:12px">
               <a href="${APP}/dashboard/what-is-working" style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;font-weight:800;color:${BUTTER_DARK};text-decoration:none">See the whole picture &rsaquo;</a>
             </div>
           </div>`
        : '') +
      // The promise, every week, not once in seven (Justin, 8 October 2026:
      // the emails have to carry the same approach as the app). The
      // momentum block's "we ask the same question on purpose" line rotates;
      // this one is fixed, and only when there is something still open.
      (openWorries && openWorries > 0
        ? p(`${openWorries === 1 ? 'One worry is' : `${openWorries} worries are`} still open on ${childLabel}'s check in. We keep asking, and keep offering the next approach, until each one rests.`)
        : '') +
      (momentum ? momentumHtml(momentum) : '') +
      (review.watch_for ? p(`<strong>One thing to keep an eye on.</strong> ${review.watch_for}`) : '') +
      (review.suggestion ? p(`<strong>For next week.</strong> ${review.suggestion}`) : '') +
      // Once a month the community bite comes back as the crowd: what every
      // other family answered. The reassurance is the whole point, so it reads
      // as company rather than a chart.
      (poll && poll.total > 0
        ? `<div style="background:${CREAM};border:1px solid ${BORDER};border-radius:14px;padding:16px 18px;margin:0 0 20px">
             <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BUTTER_DARK};margin-bottom:6px">This month, across every family</div>
             <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:17px;font-weight:800;color:${INK};line-height:1.3;margin-bottom:12px">${poll.question}</div>
             ${poll.results.map(r => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px"><tr>
               <td style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};padding-right:10px">${r.label}</td>
               <td width="52" style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:14px;font-weight:700;color:${INK};text-align:right">${r.pct}%</td>
             </tr><tr><td colspan="2" style="padding-top:4px">
               <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFEDE8;border-radius:100px"><tr>
                 <td width="${r.pct}%" style="background:${BUTTER};border-radius:100px;font-size:0;line-height:6px">&nbsp;</td>
                 <td style="font-size:0;line-height:6px">&nbsp;</td>
               </tr></table>
             </td></tr></table>`).join('')}
             <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:13px;color:${INK_MUTED};margin-top:10px">${poll.total} ${poll.total === 1 ? 'family' : 'families'} answered. Whatever your week looked like, you are in good company.</div>
             <!-- THE WAY IN, which this section did not have.
                  The poll only lives on Home, and it disappears the moment it
                  is answered, so a parent who did not open the app that month
                  was never asked. This email then told them what every other
                  family said and gave them no way to be one of them. The
                  reassurance is the point of the section, and being counted is
                  most of the reassurance.
                  Worded so it costs nothing if they have already answered,
                  rather than asking per family whether they have, which would
                  be one more query per parent per send for a sentence. -->
             <div style="margin-top:12px">
               <a href="${APP}/dashboard" style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;font-weight:800;color:${BUTTER_DARK};text-decoration:none">Not added yours yet? It takes one tap &rsaquo;</a>
             </div>
           </div>`
        : '') +
      button('See the full week', `${APP}/dashboard`) +
      p(`These numbers are ${childLabel}'s own. Nothing here is shared or set against another family, it is just your week, read back to you.`),
      unsubscribe
    ),
  }
}

// The monthly screen time review.
//
// One number, one verdict, one thing to do, and nothing else. The weekly review
// is the rich one with jobs and stars and lessons; this is deliberately the
// opposite. A parent skimming an inbox should get the whole answer from the
// subject line, and the body should confirm it in about eight seconds.
//
// The verdict wording is the same VERDICT_LABEL the stats page uses, so the
// email and the app never disagree about whether a month was alright. Anything
// else would make the email untrustworthy, and an untrustworthy monthly email
// is worse than no monthly email.
//
// The colour follows the verdict rather than the brand, because a green block
// saying "well over the guide" is a mixed message, and this is the one email
// where the parent needs to read the temperature before the words.
/** One child's month, for the monthly balance email. */
export type MonthlyChild = {
  childLabel: string
  /**
   * OPTIONAL SINCE 18 SEPTEMBER 2026, and that is the point.
   *
   * A child with no logged screen time used to be dropped from this email
   * entirely, and a family where no child had any got no email at all. That
   * was right while the email was only about minutes. It is wrong now that it
   * also reports the worries, because the parent who never runs the timer is
   * exactly the parent whose worries are the only thing they came here for.
   */
  pace?: MonthPace | null
  /** The heaviest device of the month, when there was one. */
  heaviest?: { label: string; minutes: number } | null
  /** What moved this month: worries, lessons, stages. See lib/email/month-progress. */
  progress?: MonthProgress | null
  /** A nugget with its source, why it works, a line for the parent. See lib/email/momentum. */
  momentum?: MomentumBlock | null
}

// ── EVERY CHILD IN THE ONE EMAIL (18 August 2026) ──────────────────────────
//
// Justin: "emails need to have both children, or all 3, however many, in each
// email."
//
// This took one childLabel and one pace, and the route fed it the primary
// child, so a parent with two read a monthly verdict on their screen time with
// one of them silently missing. Sending two emails would have been worse, not
// more thorough: it is the same month, the same parent, the same two minutes of
// attention, and Justin has been clear that the household gets one email.
//
// So it takes a list. The subject names the child when there is one and the
// household when there are more, because "Olgie's screen time in July" is a lie
// on an email that is also about Teo.
export function monthlyBalanceEmail(params: {
  children: MonthlyChild[]
  monthLabel: string
  unsubscribe: string
}): EmailContent {
  const { children, monthLabel, unsubscribe } = params
  if (children.length === 0) {
    // Never reached from the cron, which skips a family with nothing logged.
    // Guarded anyway rather than indexing into an empty list.
    return { subject: `${monthLabel}, in one number`, html: wrapper(heading(`${monthLabel}`), unsubscribe) }
  }
  const many = children.length > 1

  const block = (c: MonthlyChild) => {
    const { childLabel, pace, heaviest, progress, momentum } = c
    const momentumBlock = momentum ? momentumHtml(momentum) : ''

    // ── WHAT MOVED, WHICH IS WHY THEY ARE HERE ───────────────────────────
    //
    // Justin, 18 September 2026: the monthly review should show "these have
    // all progressed" and also summarise "the child's progress and passport
    // progress".
    //
    // Deliberately ABOVE the screen time block. A parent opens this to find
    // out whether the thing they were worried about is getting better, and
    // minutes are the supporting detail, not the headline.
    const progressBlock = progress && (progress.tracked > 0 || progress.moved > 0 || progress.rested > 0 || progress.lessonsPassed > 0 || progress.stagesAwarded > 0)
      ? `<div style="background:#EDF5F1;border:1px solid #D6E5DF;border-radius:16px;padding:20px 22px;margin:0 0 20px">
           <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:#236F52;margin-bottom:10px">What moved this month</div>
           <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:19px;font-weight:800;color:${INK};line-height:1.4">
             ${progress.moved > 0 ? `${progress.moved} of the ${progress.tracked + progress.rested} we are working on moved up.` : `${progress.tracked} still being worked on.`}
             ${progress.rested > 0 ? ` ${progress.rested} went to going great and came off the list.` : ''}
           </div>
           ${progress.biggestMover
             ? `<div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};margin-top:8px">The biggest change was ${progress.biggestMover.label}, ${bandWordOf(progress.biggestMover.from)} to ${bandWordOf(progress.biggestMover.to)}.</div>`
             : ''}
           ${progress.lessonsPassed > 0 || progress.stagesAwarded > 0
             ? `<div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};margin-top:8px">${[
                 progress.lessonsPassed > 0 ? `${progress.lessonsPassed} lesson${progress.lessonsPassed === 1 ? '' : 's'} passed` : '',
                 progress.stagesAwarded > 0 ? `${progress.stagesAwarded} stage${progress.stagesAwarded === 1 ? '' : 's'} stamped on the passport` : '',
               ].filter(Boolean).join(', ')}.</div>`
             : ''}
         </div>`
      : ''

    // No timer run, no minutes block. Saying nothing is honest; a zero would
    // be a lie dressed as praise.
    if (!pace) {
      return (
        (many
          ? `<div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:19px;font-weight:800;color:${INK};margin:0 0 10px">${childLabel}</div>`
          : '') +
        progressBlock +
        momentumBlock +
        p('No screen time was logged this month, so there is no minutes figure here. Start a timer any day and next month will have one.')
      )
    }

    const tone = pace.verdict === 'well_over'
      ? { bg: '#FDECEC', border: '#F3C9C9', ink: '#A33A3A' }
      : pace.verdict === 'a_little_high'
      ? { bg: '#FBF0E6', border: '#E8C9A8', ink: '#A65D2E' }
      : { bg: '#EDF5F1', border: '#D6E5DF', ink: '#236F52' }

    const arrow = pace.direction === 'down' ? '↓' : pace.direction === 'up' ? '↑' : null

    return (
      // Only when there is more than one child. On a one child email the
      // heading already said whose month it was, and naming them twice reads
      // like a form letter.
      (many
        ? `<div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:19px;font-weight:800;color:${INK};margin:0 0 10px">${childLabel}</div>`
        : '') +
      progressBlock +
      momentumBlock +
      `<div style="background:${tone.bg};border:1px solid ${tone.border};border-radius:16px;padding:20px 22px;margin:0 0 20px">
         <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:${tone.ink};margin-bottom:10px">${pace.headline}</div>
         <div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:42px;font-weight:800;line-height:1;color:${INK};letter-spacing:-0.02em">${pace.average} <span style="font-size:19px;font-weight:800">minutes a day</span></div>
         ${pace.previousAverage != null
           ? `<div style="font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;color:${INK_SOFT};margin-top:8px">${arrow ? `${arrow} ` : ''}last month was ${pace.previousAverage}</div>`
           : ''}
       </div>` +
      p(pace.line) +
      (heaviest
        ? p(`Most of it was on ${heaviest.label}, at ${fmtMinsEmail(heaviest.minutes)} across the month.`)
        : '')
    )
  }

  const first = children[0]
  const anyPace = children.some(c => !!c.pace)
  return {
    // The subject names the month rather than the minutes now, because the
    // email is no longer only about minutes and a child with no timer run has
    // no headline to borrow.
    subject: many
      ? `Your family's ${monthLabel}: what moved`
      : `${first.childLabel}'s ${monthLabel}: what moved`,
    html: wrapper(
      heading(many ? `${monthLabel}, child by child` : `${monthLabel}, what moved`) +
      children.map(block).join('') +
      // ── THE FOOT HAS TO MATCH WHAT IS ACTUALLY IN THE EMAIL ────────────
      //
      // Both of these used to assume every email was about minutes. An email
      // to a family who has never run a timer closed with a paragraph about
      // budgets and a button to an empty screen time page, which is the small
      // kind of wrong that tells a reader nobody checked.
      button(anyPace ? 'See the full picture' : 'See what we are working on', `${APP}${anyPace ? '/dashboard/stats' : '/dashboard/pathway'}`) +
      (anyPace
        ? p(`This is a budget, not a rule. A heavy weekend does not break anything, it just makes the next few days a little lighter. Nothing here is compared against another family, or against each other.`)
        : p(`Nothing here is compared against another family, or against each other. We keep asking about each one until it rests at five stars.`)),
      unsubscribe
    ),
  }
}

// ── Pre sign up teasers ──────────────────────────────────────────────
// One clever thing per email, each earning the sign up by showing not telling.
// Sent to leads on a gentle cadence. Every call to action goes to the free
// starter pack (house rule 9).
//
// The cron passes a real signed stop link (leadUnsubscribeUrl), which matters
// most for the parent who took a printable with one address and then joined
// with another: the account check matches on address, so two addresses defeat
// it and always will, and without a working link they were stuck being sold
// what they already own. The mailto stays only as the default for a caller
// with no address to hand, which in practice is the fixture pages.

const LEAD_UNSUB = 'mailto:hello@guidedchildhood.com?subject=Unsubscribe'

export function digiTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'The assistant that never just says no',
    html: wrapper(
      heading('An answer, not a ban.') +
      friendMark({ src: emailDigi().src, alt: emailDigi().alt, line: `This is DiGi, the golden star that answers your questions.` }) +
      p(`Most advice on screens comes down to take it away. That teaches a child nothing for the day they get it back.`) +
      p(`DiGi is different. Ask it anything, the 11pm worry, the game you have never heard of, the friend who just got a phone, and it hands you a calm pathway for your child's exact age. Never allow or deny, always one small step you can actually take tonight.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

export function scriptsTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'The exact words for the 7am screen meltdown',
    html: wrapper(
      heading('When you do not know what to say.') +
      p(`The tablet goes off, the morning falls apart, and every calm plan you had goes with it. In that moment you do not need a theory, you need the next sentence.`) +
      p(`Guided Childhood gives you the actual words. Short scripts for the meltdowns, the handovers and the hard nos, ready to read off your phone while it is happening.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

// ── THE TASTER NURTURE (11 November 2026) ──────────────────────────────────
//
// A follower takes a free taster of a printable pack on /free/<slug>. Email 1
// is the taster itself, at once (magnetEmail, transactional). These are the
// other two, sent by the email cron on the taster's own clock and under the
// one a week floor, which is why the days are 0, 1 and 7: three emails in a
// week only fit around a six day floor that way.
//
//   day 1  the free stage check, the one hook used everywhere
//   day 7  the rest of the pack (Etsy, or free in the app), and membership
//
// Lines reused from the email library (GC06 the stage check, GC09 the paid
// part plainly, GC15 free to print), so the voice matches the tour. No claim
// about what a child will become; the pack and the plan are described, not
// promised.

// One page of the taster series (13 November 2026): the page itself, readable
// on a phone, one tip from the pack's own guide, and what comes tomorrow.
// Short on purpose, a minute to read. The PDF link is there for printing, but
// the email is the thing, so nothing depends on finding a file later.
export function tasterSeriesPageEmail(params: {
  tasterTitle: string
  page: number
  pages: number
  subject: string
  tip: string
  imageUrl: string
  pdfUrl: string
  /** What tomorrow's email brings, in a few words. */
  next: string
  unsubscribe: string
}): EmailContent {
  const { tasterTitle, page, pages, subject, tip, imageUrl, pdfUrl, next, unsubscribe } = params
  return {
    subject,
    html: wrapper(
      `<div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BUTTER_DARK};margin:0 0 10px">${tasterTitle} · page ${page} of ${pages}</div>` +
      heading(subject) +
      p(tip) +
      `<img src="${imageUrl}" alt="${tasterTitle}, page ${page}" width="476" style="display:block;width:100%;max-width:476px;height:auto;border:1px solid ${BORDER};border-radius:12px;margin:8px 0 4px">` +
      button('Print the free pages', pdfUrl) +
      p(`Tomorrow: ${next}.`),
      unsubscribe
    ),
  }
}

export function tasterStageEmail(params: {
  tasterTitle: string
  unsubscribe: string
  cta: string
}): EmailContent {
  const { tasterTitle, unsubscribe, cta } = params
  return {
    subject: 'What stage is your child at?',
    html: wrapper(
      heading('Before the phone question comes the stage question.') +
      p(`You picked up the free taster of <strong>${tasterTitle}</strong>. I hope it has made it to the kitchen table.`) +
      p(`Paper works best when it fits where your child is right now. So here is the free thing every printable leads to: the stage check.`) +
      p(`Three questions about your child, what worries you and how much time you have. Then you see their stage and their first steps. It takes two minutes, and there is nothing to sign up for to see it.`) +
      button('Find your child\'s stage', cta) +
      p(`Two children? Take it once for each. Every child has their own stage.`),
      unsubscribe
    ),
  }
}

// One day of a topic email course (lib/courses/registry.ts, 16 November 2026).
// The copy is the checked pack's, word for word; this only lays it out. The
// preview line is hidden text first in the body, which is what most inboxes
// show beside the subject. Tonight's one thing is set apart so a tired parent
// who reads nothing else still sees it.
export function courseDayEmail(params: {
  courseTitle: string
  day: number
  days: number
  subject: string
  preview: string
  paragraphs: string[]
  tonight: string
  link: { label: string; url: string } | null
  unsubscribe: string
}): EmailContent {
  const { courseTitle, day, days, subject, preview, paragraphs, tonight, link, unsubscribe } = params
  return {
    subject,
    html: wrapper(
      `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${preview}</div>` +
      `<div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BUTTER_DARK};margin:0 0 10px">${courseTitle} · day ${day} of ${days}</div>` +
      heading(subject) +
      p('Hello,') +
      paragraphs.map(t => p(t)).join('') +
      `<div style="background:${CREAM};border:1px solid ${BORDER};border-radius:14px;padding:16px 18px;margin:8px 0 4px"><strong>Tonight:</strong> ${tonight}</div>` +
      (link ? button(link.label, link.url) : ''),
      unsubscribe
    ),
  }
}

// The one email for the under 4 list (lib/starter/turns-four.ts): the month
// the child turns 4, and never before.
export function turnsFourEmail(params: { unsubscribe: string; cta: string }): EmailContent {
  const { unsubscribe, cta } = params
  return {
    subject: 'They turn 4 this month',
    html: wrapper(
      heading('You asked us to write when they turned 4.') +
      p(`So here we are. This is the month, and everything we make is written for children from 4 to 16.`) +
      p(`Four is a good time to start. The habits a family sets now, who decides when the screen goes off, where the tablet sleeps, what you say when it does, are the ones the next twelve years are built on.`) +
      p(`The first step is the stage check. Three questions about your child, what worries you and how much time you have. Then you see their stage and the first things to try. It takes two minutes and there is nothing to sign up for to see it.`) +
      button('Find your child\'s stage', cta) +
      p(`This is the only email we promised you. If you would rather not hear from us again, the link below stops everything.`),
      unsubscribe
    ),
  }
}

export function tasterFullPackEmail(params: {
  tasterTitle: string
  pageCount: number
  tasterPages: number
  /** The Etsy listing, when the full pack is on Etsy. */
  etsyUrl: string | null
  /** The full pack is free to print inside the app. */
  inApp: boolean
  unsubscribe: string
  /** The membership page. */
  joinUrl: string
  /** When they took it, for the opening line. "Last week" after the taster week, "This week" at the end of the series. */
  when?: string
}): EmailContent {
  const { tasterTitle, pageCount, tasterPages, etsyUrl, inApp, unsubscribe, joinUrl } = params
  const when = params.when ?? 'Last week'
  const rest = pageCount - tasterPages
  const etsyBlock = etsyUrl
    ? p(`${when} you picked up ${tasterPages === 1 ? '1 page' : `${tasterPages} pages`} of <strong>${tasterTitle}</strong>. If ${tasterPages === 1 ? 'it' : 'they'} earned ${tasterPages === 1 ? 'its' : 'their'} place on the fridge, the other ${rest === 1 ? '1 page is' : `${rest} pages are`} in the full pack on Etsy, ready to print at home.`) +
      button('See the full pack on Etsy', etsyUrl)
    : p(`${when} you picked up ${tasterPages === 1 ? '1 page' : `${tasterPages} pages`} of <strong>${tasterTitle}</strong>. I hope ${tasterPages === 1 ? 'it' : 'they'} earned ${tasterPages === 1 ? 'its' : 'their'} place on the fridge.`)
  const appLine = inApp
    ? p(etsyUrl
      ? `Or print it free inside Guided Childhood. Every pack in the shop is in the app too, this one included, during the four free days and for members.`
      : `The full pack is free to print inside Guided Childhood, all ${pageCount} pages, during the four free days and for members.`)
    : p(`Inside Guided Childhood, most of our printable packs are free to print, during the four free days and for members.`)
  return {
    subject: etsyUrl ? `The rest of ${tasterTitle}` : 'One more thing to print, and the plan behind it',
    html: wrapper(
      heading(etsyUrl ? 'The rest of the pack.' : 'The plan behind the paper.') +
      etsyBlock +
      appLine +
      p(`Most of what I send you is free. This bit is about the paid part, once, plainly. Membership is everything in the platform: the scripts for the hard conversations, your child's own app with earned screen time, the printables, and DiGi whenever something comes up.`) +
      p(`Start with four free days, no card needed. The membership page shows the prices plainly, including how many founding places are left.`) +
      button('See membership', joinUrl) +
      p(`Still early, and I would rather tell you that than oversell it. Reply with any question. I read every one.`),
      unsubscribe
    ),
  }
}

export function printablesTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'Print it tonight, offline win tomorrow',
    html: wrapper(
      heading('Screens down, without the fight.') +
      p(`Sometimes the best screen tool is a piece of paper. Star charts for the fridge, colour in Planet Friends, a whole offline pack a child can do at the table while you make tea.`) +
      p(`Every printable ties back to the same reward loop as the app, so time off screens becomes something a child chooses, not something you have to enforce.`) +
      p(`Print one tonight and see what tomorrow looks like.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

export function balanceTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'An hour a day, is that ok?',
    html: wrapper(
      heading('A number for their age, and where it comes from.') +
      p(`Every parent asks it and nobody agrees on the answer. Guided Childhood gives you somewhere to start. It shows our guide for recreational screen at your child's exact age, per day and per week. The guide is ours, and it sits beside the few figures that are published: no more than an hour for under fives from the World Health Organization, and no more than two hours a day from 5 to 17 in the Canadian movement guidelines.`) +
      p(`Then it sets your child's real usage against it, so you can see at a glance where an hour a day actually sits. A calm steer for their age, never a hard cap.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

export function mentalHealthTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'Nobody has this figured out',
    html: wrapper(
      heading('The worry you have not said out loud.') +
      p(`The late night doubt, the comparison, the feeling that everyone else has this figured out. They do not, and the evidence is clear that these moments are normal.`) +
      p(`Guided Childhood has a library of those exact moments, each one met with a calm, research backed reason it is ok, from the people parents actually trust. Some of it is for your child, and some of it is for you.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

export function safetyTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'The talk about deepfakes and scams, done for you',
    html: wrapper(
      heading('The hard talks, made easy.') +
      p(`Strangers, scams, deepfakes, what stays online forever. The conversations that matter most are the ones we put off because we do not know how to start them.`) +
      p(`Guided Childhood turns each one into a five minute lesson, pitched to your child's age, that does the hard part for you. You come out of it closer, not lectured at.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

export function passportTeaserEmail(unsubscribe: string = LEAD_UNSUB, cta: string = `${APP}/starter-pack`, reader: Reader = 'lead'): EmailContent {
  return {
    subject: 'One map, from 4 to 16',
    html: wrapper(
      heading('A childhood you can see.') +
      p(`Digital parenting feels like a hundred separate decisions. Guided Childhood turns it into one clear map, a passport your child grows along from their first safe steps at 4 to full readiness at 16.`) +
      p(`Every job done, every lesson learned and every calm screen off earns a stamp. You always know where you are, and where you are heading next.`) +
      starterButton(cta, reader),
      unsubscribe
    ),
  }
}

// ── Post sign up pillar reveals ──────────────────────────────────────
// Once a family is in, reveal one feature at a time so the free plan feels
// generous. Each is only sent when that feature has not been touched yet, so it
// is a genuine here is why, here is where, never a nag about something done.

export function printablesRevealEmail(params: {
  childName: string
  unsubscribe: string
  stageId?: number | null
}): EmailContent {
  const { childName, unsubscribe, stageId } = params
  // THE STRONGEST CASE OF THE THREE. The subject line has promised the Planet
  // Friends since the day it was written, and the email then showed none, so a
  // parent opened a mail about colouring in a character and had to imagine it.
  const friend = emailFriend(stageId)
  return {
    subject: `Colour in the Planet Friends with ${childName} tonight`,
    html: wrapper(
      heading('The offline pack is yours.') +
      (friend ? friendMark({
        src: friend.src,
        alt: friend.alt,
        line: `${friend.name} is one of them, and there is a colouring sheet for every Friend in the pack.`,
      }) : '') +
      p(`Alongside the app there is a whole set of printables: star charts for the fridge, colour in Planet Friends, weekly calendars and the full offline pack, all free on your plan.`) +
      p(`They use the same stars ${childName} already earns, so screen off time becomes a reward, not a battle. Print one tonight.`) +
      button('Open the printables', `${APP}/dashboard/printables`),
      unsubscribe
    ),
  }
}

export function balanceRevealEmail(params: { childName: string; unsubscribe: string }): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: `Where ${childName}'s screen time actually sits`,
    html: wrapper(
      heading('The balance, against our guide.') +
      p(`Your balance and stats now show our guide for recreational screen at ${childName}'s age, per day and per week. The guide is ours. It sits beside the published figures from the World Health Organization, the government's guidance for under fives in England and the Canadian movement guidelines, and the balance report lists each one.`) +
      p(`It sets ${childName}'s real usage against that guide, so you can see in one glance whether a day sits inside it. A steer for their age, never a hard cap.`) +
      button('See the balance', `${APP}/dashboard/quests`),
      unsubscribe
    ),
  }
}

export function mentalHealthRevealEmail(params: { unsubscribe: string }): EmailContent {
  const { unsubscribe } = params
  return {
    subject: 'For the worry you have not said out loud',
    html: wrapper(
      heading('This one is for you.') +
      p(`The late night doubt, the comparison, the feeling everyone else has it figured out. Guided Childhood has a library of those exact moments, each met with a calm, research backed reason it is normal.`) +
      p(`It is there whenever you need it, from the experts parents actually trust. Two minutes, and you feel a little less alone in it.`) +
      button('Open the library', `${APP}/dashboard`),
      unsubscribe
    ),
  }
}

export function passportRevealEmail(params: {
  childName: string
  unsubscribe: string
  stageId?: number | null
}): EmailContent {
  const { childName, unsubscribe, stageId } = params
  // The passport is where the Friends are collected, one per stage, so the
  // character standing next to the invitation to open it IS the thing being
  // described rather than an illustration of it.
  const friend = emailFriend(stageId)
  return {
    subject: `${childName}'s passport is filling up`,
    html: wrapper(
      heading('See how far you have come.') +
      (friend ? friendMark({
        src: friend.src,
        alt: friend.alt,
        line: `${friend.name} is the Friend ${childName} ${verb(childName, 'is', 'are')} working through now. Each stage has one, and they stay on the passport once earned.`,
      }) : '') +
      p(`Every job done, lesson learned and calm screen off earns ${childName} a stamp on their passport, the one map that runs from their first safe steps to full readiness at 16.`) +
      p(`It is the clearest way to see the childhood you are building, one small win at a time. Take a look at where you are.`) +
      button('Open the passport', `${APP}/dashboard/pathway`),
      unsubscribe
    ),
  }
}

// The keepsake order confirmation. A physical thing is being made and posted,
// so this says plainly what was bought, what happens next and roughly when,
// because the gap between paying and a parcel arriving is where doubt lives.
export function orderConfirmationEmail(params: {
  lines: { name: string; qty: number }[]
  totalLabel: string
  childName: string | null
  unsubscribe: string
}): EmailContent {
  const { lines, totalLabel, childName, unsubscribe } = params
  const list = lines
    .map(l => `<li style="margin:0 0 6px">${l.name}${l.qty > 1 ? ` × ${l.qty}` : ''}</li>`)
    .join('')
  return {
    subject: 'Your keepsake is on its way',
    html: wrapper(
      heading('Thank you. We are making it now.') +
      p(`Here is what you ordered:`) +
      `<ul style="margin:0 0 16px;padding-left:20px">${list}</ul>` +
      p(`Total paid: <strong>${totalLabel}</strong>`) +
      p(childName
        ? `The passport prints ${childName}'s real stamps, the ones actually earned, so no two are ever the same. That does mean each one is made to order rather than pulled off a shelf.`
        : `Everything here is made to order rather than pulled off a shelf.`) +
      p(`Expect it inside two weeks. If anything is wrong when it lands, reply to this email and I will sort it myself.`) +
      button('See the passport', `${APP}/dashboard/pathway`),
      unsubscribe
    ),
  }
}

// The note to ourselves. Not a customer email: it is the thing that stops a
// paid order sitting unnoticed while a family waits.
export function orderFulfilmentEmail(params: {
  orderId: string
  email: string
  lines: { name: string; qty: number }[]
  totalLabel: string
  childName: string | null
  shipping: string
}): EmailContent {
  const { orderId, email, lines, totalLabel, childName, shipping } = params
  const list = lines
    .map(l => `<li style="margin:0 0 6px">${l.name}${l.qty > 1 ? ` × ${l.qty}` : ''}</li>`)
    .join('')
  return {
    subject: `New keepsake order ${orderId.slice(0, 8)}`,
    html: wrapper(
      heading('A keepsake order to fulfil.') +
      `<ul style="margin:0 0 16px;padding-left:20px">${list}</ul>` +
      p(`Paid <strong>${totalLabel}</strong> by ${email}.`) +
      p(childName ? `Child on the order: ${childName}. Print the passport from their real stamps.` : `No child on the order.`) +
      p(`Ship to:<br>${shipping}`),
      `${APP}/dashboard`
    ),
  }
}

// ── The back to school roundup ───────────────────────────────────────────────
//
// Justin sent the Good Inside August roundup: "Love this email from goodinside
// can we replicate the style for our email sequence using those colours, also
// like back to school get ready, we can build off school data and add the
// emails." Then, on their age band blocks: "the blue looks nice but alternate
// colours would be good."
//
// WHAT MAKES THIS DIFFERENT FROM THEIR EMAIL, and it is the whole reason to
// send it. Theirs is one roundup to everybody. Ours knows the child's year
// group from their birthday, and the school year is data we already hold and
// already act on: lib/learning/calendar.ts has the events keyed by year, and
// lib/learning/transition.ts knows that Year 6 into Year 7 is the highest value
// moment this product has. So a Year 6 family in August gets the phone
// conversation, and a Year 3 family gets the new year one, and neither reads a
// word aimed at the other.
//
// The colour rotates through the stage palette, starting at the child's own
// stage, so the first band is the colour they already know from the app.

export function backToSchoolEmail(params: {
  childName: string
  dob: string | null
  stageNumber: 1 | 2 | 3 | 4 | 5
  unsubscribe: string
  on?: Date
}): EmailContent {
  const { childName, dob, stageNumber, unsubscribe } = params
  const on = params.on ?? new Date()
  const yearGroup = yearGroupFromDob(dob, on)
  const transition = transitionFor(dob, on)
  const newYear = SCHOOL_EVENTS.find(e => e.key === 'new_year')!

  // The year group line. Named plainly when we know it, and skipped rather than
  // guessed when we do not, because "your child's new year" to a parent whose
  // birthday we never collected reads as a product that is not paying attention.
  const yearLine = yearGroup !== null && yearGroup >= 1 && yearGroup <= 11
    ? `${childName} ${verb(childName, 'goes', 'go')} into Year ${yearGroup} in September.`
    : `${childName} ${verb(childName, 'goes', 'go')} back in September.`

  // The two white sections, built first so the assembly below can decide
  // whether they are one band or two.
  //
  // Two adjacent white bands render as one white area with a double gap down
  // the middle, which reads as a rotation that skipped its turn. Whether that
  // happens depends on the phone block, which is conditional, so the only way
  // to get it right for both audiences is to assemble after the condition is
  // known rather than push bands as we go.
  const firstThing =
    sectionHead('&#128211;', 'The one thing worth doing first') +
    bp('Screens are the part that slips. The July routine does not survive the first week of term, and the families it goes well for agreed the new shape before they needed it.') +
    button('Set the term routine', `${APP}/dashboard/quests`)

  const restOfYear =
    sectionHead('&#128197;', 'The rest of the school year, already mapped') +
    bp('Every year group has dates that arrive without warning. They are all in one place, so the first you hear of one is not a letter in a bag.') +
    linkList([
      { label: 'What your child’s year actually covers', href: `${APP}/dashboard/learning` },
      { label: 'The scripts for the first week back', href: `${APP}/dashboard/scripts` },
      { label: 'Screen balance for term time', href: `${APP}/dashboard/quests` },
    ])

  const bands: Band[] = [
    {
      tone: 'auto',
      html: tone =>
        eyebrow('The September run up', tone) +
        h1('Consider this your back to school prep', tone) +
        bp(`${yearLine} New year group, new teacher, and a jump in what is expected that nobody hands you a list for.`, tone),
    },
  ]

  if (transition) {
    // The phone window, only for the families actually in it. A Year 6 August
    // family is the single most valuable moment this product has, and a Year 3
    // family getting this block would be noise at best.
    bands.push({ tone: 'white', html: firstThing })
    bands.push({
      tone: 'auto',
      html: tone =>
        eyebrow(`Year ${transition.yearGroup}`, tone) +
        sectionHead('&#128241;', transition.headline, tone) +
        bp(transition.line, tone) +
        tickList([
          'What to agree before the handset, the part most families do backwards',
          'Which rules survive the first term, and which quietly stop',
          'What to do when the year group WhatsApp starts without you',
        ], tone),
    })
    bands.push({
      tone: 'white',
      html:
        bp('We will not tell you to give them a phone, or not to. That is your call. What we have is the order to do it in.') +
        button('Walk the transition', `${APP}/dashboard/pathway`) +
        rule() +
        restOfYear,
    })
  } else {
    // Nothing to separate them, so they are one band with a rule down the
    // middle rather than two whites pretending to be different sections.
    bands.push({ tone: 'white', html: firstThing + rule() + restOfYear })
  }

  bands.push({
    tone: 'auto',
    html: tone =>
      bp('September starts a lot at once. Whichever of it lands on your family, we are here for it.', tone),
  })

  return {
    subject: `Consider this your back to school prep, ${childName}’s year starts soon`,
    html: bandedWrapper({ bands, unsubscribe, signOff: 'Have a good September,' }),
  }
}

// ── Weeks 5 to 7: the curriculum, and how DiGi learns ──
//
// The programme used to stop dead at day 25. These six carry it to day 43, and
// they change subject: the first four weeks sell the tools, these explain the
// thinking underneath them. A parent six weeks in has stopped needing a tour
// and started wondering whether the thing they are trusting is any good.
//
// Cadence drops to every three days here. Keeping the onboarding pace for six
// straight weeks turns help into pressure.
//
// Every claim below traces to code or to a cited document. Where the honest
// answer is narrower than the impressive one, these take the narrow one.

// A compact list, used where the point IS the completeness of a set (the eight
// strands) and prose would bury it.
function bullets(items: string[]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px">` +
    items.map(item =>
      `<tr>
        <td width="18" valign="top" style="padding:0 10px 8px 0">
          <div style="width:6px;height:6px;border-radius:50%;background:${BUTTER};margin-top:8px"></div>
        </td>
        <td valign="top" style="padding:0 0 8px;font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK_SOFT}">${item}</td>
      </tr>`
    ).join('') +
    `</table>`
}

// Day 28 · The spine under the lessons.
//
// The claim is deliberately limited to what curriculum-badges.ts already says
// in code: the lessons walk the same recognised ground, they are not the
// school's scheme of work. A parent who thought their child had covered
// school's syllabus, and had not, would find that out the worst way.
export function curriculumStrandsEmail(params: {
  childName: string
  keyStage: string | null
  unsubscribe: string
}): EmailContent {
  const { childName, keyStage, unsubscribe } = params
  const ks = keyStage ? `, alongside the Key Stage it lines up with (${keyStage} for ${childName} right now)` : ''
  return {
    subject: `What ${childName} ${verb(childName, 'is', 'are')} actually being taught`,
    html: wrapper(
      heading('There is a spine under the lessons.') +
      p(`The lessons are not a pile of good ideas. Every one of them sits on a strand of Education for a Connected World, the UKCIS framework schools use to plan online safety. There are eight, and between them they cover the whole of growing up online:`) +
      bullets([...EFCW_STRANDS]) +
      p(`Open any lesson and you will see which strand it belongs to${ks}. That is how you can tell at a glance what ground ${childName} ${verb(childName, 'has', 'have')} covered and what is still ahead.`) +
      button('See the lessons', `${APP}/dashboard/lessons`) +
      p(`One thing I want to be straight about: this is not your school's scheme of work and it does not replace it. It walks the same recognised ground, so nothing ${childName} ${verb(childName, 'learns', 'learn')} here is off on its own somewhere.`),
      unsubscribe
    ),
  }
}

// Day 31 · What school has to teach, and why getting there first is kinder.
//
// The five named topics are the ones the July 2025 RSHE guidance actually adds
// (see plans/school-readiness-verdict-2026-07.md).
//
// SPLIT BY STAGE, and this is the whole point of the email rather than a
// refinement of it. Those five are secondary school content. Listing them to
// the parent of a five year old would be the exact fear pitch this company
// exists to argue against, and no caveat underneath rescues a list a parent
// has already read. So the primary stages get what their child actually meets
// at KS1 and KS2, and the knowledge that the harder ground is mapped and comes
// later. Same email, same promise, told at the right distance.
export function curriculumSchoolEmail(params: {
  childName: string
  stageName: string
  stageId: number
  unsubscribe: string
}): EmailContent {
  const { childName, stageName, stageId, unsubscribe } = params
  const primary = stageId <= 2

  const items = primary
    ? [
        'Being kind online, and what to do when someone is not',
        'Keeping personal things private',
        'Telling a trusted adult when something feels wrong',
        'Knowing that not everything online is true',
      ]
    : [
        'The harms of pornography',
        'Misogynistic cultures online, including incel groups',
        'Deepfakes',
        'The risks of online gambling',
        'Illegal behaviour online, including drug and knife supply',
      ]

  const after = primary
    ? p(`Gentle ground, and ${childName} ${verb(childName, 'is', 'are')} already walking it here. The heavier topics arrive years later, and they are mapped on the pathway so you can see them coming rather than meeting them the week school sends the letter.`)
    : p(`That is a heavy list to meet for the first time in a school hall, in one go, with two hundred other children watching your reaction.`)

  return {
    subject: 'What school has to teach from September',
    html: wrapper(
      heading('From September the rules change.') +
      p(`New statutory guidance for relationships and health education becomes compulsory in English schools on 1 September 2026. Here is the part of it ${childName} ${verb(childName, 'meets', 'meet')} ${primary ? 'at their age' : 'at this stage'}:`) +
      bullets(items) +
      after +
      p(`The lessons here go at ${childName}'s pace, one idea at a time, pitched at the ${stageName} stage and no further. Nothing lands before it should. By the time a topic comes up at school it is a second conversation rather than a first one, and you already know what was said.`) +
      button(`See what is next for ${childName}`, `${APP}/dashboard/lessons`) +
      p(`Not instead of school. Just calmly, first.`),
      unsubscribe
    ),
  }
}

// Day 34 · The brain, in plain words.
//
// Written for a parent who has been told for two years that everything is AI
// and has no way to tell a research tool from a chatbot with a mascot. The
// retrieval example is concrete on purpose: "screams when I take the iPad"
// finding work on transitions is exactly what search by meaning buys, and it
// is the one part of the machinery a parent can feel from the outside.
export function digiBrainEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'What DiGi is doing while you wait',
    html: wrapper(
      heading('The three seconds after you press send.') +
      friendMark({ src: emailDigi().src, alt: emailDigi().alt, line: `This is DiGi, the golden star in the app. Here is what it does with your question.` }) +
      p(`DiGi is not a chatbot having a guess, so here is exactly what happens in the pause after you ask it something.`) +
      bullets([
        `<strong>It searches by meaning, not words.</strong> Ask why he screams when I take the iPad away and it finds the research on transitions and endings, even though you never used either word.`,
        `<strong>It loads who is asking.</strong> ${childName}'s age and stage go in with the question, so the answer is for a child that age and not for children in general.`,
        `<strong>It refuses to give you a verdict.</strong> DiGi never answers allow it or ban it. It gives you the next move, because a yes or no on its own has never once helped anyone at bedtime.`,
      ]) +
      p(`And it will tell you when something is beyond it. A question that needs your GP, your school or a safeguarding lead gets sent there, plainly, rather than answered by a piece of software at 11pm.`) +
      button('Ask DiGi something', `${APP}/dashboard/digi`) +
      p(`That is the whole trick. Real research, your actual child, no verdicts.`),
      unsubscribe
    ),
  }
}

// Day 37 · The loop, and the human gate on it.
//
// The gate is the point. Every AI product claims it learns; almost none of them
// can say a person reads each new thing before it reaches you. That is the
// difference worth the email, so it gets the last word rather than a footnote.
export function digiLearnsEmail(params: { unsubscribe: string }): EmailContent {
  const { unsubscribe } = params
  return {
    subject: 'How DiGi gets better',
    html: wrapper(
      heading('It reads what parents actually ask.') +
      friendMark({ src: emailDigi().src, alt: emailDigi().alt, line: `DiGi, the golden star in the app, gets better in one careful way.` }) +
      p(`Every fortnight DiGi looks at the questions families have really been bringing it. Not what I assumed parents would ask, what they did ask, at the hours they asked it.`) +
      p(`Where there is a gap, it goes looking for the current research on that exact thing, from universities, paediatric bodies and the people who study this for a living. It drafts what it finds into new findings for its own bank.`) +
      p(`Then it stops and waits for me.`) +
      p(`Nothing reaches your answers until I have read it and approved it. Every candidate sits in a queue marked pending until a person says yes. That gate is deliberate and it is not coming out. An AI tool that quietly rewrites its own advice about your children, with nobody reading the change, is not a tool I would let near my own family.`) +
      button('Ask DiGi something', `${APP}/dashboard/digi`) +
      p(`So the bank grows most weeks, and every single thing in it has been looked at by a human being first.`),
      unsubscribe
    ),
  }
}

// Day 40 · The ask.
//
// Six weeks of giving before asking for anything, which is the right order. The
// "good place to start and not a verdict" line is lifted from the comment on
// getProvenSolutions in lib/digi/wisdom.ts, because that comment is the honest
// description of what the weighting does and it should not get more confident
// on its way into an email.
export function digiFeedbackLoopEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'The one thing I will ask you for',
    html: wrapper(
      heading('Six weeks in, one ask.') +
      friendMark({ src: emailDigi().src, alt: emailDigi().alt, line: `DiGi, the golden star in the app, will sometimes ask you one small thing.` }) +
      p(`Every so often DiGi will ask whether something it suggested actually worked. It takes a sentence to answer and most people skip it, so here is why it matters more than it looks.`) +
      p(`Those answers are the record of what has genuinely worked. Not what sounds sensible in a book, what a real family tried on a real Tuesday and came back to say helped. A solution proven across many families carries more weight than one that worked once, and DiGi leads with the proven ones.`) +
      p(`It offers them first and stays ready to be wrong. A pattern that helped a hundred families is a good place to start, never a verdict on yours.`) +
      p(`Which is the honest version of the thing everyone says about scale. More families does not make the software cleverer by itself. It means that when you ask at 11pm about ${childName}, the starting point you get has already been tried by someone whose evening looked like yours.`) +
      button('Ask DiGi something', `${APP}/dashboard/digi`) +
      p(`So when it asks, tell it. Especially when the answer is that it did not work.`),
      unsubscribe
    ),
  }
}

// Day 43 · Who checks the checker.
//
// The programme closes on the least promotional thing in it. A parent six
// weeks in is deciding whether to keep trusting this, and the answer to that is
// not another feature, it is the machinery that would catch DiGi being wrong.
// The all clear email detail is the convincing part precisely because it is a
// boring operational choice nobody would invent for marketing.
export function digiChecksEmail(params: { unsubscribe: string }): EmailContent {
  const { unsubscribe } = params
  return {
    subject: 'Who checks DiGi',
    html: wrapper(
      heading('The question you would be right to ask.') +
      friendMark({ src: emailDigi().src, alt: emailDigi().alt, line: `DiGi, the golden star in the app, is checked every week.` }) +
      p(`You have been letting DiGi advise you on your child for six weeks. So who is checking it.`) +
      bullets([
        `<strong>Every Monday</strong> DiGi is put through a fixed set of hard cases, including the ones where the right answer is to send a parent to a professional. It emails me the verdict even when everything passes, because a quiet inbox should mean no problems and never a check that quietly stopped running.`,
        `<strong>Every month</strong> a closed month of real answers gets pulled apart and graded, to catch the slow drift that a single bad answer never shows.`,
        `<strong>Every time you flag one</strong>, I read it. There is a small link under every answer for telling me it was off. It is quiet and it stays out of your way, and it is the fastest route into my inbox that exists here.`,
      ]) +
      p(`None of that makes DiGi incapable of being wrong. It makes being wrong something that gets found and fixed rather than something that sits there for a year.`) +
      button('Ask DiGi something', `${APP}/dashboard/digi`) +
      p(`That is the last of the welcome emails. From here you will hear from me weekly with how the family is doing, and when there is something genuinely worth your time. Thank you for trusting this with something that matters.`),
      unsubscribe
    ),
  }
}

// ── State tracks: everyone who registered, not just recent signups ──
//
// The onboarding programme is a function of how long someone has been here, so
// it is keyed on days since signup and windowed. These are not. A parent who
// lapsed, or paid, or had a card fail is in that state today whether they
// joined last week or last year, and until now the windowed query meant anyone
// past the window was invisible to the email system permanently.
//
// Paced off email_log.sent_at rather than a signup date, which is what lets a
// sequence run for someone who registered eleven months ago.

// ── Win back, for the ones who did not continue after the trial ──
// winBackEmail above is the first. Three in total and then it stops. A fourth
// is nagging, and the free tier means they are still here if they change their
// mind. Each one gives a different reason rather than repeating the first
// louder.

// Win back 2, a week after the first. Names what is sitting unused, because
// "come back" is not a reason and a specific unopened thing is.
export function winBackUnusedEmail(params: {
  childName: string
  stageName: string
  /** The one tap free week back (lib/comeback.ts), or null once it is used. */
  comebackUrl: string | null
  unsubscribe: string
}): EmailContent {
  const { childName, stageName, comebackUrl, unsubscribe } = params
  const door = comebackUrl
    ? p(`And if you would like to try it properly, here is a free week back, on me. One tap opens the app again for seven days, no card, and nothing is charged when it ends.`) +
      twoButtons('Give me a free week', comebackUrl, 'Open my dashboard', `${APP}/dashboard`)
    : button('Open your dashboard', `${APP}/dashboard`)
  return {
    subject: `What is still sitting there for ${childName}`,
    html: wrapper(
      heading('Still yours.') +
      p(`Nothing was deleted when the free days ended. Whatever you set up is saved for the day you come back, and here is what is waiting behind the door.`) +
      bullets([
        `The <strong>${stageName}</strong> stage scripts, the exact words for the moment you are actually in`,
        `The star chart and the printables, for the fridge rather than another screen`,
        `${childName}'s Passport, one page for each stage, from now to 16`,
      ]) +
      p(`It is all where you left it. No setting up again, no starting over.`) +
      door +
      p(`And if the honest answer is that this is not what you need right now, that is a fine answer. You can stop these at the bottom.`),
      unsubscribe
    ),
  }
}

// Win back 3, three weeks in: the founder rate while it exists.
//
// Justin, 8 August: "make sure we tease sign ups that disappear after trial
// ends and keep emailing them weekly to entice back." So this is no longer the
// last one, and the copy does not pretend to be. The weekly teases follow.
export function winBackLastEmail(params: {
  childName: string
  /** Places left, or null when this family is not offered the rate (lib/access.ts founderStillOffered). */
  remaining: number | null
  /** The free week back, or null once it is used (lib/comeback.ts). */
  comebackUrl: string | null
  unsubscribe: string
}): EmailContent {
  const { childName, remaining, comebackUrl, unsubscribe } = params
  // Not on offer to this family, so it is not mentioned at all: the door it
  // would open refuses them (22 December 2026).
  if (remaining === null) {
    return {
      subject: 'Still here, whenever you are',
      html: wrapper(
        heading('No countdown on any of this.') +
        p(`Everything you set up for ${childName} is saved, and it opens again the day you want it.`) +
        (comebackUrl
          ? p(`If you never had a proper go, the free week is still there: seven days, no card, and nothing is charged when it ends.`) +
            twoButtons('Give me the free week', comebackUrl, 'See the plans', `${APP}/dashboard/upgrade`)
          : p(`It is £12.99 a month or £99 a year if you decide it is worth it, and you can cancel in one tap.`) +
            button('See the plans', `${APP}/dashboard/upgrade`)) +
        p(`And if it was not for you, reply and tell me why. One line is plenty, and I read every one.`),
        unsubscribe
      ),
    }
  }
  const week = comebackUrl
    ? p(remaining > 0
        ? `If you would rather try it again before deciding, the free week is still there for you: seven days, no card, and the founding rate stays open while places last.`
        : `If you would rather try it again before deciding, the free week is still there for you: seven days, no card.`) +
      twoButtons(remaining > 0 ? 'Claim a founding place' : 'Take a look', `${APP}/dashboard/upgrade`, 'Free week first', comebackUrl)
    : button('Take a look', `${APP}/dashboard/upgrade`)
  const founder = remaining > 0
    ? p(`The founding rate is still open, and it is the one thing here that genuinely runs out. <strong>${remaining >= 50 ? 'All 50 places are still open' : `${remaining} of the 50 places are left`}</strong>, it locks £7.99 a month for life, and the counter is real because it is enforced in the code rather than in the copy.`)
    : p(`The founding places have all gone now, so this is not me dangling anything at you. The normal plan is there when and if you want it, at the normal price.`)
  return {
    subject: 'The bit that actually runs out',
    html: wrapper(
      heading('One thing here has a limit.') +
      p(`Almost nothing about this is urgent. Everything you set up is saved, and there is no countdown on any of it.`) +
      founder +
      p(`That is the whole pitch and I am not going to dress it up. If the timing is wrong, the timing is wrong.`) +
      week +
      p(`I will keep sending you the odd useful thing either way, and you can stop them at the bottom of any of these.`),
      unsubscribe
    ),
  }
}

// ── The paid service track ──
// They already bought. So this is help, not selling, and every one of the three
// gives something rather than asking for something. The paying members were the
// worst served group in the system before this: the same onboarding as everyone
// else, then nothing.

// Paid 1 · What the plan actually unlocks. Most of the value is in the parts
// nobody opens, and a parent paying for something they are not using is a
// cancellation with a delay on it.
export function paidUnlockedEmail(params: {
  parentName: string
  childName: string
  unsubscribe: string
}): EmailContent {
  const { parentName, childName, unsubscribe } = params
  return {
    subject: 'The parts of your plan most people never open',
    html: wrapper(
      heading(`${parentName}, you are paying for more than you are using.`) +
      p(`That is true of nearly everyone and it is my problem rather than yours, so here are the four things members most often have not touched.`) +
      bullets([
        `<strong>Every stage, not just this one.</strong> You can read ahead. What is coming at 11, at 13, at 16, is all unlocked, and reading it early is how the hard conversations stop being ambushes.`,
        `<strong>DiGi without a limit.</strong> The free days stop at three questions a day. Yours does not stop. Ask it the same thing three different ways at midnight if that is what it takes.`,
        `<strong>The full script library.</strong> Over a hundred, searchable by the moment you are in rather than by topic.`,
        `<strong>The family agreement builder.</strong> The rules decided together and signed by both of you, which is the single thing parents tell me changed the most in their house.`,
      ]) +
      button('Open your dashboard', `${APP}/dashboard`) +
      p(`If one of those is not doing what you expected for ${childName}, tell me. That is what the next email is about.`),
      unsubscribe
    ),
  }
}

// Paid 2 · The open door. A real invitation to reply, sent to a small enough
// group that it can be honoured. It is deliberately the shortest email in the
// system: an ask this simple gets longer and less believable the more it is
// dressed up.
export function paidAskMeEmail(params: {
  parentName: string
  childName: string
  unsubscribe: string
}): EmailContent {
  const { parentName, childName, unsubscribe } = params
  return {
    subject: 'Reply to this one',
    html: wrapper(
      heading('This is not an automated door.') +
      p(`${parentName}, you pay for this, so you get me as well as the software.`) +
      p(`If something about ${childName} and screens is not working, or the platform is not doing what you hoped, or there is a thing you wish existed here, hit reply and tell me. It comes to my actual inbox and I answer them myself.`) +
      p(`The things members ask for in these replies are most of what gets built. Not a nice sentiment, just how the roadmap has genuinely worked so far.`) +
      p(`No form, no ticket number. Just reply.`),
      unsubscribe
    ),
  }
}

// Paid 3 · The questions that come back most. Closes the track by answering
// rather than asking, and points at the one thing a paying parent is entitled
// to know: how to leave.
export function paidCommonQuestionsEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'The questions members ask most',
    html: wrapper(
      heading('Four answers, quickly.') +
      bullets([
        `<strong>My child moved up an age band, do I redo everything?</strong> No. Change their age in settings and the stage, scripts and lessons all follow. The passport keeps every stamp.`,
        `<strong>Can both parents have it?</strong> Yes. Same login, and the agreement is built to be signed by whoever is in the room.`,
        `<strong>${childName} ${verb(childName, 'says', 'say')} the app is babyish.</strong> Usually the age band is set low. It is the most common fix and it takes ten seconds.`,
        `<strong>How do I cancel?</strong> Settings, then Manage your plan. Two taps, no phone call, and no three screens of reasons to stay. Your data stays until you ask me to delete it, and then it goes.`,
      ]) +
      button('Open settings', `${APP}/dashboard/settings#billing`) +
      p(`Putting cancelling in a list like that is deliberate. A plan you stay on because leaving is annoying is not a plan I want to be running.`),
      unsubscribe
    ),
  }
}

// ── The failed card ──
// Not a decision, an accident. This is the cheapest save in the system and it
// did not exist: past_due fell through lifecycleState to 'unknown' and nothing
// was ever sent, so a member who wanted to stay simply stopped being one.
export function pastDueEmail(params: {
  parentName: string
  unsubscribe: string
}): EmailContent {
  const { parentName, unsubscribe } = params
  return {
    subject: 'Your card needs a quick look',
    html: wrapper(
      heading('Nothing has been taken away.') +
      p(`${parentName}, your last payment did not go through. Almost always that is an expired card or a bank being cautious, rather than anything you did.`) +
      p(`Everything is still switched on. Updating the card takes about thirty seconds in settings, and nothing else changes.`) +
      button('Update your card', `${APP}/dashboard/settings#billing`) +
      p(`And if you meant to stop, that is genuinely fine and you do not owe me an explanation. Cancelling is on the same screen, two taps, and everything you have earned stays saved.`) +
      p(`If anything about it is awkward, reply to this and I will sort it out with you directly.`),
      unsubscribe
    ),
  }
}

// ── The paid depth track ──
//
// Justin, 8 August: "build more paid customers emails about every aspect of
// what they can do, the research and why we run it the way we do, the benefits
// solutions parenting help child help everything possible, both types of users."
//
// Both types of users is the key phrase and the reason these are not more
// feature tours. Two of the five are about what the CHILD experiences, which
// nothing in the programme had covered: every previous email is written to the
// parent about the parent's side of the glass.
//
// Topics were picked by auditing every existing subject line across templates,
// the weekly programme and the reveals first. Everything here is ground that
// none of the other forty odd emails already walk. Spaced three weeks apart,
// because this is depth for people who have already bought rather than
// onboarding, and there is no hurry.

// Paid 4 · The child's side of the glass.
export function paidChildSideEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: `What this looks like from ${childName}'s phone`,
    html: wrapper(
      heading('You have never seen their version.') +
      p(`Everything I send you is about your side of the glass. ${childName} ${verb(childName, 'has a completely separate app', 'have their own separate app each')}, and most parents never see it, so here is what is actually on it.`) +
      bullets([
        `<strong>Their path.</strong> The same pathway you see, drawn as a road they walk, with the next step lit and the ones after it waiting.`,
        `<strong>Their jobs and their stars.</strong> They tick, you approve. The stars buy screen time you both already agreed to, so the negotiation happened once instead of every day.`,
        `<strong>Their lessons.</strong> Played on their own device, at their own pace, with the buddy they picked.`,
        `<strong>Their week.</strong> What is coming, what is due, what they earned.`,
      ]) +
      p(`It is deliberately not a small copy of your app. Yours answers what do I do. Theirs answers what do I do next, which is a different question and the only one a child is actually asking.`) +
      button('See their app', `${APP}/dashboard/phone-setup`) +
      p(`Worth opening it with them once. Children are far more interested in a thing they can see the shape of.`),
      unsubscribe
    ),
  }
}

// Paid 5 · The disclosure tool. The most important email in the whole
// programme and the one nothing else covered: every other script is the parent
// starting a conversation, and this is the child starting one.
export function paidTellYouEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'The words they will need one day',
    html: wrapper(
      heading('Every other script is you starting.') +
      p(`Scripts, DiGi, the agreement, all of it is you opening a conversation. There is one tool here that works the other way round, and it is the one I would most want a family to have set up before they need it.`) +
      p(`${childName} ${verb(childName, 'has', 'have')} words in their own app for telling you something has gone wrong online. Something they saw, something someone said, something they did and wish they had not. It gives them the sentence, because at eleven the problem is almost never that they do not want to tell you. It is that they cannot find the words and they are frightened of your face.`) +
      p(`It comes with a promise about how you will react, and your side of that promise is written down for you to read first. That is the part that matters. A child who thinks the phone gets taken away tells you nothing, and then you find out in a much worse way, much later.`) +
      button('Read the promise', `${APP}/dashboard/tell-a-parent`) +
      p(`Five minutes now, and it sits there quietly for years. I hope it never gets used.`),
      unsubscribe
    ),
  }
}

// Paid 6 · Reading ahead, which is a genuine paid unlock and the one people
// forget they have.
export function paidReadAheadEmail(params: {
  childName: string
  stageName: string
  unsubscribe: string
}): EmailContent {
  const { childName, stageName, unsubscribe } = params
  return {
    subject: 'You can read the next four years',
    html: wrapper(
      heading('Your plan is not locked to today.') +
      p(`${childName} ${verb(childName, 'is', 'are')} in the ${stageName} stage, so that is what the app shows you. But you paid for all five, and the other four are sitting there unlocked right now.`) +
      bullets([
        `<strong>Foundation, 4 to 7.</strong> First relationships with technology, before habits form.`,
        `<strong>Builder, 8 to 10.</strong> Building digital habits before the algorithm learns them.`,
        `<strong>Explorer, 11 to 12.</strong> The algorithm conversation, before social media. The critical window.`,
        `<strong>Shaper, 13 to 15.</strong> Identity and digital footprint, while the relationship still holds.`,
        `<strong>Independent, 16 plus.</strong> Real independence, before they leave home.`,
      ]) +
      p(`Reading one stage ahead is the single most useful thing you can do with this. Not to bring it forward, and not to worry earlier, but so the week it arrives you already know what it is and you are not learning it in the same hour you are handling it.`) +
      button('Read ahead', `${APP}/dashboard/pathway`) +
      p(`Twenty minutes on a Sunday buys you the whole of next year.`),
      unsubscribe
    ),
  }
}

// Paid 7 · The evidence under the balance number, and why it is a steer and
// never a cap. This is the "why we run it the way we do" email.
// Every body and figure here matches SCREEN_GUIDE_SOURCES and the block above
// BAND in lib/quests/screen-balance.ts, re-read at the sources on 21 December
// 2026. The guide is ours and "sits beside" the figures: never "set under",
// because the holiday uplift goes past every published one.
export function paidTheNumbersEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'Where the screen time number comes from',
    html: wrapper(
      heading('Where our number comes from.') +
      p(`The guide you see against ${childName}'s usage is ours. Here is what it sits beside. For under fives, the World Health Organization says no more than an hour, and the government's guidance for England says try to keep it to an hour a day from 2 to 5. From 5 to 17, the Canadian movement guidelines say no more than two hours a day of recreational screen time. The steps in between are our own judgement.`) +
      p(`Here is the part most apps leave out. Past age five those bodies do not agree on a number. The World Health Organization says to limit recreational screen time for school age children and sets no figure. The American Academy of Pediatrics replaced its earlier guidance in 2026 and gives no daily figure at all. So the more useful question is what the hours are displacing. Sleep, moving about, being with people, the stuff a childhood is made of.`) +
      p(`Which is why it is drawn as a range and called a steer, and why nothing here ever hard stops a child at a number. A cap tells you when to have a fight. A range tells you whether the shape of the week is right, and that is the thing you can actually act on.`) +
      button('See the balance', `${APP}/dashboard/quests`) +
      p(`If a day sits outside the range, that is information, not a verdict. Some weeks are like that and the sky stays up.`),
      unsubscribe
    ),
  }
}

// Paid 8 · The whole family, not one child. Second and third children get
// added and then quietly forgotten by the parent, not by the product.
export function paidWholeFamilyEmail(params: {
  childName: string
  unsubscribe: string
}): EmailContent {
  const { childName, unsubscribe } = params
  return {
    subject: 'If there is more than one of them',
    html: wrapper(
      heading('Your plan covers all of them.') +
      p(`If you have another child, add them. It is the same subscription, not another one, and it takes about a minute in settings.`) +
      p(`They get their own everything: their own stage, their own jobs and stars, their own lessons at their own age, their own passport. Not a shared list with names next to it, which is how siblings end up measured against each other by an app that should know better.`) +
      p(`The reason this matters more than it sounds: the advice for a seven year old and a thirteen year old is genuinely opposite in places. What is right for the younger one is often the exact thing that damages trust with the older one. Two separate stages means DiGi answers for the child you are actually asking about rather than averaging them into a family.`) +
      button('Add a child', `${APP}/dashboard/settings`) +
      p(`And if ${childName} ${verb(childName, 'is your only one', 'are the only ones')}, ignore this. Nothing is missing.`),
      unsubscribe
    ),
  }
}

// THE LETTERBOX ADDRESS, SENT TO THE PARENT WHO JUST ASKED FOR IT.
//
// The hardest step of school email forwarding is not understanding it, it is
// getting a nineteen character random address off our screen and into the mail
// app where it is actually needed. Copy and paste across two apps on a phone is
// where this feature was losing people.
//
// So we send them the address instead. Now it is in the inbox they already
// have open, on the laptop as well as the phone, and forwarding a school email
// to it is a normal forward rather than a transcription job. The address is
// plain text in the body on purpose, selectable, not hidden behind a button.
//
// Transactional: they pressed a button ten seconds ago and are waiting for it.
export function schoolLetterboxEmail(params: {
  forwardAddress: string
  unsubscribe: string
}): EmailContent {
  const { forwardAddress, unsubscribe } = params
  return {
    subject: `Your private school address: ${forwardAddress}`,
    html: wrapper(
      heading('Here is your letterbox.') +
      p('This is your family\'s private address. Anything you forward to it, DiGi reads for the things you actually have to do, and turns them into reminders in the app.') +
      `<div style="background:${CREAM};border:1px solid ${BORDER};border-radius:14px;padding:18px;margin:0 0 20px;text-align:center">
        <div style="font-family:'IBM Plex Mono',Menlo,monospace;font-size:15px;font-weight:700;color:${INK};word-break:break-all">${forwardAddress}</div>
      </div>` +
      p('<strong>The fastest way to try it:</strong> find any email from school, hit forward, and send it here. That is the whole test. You should see the kit days, payments and deadlines land in the app within a minute.') +
      p('Once you have seen it work, you can set a rule in your email so school messages come here on their own and you never think about it again. That part is easier on a laptop and takes about five minutes.') +
      button('Open my school page', `${APP}/dashboard/school`) +
      p(`<span style="color:${INK_MUTED};font-size:14px">Only forwarded mail reaches us. We never see your inbox, and we keep the reminders rather than the emails.</span>`),
      unsubscribe
    ),
  }
}


// THE HEADS UP BEFORE A HEAVY LESSON (sync plan C, 13 October 2026). Sent when
// a child starts one of the six heaviest lessons alone; the lesson opens 48
// hours later or the moment the parent taps Ready (lib/lessons/heavy.ts). The
// subject never names the subject: an inbox is often read over a shoulder.
export function lessonHeadsUpEmail(params: {
  childName: string
  lessonTitle: string
  covers: string | null
  sayThis: string | null
  opensOn: string
  readyUrl: string
}): EmailContent {
  const { childName, lessonTitle, covers, sayThis, opensOn, readyUrl } = params
  return {
    subject: `Before ${childName}'s next lesson`,
    html: wrapper(
      heading(`Before ${childName}'s next lesson`) +
      p(`${childName} has started ${lessonTitle}. It is one of the lessons on a hard subject, so it waits for you first. It opens for ${childName} on ${opensOn}, or as soon as you tap Ready.`) +
      (covers ? p(covers) : '') +
      (sayThis ? p(`One thing to say, before or after: "${sayThis}"`) : '') +
      p(`If anything comes up, stay calm and listen first. ${childName} can also call Childline free on 0800 1111, and their school's safeguarding lead is there to help too.`) +
      button('Read the note and tap Ready', readyUrl),
      '',
    ),
  }
}

// ── THE PARENT WHO SIGNED UP AND STOPPED ───────────────────────────────────
//
// Justin, 15 November 2026: the one live family made an account and never
// came back, and nothing asked her why. Three short asks, each a different
// angle, then silence (lib/asks/stalled.ts holds the spacing). Every one opens
// the same page, where question one is a single tap.
//
// freeUntil is passed only when the free days are genuinely still open, so
// the line is never a promise the paywall then breaks.
export function stalledAskEmail(params: {
  step: 'ask-1' | 'ask-2' | 'ask-3'
  parentName: string | null
  childName: string
  askUrl: string
  freeUntil: string | null
  unsubscribe: string
}): EmailContent {
  const { step, parentName, childName, askUrl, freeUntil, unsubscribe } = params
  const hello = parentName ? `Hi ${parentName}, it is Justin.` : 'Hi, it is Justin.'
  const open = freeUntil ? p(`Your free days are open until ${freeUntil}, no card needed.`) : ''
  if (step === 'ask-1') {
    return {
      subject: 'Can I ask what stopped you?',
      html: wrapper(
        heading('One tap would help me a lot.') +
        p(`${hello} You made an account for ${childName} and then life got in the way, which is completely fair.`) +
        p(`You are one of our very first families, so what stopped you is the most useful thing I can learn this week. It is one tap, and there are five short questions after it only if you have a minute.`) +
        button('Tell me what stopped you', askUrl) +
        open +
        p(`If you do come back: ten minutes gets you the words for the next screen row, and a way for ${childName} to earn screen time with jobs and time outside, so you are not the one saying no.`),
        unsubscribe
      ),
    }
  }
  if (step === 'ask-2') {
    return {
      subject: 'What would you want to see first?',
      html: wrapper(
        heading('What should the first two minutes show you?') +
        p(`${hello} I asked last week what stopped you, and I know inboxes are busy.`) +
        p(`A different question this time. When you open something like this for ${childName}, what do you want to see in the first two minutes to know it is worth your evening? One line is plenty, and I read every answer myself.`) +
        button('Answer in one line', askUrl) +
        open,
        unsubscribe
      ),
    }
  }
  return {
    subject: 'Last one from me on this',
    html: wrapper(
      heading('I will stop asking after this.') +
      p(`${hello} This is the last time I will ask, and then I will leave you in peace.`) +
      p(`If Guided Childhood was not right for your family, I would like to know why, so I can make it right for the next parent. One tap tells me.`) +
      button('One tap, then I am done', askUrl),
      unsubscribe
    ),
  }
}

// The note to a parent who stopped (lib/founding-note-send.ts, 2 January 2027).
// Laid out like a letter, with no logo, heading or button, because it is one.
export function foundingNoteEmail(note: { subject: string; body: string }, link: string, unsubscribe: string): EmailContent {
  const body = note.body.split('\n\n').map(part =>
    p(escapeHtml(part).replace(/\n/g, '<br>').replace(escapeHtml(link), `<a href="${escapeHtml(link)}" style="color:${INK};font-weight:700">Open my 14 days</a>`))).join('')
  return {
    subject: note.subject,
    html: `<!doctype html><html><body style="margin:0;padding:24px 20px;background:#ffffff">
  <div style="max-width:540px;font-family:'Nunito',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.7;color:${INK}">
  ${body}
  <p style="margin:28px 0 0;font-size:13px;color:${INK_MUTED}">You get this because you joined Guided Childhood. <a href="${unsubscribe}" style="color:${INK_MUTED}">Stop the emails</a></p>
  </div>
</body></html>`,
  }
}

// The two asks to a stage check visitor who never made an account (16 November
// 2026, lib/asks/stalled.ts). Shorter than the account asks, because they gave
// us less, and honest that this is the last of two.
export function leadAskEmail(params: {
  step: 'lead-ask-1' | 'lead-ask-2'
  childName: string
  askUrl: string
  unsubscribe: string
}): EmailContent {
  const { step, childName, askUrl, unsubscribe } = params
  if (step === 'lead-ask-1') {
    return {
      subject: 'Can I ask what stopped you?',
      html: wrapper(
        heading('One tap would help me a lot.') +
        p(`Hi, it is Justin. You did the stage check for ${childName} and saw where they are. Thank you for that.`) +
        p(`You did not go on to save the pathway, which is completely fine. I would like to know why, because it is the most useful thing I can learn this week. It is one tap, and there are two short questions after it only if you have a minute.`) +
        button('Tell me what stopped you', askUrl) +
        p(`There is nothing to sign up for, and I read every answer myself.`),
        unsubscribe
      ),
    }
  }
  return {
    subject: 'Last one from me on this',
    html: wrapper(
      heading('I will stop asking after this.') +
      p(`Hi, it is Justin. I asked a few days ago what stopped you saving ${childName === 'your child' ? 'the' : `${childName}'s`} pathway after the stage check. This is the last time I will ask.`) +
      p(`If it was not right for your family, one tap tells me why, so I can make it right for the next parent.`) +
      button('One tap, then I am done', askUrl),
      unsubscribe
    ),
  }
}
