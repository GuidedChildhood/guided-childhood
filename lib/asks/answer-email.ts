import { ASK_QUESTIONS, LEAD_ASK_QUESTIONS } from './stalled'

// THE EMAIL JUSTIN GETS WHEN A PARENT ANSWERS (2 January 2027).
//
// "I've never seen these answers so needs to come to me." An answer used to
// reach him as one push and a row on an admin page, and he saw neither. Now it
// is an email holding everything that parent has said so far, and Reply goes to
// the parent, because a quick personal answer is the best thing he can send.
//
// One subject per parent, so six answers from one parent sit in one thread.

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

export type AnswerEmailInput = {
  lead: boolean
  name: string | null
  email: string
  joined: string | null
  /** The question just answered, shown first. */
  latest: string
  answers: { question: string; answer: string }[]
}

export function answerEmail(a: AnswerEmailInput): { subject: string; html: string } {
  const list = a.lead ? LEAD_ASK_QUESTIONS : ASK_QUESTIONS
  const label = (k: string) => list.find(q => q.key === k)?.label ?? k
  const who = a.name ?? (a.lead ? 'A stage check visitor' : 'A parent')
  const rows = [...a.answers.filter(x => x.question === a.latest), ...a.answers.filter(x => x.question !== a.latest)]
  const joined = a.joined
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'Europe/London' }).format(new Date(a.joined))
    : null
  // Our own tests use an address with a plus in it.
  const test = a.email.includes('+')
  return {
    // A header, so no line breaks from a name somebody typed.
    subject: `${test ? 'Test account: ' : ''}${who} (${a.email}) told us what stopped them`.replace(/[\r\n]+/g, ' '),
    html: `
      <p><strong>${esc(who)} answered you.</strong></p>
      ${rows.map(r => `<p>${esc(label(r.question))}<br><strong>${esc(r.answer)}</strong></p>`).join('\n      ')}
      <p>${joined ? `${a.lead ? 'Stage check' : 'Joined'}: ${joined}<br>` : ''}Email: ${esc(a.email)}</p>
      <p>Press Reply to write back. It goes straight to them.</p>`,
  }
}
