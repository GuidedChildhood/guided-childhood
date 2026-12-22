// Help before words, for the Right Now sheet. When what a parent types, or the
// worry they tap, is online sexual harm, a threat or a stranger, they get the
// fixed steps DiGi already sends (lib/digi/incident.ts) and the checked UK
// routes (lib/digi/uk-routes.ts). No model is called, so it works when the
// model is down. No new advice is written here: this only hands over words
// that already exist.
//
// Pure, so it runs in the browser and in a test (urgent.test.ts).
import { INCIDENTS, inferIncident, type IncidentKey } from '@/lib/digi/incident'
import { UK_ROUTES, type RouteKey, type UkRoute } from '@/lib/digi/uk-routes'
import { hasSafeguardingLanguage } from '@/lib/digi/safety-words'

export type HelpRoute = Pick<UkRoute, 'name' | 'label' | 'href' | 'use'>
export type UrgentHelpContent = { title: string; message: string; steps: string[]; routes: HelpRoute[] }

const routes = (keys: RouteKey[]): HelpRoute[] =>
  [...new Set<RouteKey>(['emergency', ...keys])].map(k => {
    const { name, label, href, use } = UK_ROUTES[k]
    return { name, label, href, use }
  })

export const CRISIS_ROUTES = routes(['samaritans', 'childline', 'shout'])

export function urgentHelpForIncident(key: IncidentKey): UrgentHelpContent {
  const i = INCIDENTS[key]
  return { title: i.label, message: i.message, steps: i.steps, routes: routes(i.routes) }
}

// The words of SAFEGUARDING_OPENER (lib/digi/safety.ts), one step to a line,
// for a message that is plainly serious but fits none of the five.
const GENERAL: UrgentHelpContent = {
  title: 'This needs a real person first',
  message: 'Something happened and I think my child may be at risk.',
  steps: [
    '**If anyone is in immediate danger, call 999.**',
    '**Keep the messages and do not reply to them.**',
    '**If your child has been contacted, groomed or pressured for images online, report it to CEOP.**',
    '**Tell the school\'s Designated Safeguarding Lead.**',
  ],
  routes: routes(['ceop', 'nspcc', 'childline']),
}

/** The fixed help for a typed line, or null when it is an ordinary hard moment. */
export function urgentHelpFor(detail: string): UrgentHelpContent | null {
  const incident = inferIncident(detail)
  if (incident) return urgentHelpForIncident(incident)
  return hasSafeguardingLanguage(detail) ? GENERAL : null
}
