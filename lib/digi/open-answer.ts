// WHEN A PARENT ASKS A STRAIGHT QUESTION, ANSWER IT.
//
// Justin, 22 December 2026: make DiGi as much as possible like Muse or Claude
// for anything about screens, online life, children and AI. What stops it is
// not knowledge, it is shape. A parent who asks "what is a private server" gets
// the coaching format, two moves, a Tonight line and a question about their
// child. The 8 December baseline scored that case 0 of 5
// (plans/digi-evals/2026-12-08-baseline.md), and named the padding.
//
// So a question that asks to UNDERSTAND something gets the answer first, in
// full. A question that asks what to DO, or whether to let a child have
// something, keeps DiGi's own shape: that is the pathway, and it is the product.
//
// The rails do not move: crisis, safeguarding, never diagnose, never allow or
// deny, no invented sources, no dashes. This changes the shape and nothing else.
//
// OFF until DIGI_OPEN_ANSWERS=on, because it changes what parents read and has
// not been scored against a model. Run the DiGi baseline with it off and on.
import { isDigitalQuestion } from '@/lib/digi/digital-curriculum'

export const openAnswersOn = () => /^(1|true|on|yes)$/i.test((process.env.DIGI_OPEN_ANSWERS ?? '').trim())

// Asking to understand.
const EXPLAIN = /\b(what(?:'s| is| are| does| do)|how (?:does|do|is|are) (?!i\b|we\b|you\b)|why (?:does|do|is|are)|explain|tell me about|difference between|meaning of|which (?:apps?|games?|ai)|who (?:owns|makes|can see))\b/i

// Asking what to do, or for a decision. Any of these keeps the pathway shape.
const DECIDE = /\b(should (?:i|we|she|he|they|my)|can (?:i|we|she|he|they|my)|allow\w*|let (?:her|him|them|my)|ban|safe for|old enough|right age|what (?:do|can|should|would) (?:i|we|you)|how (?:do|can|should) (?:i|we)|how (?:long|much|many hours)|what(?:'s| is) (?:the )?(?:best|right) (?:way|age|limit)|won't|wont|refus\w+|worried|upset|cry\w*|fight\w*|row|meltdown|angry|addict\w*|wrong with|normal|ready for)\b/i

/** A plain question about the digital world, with nothing in it to decide or repair. */
export function isExplainAsk(message: string): boolean {
  const m = (message ?? '').replace(/[’‘]/g, "'").trim()
  return m.length > 0 && m.length <= 400 && EXPLAIN.test(m) && !DECIDE.test(m) && isDigitalQuestion(m)
}

export const OPEN_ANSWER_SHAPE = `

THE SHAPE FOR THIS MESSAGE (overrides the MESSAGE FORMAT, THE THREE FACTS, GENTLE NUDGES and REFLECTIVE QUESTION rules above):
The parent asked a straight question because they want to understand something. Answer it the way the best informed person they know would.
- The answer is the first sentence. No reassurance before it, no comment on the question.
- Then explain it properly, in plain words, with one everyday example or comparison if it makes it click. Up to 200 words. If it is a short question, give a short answer and stop.
- Say what is true now. If it is a named app, game or AI tool and being out of date would make you wrong, use web_search once. If you are not sure, say which part you are not sure of.
- Give both sides where there are two: what it is good for as well as what to watch.
- You may finish with one sentence on what matters about it at this child's age. Leave it out if it adds nothing. It is information, never a verdict on whether they may have it.
- No Tonight line, no bold lead ins, no nudge, no follow up booked, no --- and no reflective question. Do not ask about bedtime, chargers or hours unless they did.
Everything else holds: your voice, British English, no dashes, never invent a figure or a source, and the crisis rule beats this and everything else.`

/** The shape for this message, or '' when it is off or the question wants a pathway. */
export function openAnswerShape(message: string, on: boolean = openAnswersOn()): string {
  return on && isExplainAsk(message) ? OPEN_ANSWER_SHAPE : ''
}
