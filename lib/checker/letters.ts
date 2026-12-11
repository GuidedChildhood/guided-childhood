import { LEGAL_LINE } from '@gc/shared/legal'
import { CHECKER_DISCLAIMER, CONSENT, OGL_LINE } from '@gc/shared/schools-checker'
import { APP_ORIGIN } from '@/lib/config/site'
import { checkerToken } from './token'

// THE REQUIREMENT CHECKER'S EMAILS (1 December 2026). Three, all plain:
//   checklistLetter  the PDF they asked for (transactional, whether or not the
//                    box was ticked)
//   confirmLetter    only when the box was ticked: one link to confirm, and
//                    nothing else is sent until it is clicked (double opt in)
//   founderDigest    Justin's daily note of who asked (operational)
// No tracking pixels, no tracked links: Resend tracking is off and the privacy
// notice says we do not track opens or clicks.

const SITE = 'https://schools.guidedchildhood.com'
const LINK = 'color:#C99A28;font-weight:700'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function wrap(paragraphs: string[]): string {
  return `
    <div style="font-family:Nunito,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#1A1A2E;max-width:560px">
      ${paragraphs.map(p => `<p style="margin:0 0 14px">${p}</p>`).join('')}
      <p style="margin:22px 0 0;font-size:13px;line-height:1.5;color:#65657C">${esc(CHECKER_DISCLAIMER)} ${esc(OGL_LINE)}</p>
      <p style="margin:6px 0 0;font-size:13px;line-height:1.5;color:#65657C">${esc(LEGAL_LINE)}</p>
    </div>`
}

export function checklistLetter(r: { urn: number; school_name: string; wants_updates: boolean }): { subject: string; html: string } {
  const school = esc(r.school_name)
  return {
    subject: `Your online safety checklist for ${r.school_name}`,
    html: wrap([
      'Hello,',
      `Here is the checklist for ${school}, attached as a PDF: what needs to be in place for online safety, RSHE, phones, filtering and monitoring, and what Ofsted looks at, with the date and the official source for every line.`,
      `The live version, where you can tick off what you already have, is here: <a href="${SITE}/check/${r.urn}" style="${LINK}">your school's checklist</a>.`,
      r.wants_updates
        ? 'You also asked to hear when one of these rules changes. A separate email asks you to confirm that, and nothing more comes until you do.'
        : 'That is all: you will not hear from us again unless you write.',
      `If a line looks wrong for your school, reply to this email and I will answer within two working days. And if you would like the online safety lessons themselves, two are free for a term: <a href="${SITE}/pilot?src=checker" style="${LINK}">the pilot</a>.`,
      'Justin Phillips<br>Guided Childhood Schools',
    ]),
  }
}

export function confirmLetter(subscriberId: string): { subject: string; html: string } {
  const confirm = `${APP_ORIGIN}/api/checker/confirm?t=${checkerToken(subscriberId, 'confirm')}`
  return {
    subject: 'Confirm: tell me when the rules change',
    html: wrap([
      'Hello,',
      `On the online safety checklist you ticked: "${esc(CONSENT.text)}"`,
      `To start, <a href="${esc(confirm)}" style="${LINK}">confirm here</a>. One click and you are on.`,
      'If that was not you, or you have changed your mind, do nothing. You will not hear from us about it again.',
      'Justin Phillips<br>Guided Childhood Schools',
    ]),
  }
}

export type DigestRow = { kind: string; school_name: string; email: string; role: string | null; wants_updates: boolean; created_at: string }

const ROLE_WORDS: Record<string, string> = {
  headteacher: 'Headteacher', dsl: 'DSL', pshe_lead: 'PSHE or RSHE lead', computing_lead: 'Computing lead', governor: 'Governor', other: 'Other',
}

export function founderDigest(rows: DigestRow[]): { subject: string; html: string } {
  const checklists = rows.filter(r => r.kind === 'checklist')
  const waitlist = rows.filter(r => r.kind === 'area_waitlist')
  const row = (r: DigestRow) => `<tr><td style="padding:4px 14px 4px 0">${esc(r.school_name)}</td><td style="padding:4px 14px 4px 0">${esc(r.email)}</td><td style="padding:4px 14px 4px 0;color:#888">${esc(r.role ? ROLE_WORDS[r.role] ?? r.role : '')}</td><td style="padding:4px 0;color:#888">${r.kind === 'checklist' ? (r.wants_updates ? 'ticked updates' : 'PDF only') : 'asked to be added'}</td></tr>`
  return {
    subject: `Online safety checklist: ${checklists.length} checklist${checklists.length === 1 ? '' : 's'}${waitlist.length ? `, ${waitlist.length} asked to be added` : ''}`,
    html: `
      <h2 style="margin:0 0 12px">Online safety checklist requests</h2>
      <table style="border-collapse:collapse;font-size:14px;line-height:1.6">${rows.map(row).join('')}</table>
      <p style="margin-top:16px">Each checklist school has had its PDF. A ticked box means a confirm email went too; nobody joins the rule change list until they click it. ${waitlist.length ? 'The asked to be added rows were sent to you the same run they came in.' : ''}</p>
      <p style="margin-top:8px;color:#888">Never use these schools in marketing or posts (the checker rules, plans/week-of-2026-11-30-requirement-checker-plan.md).</p>
    `,
  }
}

/** Sent to Justin the run a school asks to be added. The school was told on
 *  screen that it is being added now, so this is the to do. */
export function waitlistAlert(rows: DigestRow[]): { subject: string; html: string } {
  const row = (r: DigestRow) => `<tr><td style="padding:4px 14px 4px 0">${esc(r.school_name)}</td><td style="padding:4px 0">${esc(r.email)}</td></tr>`
  return {
    subject: `Add to the checker: ${rows.length === 1 ? rows[0].school_name : `${rows.length} schools`}`,
    html: `
      <h2 style="margin:0 0 12px">A school asked to be added to the checker</h2>
      <table style="border-collapse:collapse;font-size:14px;line-height:1.6">${rows.map(row).join('')}</table>
      <p style="margin-top:16px">They were told on screen: we are adding your school now, and will email its checklist as soon as it is ready. To add the area, put its local authority in CHECKER_REGION (shared/schools-checker.ts) and run scripts/schools-data/import-ofsted-mi.mjs, or ask Claude to. Then reply with the school's checker link.</p>
      <p style="margin-top:8px;color:#888">Never use these schools in marketing or posts.</p>
    `,
  }
}
