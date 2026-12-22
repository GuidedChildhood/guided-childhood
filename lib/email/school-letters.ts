import { LEGAL_LINE } from '@gc/shared/legal'
import { CHARACTERS, CURRICULUM } from '@gc/shared/schools-curriculum'
import { timedLesson } from '@gc/shared/timed-lessons'
import { APP_ORIGIN } from '@/lib/config/site'
import { packLink } from '@/lib/school/parent-pack'

// THE SCHOOL'S OWN CONFIRMATION, one per kind of row in the schools letterbox.
//
// Until 13 September 2026 the letterbox told Justin and told the school
// nothing. A head who had just requested an invoice, a teacher who asked for
// the taster pack and a school asking for a pilot all saw "request received"
// on screen and then silence until a reply arrived by hand. These are that
// reply's first half, sent by the cron the moment it sees the row, in
// Justin's voice, with what happens next and when.
//
// Transactional on purpose: the school is waiting for it, so the one a week
// programme floor does not apply and nothing suppresses it.

const SITE = 'https://schools.guidedchildhood.com'

export type LetterboxRow = {
  school_name: string
  band: string
  contact_name: string
  email: string
  po_number: string
  notes: string | null
  /** Migration 387. The opaque value the pilot letter's licence link carries
   *  instead of the school's details. Null only if the cron read a row before
   *  the migration ran; the link then goes to the plain pricing page. */
  prefill_token?: string | null
}

// THE LICENCE LINK CARRIES A TOKEN, NEVER A NAME (6 November 2026).
//
// It used to be /pricing?school=&name=&email=, which put a head's name and
// address into server logs, browser history and Referer headers (the funnel
// audit, fix 8). Now it is /pricing?pilot=<token>, the row's random
// prefill_token, and the schools pricing page looks the row up on the server
// (schools/lib/pilot-prefill.ts). Same one click, same form already filled in.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function licenceLink(token: string | null | undefined): string {
  return token && UUID.test(token)
    ? `${SITE}/pricing?pilot=${token.toLowerCase()}`
    : `${SITE}/pricing`
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there'

// The taster row carries its module id at the end of the notes line
// ("Sample lesson taster · Head of PSHE · ks3-12-misinfo-deepfakes").
const moduleFromNotes = (notes: string | null) => {
  const last = (notes ?? '').split('·').map(s => s.trim()).pop() ?? ''
  return /^(eyfs|ks\d)-\d\d-/.test(last) ? last : null
}

// THE CAST IN THE LETTERS (8 October 2026). Justin: the characters in the
// relevant automated emails, and on the school side too. The rule is the one
// lib/email/friends.ts sets for parents: a character marks the lessons, never
// money. So the pilot letter carries DiGi, who closes every lesson; the taster
// letter carries the friend who teaches the lesson they asked for; the invoice
// letter carries nobody. The images are the email sized copies on the parent
// app's origin, 192 square and displayed at 72, with alt text that reads as a
// caption for the readers whose client blocks images on a first open.
type Mark = { key: string; name: string; line: string }

const markFor = (moduleId: string | null): Mark => {
  const m = CURRICULUM.find(c => c.moduleId === (moduleId ?? 'ks3-12-misinfo-deepfakes'))
  const key = m?.character ?? 'orbit'
  const name = CHARACTERS[key]?.name ?? 'Orbit'
  return { key, name, line: `${name} teaches this lesson, and the class meets ${name} at the door.` }
}

function markRow(m: Mark): string {
  const src = `${APP_ORIGIN}/digi-squad/friends/email/${m.key}.png`
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px"><tr>
        <td width="72" style="padding-right:14px" valign="middle"><img src="${src}" width="72" height="72" alt="${esc(`${m.name}, from the lessons`)}" style="display:block;border:0;width:72px;height:72px"></td>
        <td valign="middle" style="font-size:15px;line-height:1.55;color:#4A4A63">${esc(m.line)}</td>
      </tr></table>`
}

function wrap(paragraphs: string[], mark?: Mark): string {
  return `
    <div style="font-family:Nunito,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#1A1A2E;max-width:560px">
      ${mark ? markRow(mark) : ''}
      ${paragraphs.map(p => `<p style="margin:0 0 14px">${p}</p>`).join('')}
      <p style="margin:22px 0 0;font-size:13px;line-height:1.5;color:#65657C">${esc(LEGAL_LINE)}</p>
    </div>`
}

/** The letter for this row, or null where the kind has no letter of its own
 *  (the draw already tells people what happens, on the page). */
// THE PARENT PACK, OFFERED TO EVERY SCHOOL THAT WRITES IN (Justin, 23
// November 2026: no pilots yet, so give a school something it can send its
// families today). The link is the plain page, not one already made for the
// school: the funnel audit's rule, held by link-token.test.ts, is that no
// school letter carries the school's name in a URL, not even as a slug. The
// school types its name there and the page, the QR code and its own tracked
// link are made in a second.
export function parentPackLine(): string {
  const href = `${packLink({ kind: 'none' })}?utm_source=school&utm_medium=email&utm_campaign=letterbox`
  return `Something for your families in the meantime: <a href="${esc(href)}" style="color:#C99A28;font-weight:700">the free parent pack</a>. Type your school's name and it makes you a short piece for the newsletter, a QR code for a poster or a slide, and links to free guides on the apps children ask for. Parents need no sign up, and you do not need a code.`
}

