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
// Pure: lib/digi/safety.ts holds the crisis and safeguarding checks and their
// openers, but it also starts the model client, so it cannot be loaded by a
// test with no install. The route reads those and hands them in here, and
// this file imports only the playbooks (lib/digi/incident.test.ts).
import { incidentPlaybookOnly, type IncidentKey } from '@/lib/digi/incident'

export const FLOOR_CLOSE = 'DiGi\'s own reply is not part of this message, because your chats are used up for now. These words are yours whatever your plan.'

// Both openers end by promising DiGi's words next. Here nothing follows, so
// that last sentence comes off and the plain close goes on.
const withoutPromise = (opener: string) => opener.trim().replace(/\s*What follows is[^.]*\.$/, '')

export type FloorSignals = {
  /** hasCrisisLanguage(message), with CRISIS_OPENER as `crisisOpener`. */
  crisis: boolean
  crisisOpener: string
  /** hasSafeguardingLanguage(message), with SAFEGUARDING_OPENER. */
  safeguarding: boolean
  safeguardingOpener: string
  incident: IncidentKey | null
}

/**
 * The fixed words for this message, or null when it is an ordinary question
 * and the limit should answer as it always has. Crisis first, then a bad
 * night's ten minutes, then the general safeguarding line: the same order the
 * full reply uses.
 */
export function safetyFloorReply(s: FloorSignals): string | null {
  if (s.crisis) return `${withoutPromise(s.crisisOpener)}\n\n${FLOOR_CLOSE}`
  if (s.incident) return incidentPlaybookOnly(s.incident)
  if (s.safeguarding) return `${withoutPromise(s.safeguardingOpener)}\n\n${FLOOR_CLOSE}`
  return null
}
