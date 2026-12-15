// THE SAFETY FLOOR: what every signed in parent gets, whatever their plan.
//
// Until 15 December 2026 a parent on the free days who had used the day's
// chats, a member at the fair use ceiling, and a parent whose free days had
// ended were all refused before the route looked at what they had asked. So
// "someone is threatening to share images of my child" was answered with
// "DiGi has helped all it can today". The route's own comment on the image
// gate already said the principle: these words are owed to anyone signed in,
// and they cost nothing. Only the gate honoured it.
//
// This is the same principle for the other fixed words: the route to a real
// person in a crisis, the ten minutes of a bad night, and the CEOP line. They
// come from code, not from a model, so a limit on model calls has no reason to
// stop them. A parent past their limit gets these and is told plainly that
// DiGi's own reply is what is waiting. Nothing else about the limits changes:
// no model is called, no chat is counted and nothing is saved.
//
// Pure, so it is tested with no install (lib/digi/incident.test.ts).
import { hasCrisisLanguage, hasSafeguardingLanguage, CRISIS_OPENER, SAFEGUARDING_OPENER } from '@/lib/digi/safety'
import { incidentPlaybookOnly, type IncidentKey } from '@/lib/digi/incident'

export const FLOOR_CLOSE = 'DiGi\'s own reply is not part of this message, because your chats are used up for now. These words are yours whatever your plan.'

// Both openers end by promising DiGi's words next. Here nothing follows, so
// that last sentence comes off and the plain close goes on.
const withoutPromise = (opener: string) => opener.trim().replace(/\s*What follows is[^.]*\.$/, '')

/**
 * The fixed words for this message, or null when it is an ordinary question
 * and the limit should answer as it always has. Crisis first, then a bad
 * night's ten minutes, then the general safeguarding line: the same order the
 * full reply uses.
 */
export function safetyFloorReply(message: string, incident: IncidentKey | null): string | null {
  const text = String(message ?? '')
  if (hasCrisisLanguage(text)) return `${withoutPromise(CRISIS_OPENER)}\n\n${FLOOR_CLOSE}`
  if (incident) return incidentPlaybookOnly(incident)
  if (hasSafeguardingLanguage(text)) return `${withoutPromise(SAFEGUARDING_OPENER)}\n\n${FLOOR_CLOSE}`
  return null
}