export function schoolLetter(r: LetterboxRow): { subject: string; html: string } | null {
  const name = esc(firstName(r.contact_name))
  const school = esc(r.school_name)

  if (r.band === 'pilot') {
    return {
      subject: `Your pilot request for ${r.school_name}`,
      html: wrap([
        `Hello ${name},`,
        `Thank you for asking for a pilot for ${school}. It is in, and I will reply within two working days, usually the same day, with your school code.`,
        `The code opens two lessons for a term, matched to the phase you teach, with the classroom player and the script on every slide, every printable for both, and the Hub. The rest of the scheme stays visible on the map and opens with a licence. One code for the whole staff room, no card, no contract, no pupil data.`,
        `To start on the day the code arrives: open <a href="${SITE}/curriculum" style="color:#C99A28;font-weight:700">the curriculum map</a>, find the two marked In your pilot, and press Teach this lesson. The night before takes five minutes with the run sheet.`,
        `When the term ends you decide. Carrying on is one click, with your details already filled in: <a href="${esc(licenceLink(r.prefill_token))}" style="color:#C99A28;font-weight:700">turn the pilot into a licence</a>. Stopping is fine too, and I would still like to hear what you thought.`,
        `If your data protection officer wants the paperwork first, the privacy notice and the data processing agreement are at <a href="${SITE}/dpa" style="color:#C99A28;font-weight:700">${SITE}/dpa</a>, ready to print and sign.`,
        `If you want to try something before the code lands, <a href="${SITE}/lesson/ks3-12-misinfo-deepfakes" style="color:#C99A28;font-weight:700">the sample lesson</a> is open now. It is the real thing, nothing locked.`,
        parentPackLine(),
        `Justin`,
      ], { key: 'digi', name: 'DiGi', line: 'DiGi, the golden star, closes every lesson your classes will see.' }),
    }
  }

  if (r.band === 'taster') {
    const moduleId = moduleFromNotes(r.notes)
    // A lesson opened until a date (Safer Internet Day): the letter says when
    // it shuts, so the pack link is never a door that closed without a word.
    const timed = moduleId ? timedLesson(moduleId) : null
    const lessonName = timed ? CURRICULUM.find(c => c.moduleId === moduleId)?.title ?? 'the lesson' : 'the sample lesson'
    const packLink = moduleId ? `${SITE}/print/${moduleId}` : `${SITE}/lesson/ks3-12-misinfo-deepfakes`
    return {
      subject: 'Your printable pack is open',
      html: wrap([
        `Hello ${name},`,
        `The pack for ${esc(lessonName)} is open for ${school}: <a href="${packLink}" style="color:#C99A28;font-weight:700">open the printable pack</a>. The pupil booklet, the knowledge organiser, the two quizzes and the learning record, all set for printing.${timed ? ` It stays open until ${timed.lastDay}, so print what you need before then.` : ''}`,
        `Take it into a lesson and see how it lands. When you want the rest of the scheme, the whole staff room runs on one code: <a href="${SITE}/pilot" style="color:#C99A28;font-weight:700">ask for a free term</a> or <a href="${SITE}/pricing" style="color:#C99A28;font-weight:700">see the prices</a>.`,
        `If anything in the lesson did not land the way you expected, reply to this email and tell me. That is how it gets better.`,
        parentPackLine(),
        `Justin`,
      ], markFor(moduleId)),
    }
  }

  // A school asking about a visit (schools /workshops, 4 November 2026).
  // Nothing is booked by the form, so the letter says so first: a head who
  // pressed send needs to know they have not committed the school to a date
  // or a fee. Justin replies by hand with a quote or a time to talk.
  if (r.band === 'workshop') {
    return {
      subject: `Your workshop enquiry for ${r.school_name}`,
      html: wrap([
        `Hello ${name},`,
        `Thank you for asking about a workshop for ${school}. Your enquiry is in, and nothing is booked or charged yet.`,
        `I will reply within two working days, usually the same day, with a quote or a time to talk, whichever you asked for. If you gave dates, I will tell you which of them I can do.`,
        `Before any visit is confirmed you will have my enhanced DBS certificate details and my public liability certificate, so your office can check them in advance. The class teacher stays in the room for every session, and your DSL gets a brief before the day.`,
        `While you wait, <a href="${SITE}/curriculum" style="color:#C99A28;font-weight:700">the curriculum map</a> is open to read. Every workshop is built from those lessons, and the sample lesson is the real thing, nothing locked.`,
        parentPackLine(),
        `Justin`,
      ], { key: 'digi', name: 'DiGi', line: 'DiGi, the golden star, closes every lesson your classes will see.' }),
    }
  }

  // The draw tells people what happens on the page; a standalone lesson lead
  // (the schools email gate, 21 October 2026) already has the lesson open in
  // front of them, so a letter would only be one more email. Neither has one.
  if (r.band !== 'draw' && r.band !== 'standalone') {
    // An invoice request: the order itself.
    return {
      subject: `Your Guided Childhood invoice for ${r.school_name}`,
      html: wrap([
        `Hello ${name},`,
        `Thank you. Your invoice request for ${school} is in, quoting purchase order ${esc(r.po_number)}.`,
        `The invoice will be with you within two working days, payable on 30 day terms, with no VAT added because we are not VAT registered. Your school code comes with it, and that one code opens everything for your whole staff.`,
        `Between now and then, <a href="${SITE}/curriculum" style="color:#C99A28;font-weight:700">the curriculum map</a> is open to read, and the sample lesson is yours to teach today.`,
        `The terms are at <a href="${SITE}/terms" style="color:#C99A28;font-weight:700">${SITE}/terms</a>, and the data processing agreement your DPO may ask for is at <a href="${SITE}/dpa" style="color:#C99A28;font-weight:700">${SITE}/dpa</a>, ready to print and sign.`,
        `Reply to this email if anything on the invoice needs to read differently for your finance team.`,
        `Justin`,
      ]),
    }
  }

  return null
}
