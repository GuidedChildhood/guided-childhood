// Do Muse's own example questions reach the ending scripts?
//
// Muse named three questions the connector must answer. On 7 December 2026 the
// second found no script and the third found "Too young for a first social
// media account". lib/muse/time-intent.ts reads both as questions about time;
// this keeps that true, and keeps it from firing on questions that are not.
//
// Usage: node --experimental-strip-types scripts/check-muse-time-intent.mjs

import { readFileSync } from 'node:fs'
import { hasTimeIntent, timeScriptFor, TIME_SCRIPTS, TIME_SCRIPT_NO_AGE } from '../lib/muse/time-intent.ts'

let failed = 0
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  ${detail}` : ''}`)
  if (!ok) failed++
}

const YES = [
  'How long should they be on there?',
  "They've been on there too long — what do I do?",
  'They’ve been on there too long, what do I do?',
  'he has been on his tablet for hours',
  'she will not come off her phone',
  "my son won't get off the xbox",
  'what is a sensible screen time limit for a 9 year old',
  'she is on it too much',
]
const NO = [
  'Should my child be on Instagram?',
  'my daughter is too young for snapchat',
  'someone added my daughter to a whatsapp group',
  'how do I talk to my son about a scary video',
  'hello',
]
for (const q of YES) check(`time question: ${q}`, hasTimeIntent(q))
for (const q of NO) check(`not a time question: ${q}`, !hasTimeIntent(q))

check('no age leads with the stopping point script', timeScriptFor('How long should they be on there?', null) === TIME_SCRIPT_NO_AGE)
check('a teenager leads with coming off the phone', timeScriptFor('been on there too long', 'shaper') === 10)
check('a question that is not about time leads with nothing', timeScriptFor('Should my child be on Instagram?', 'shaper') === null)

// The route strips the asking words before matching, and "too" must be one of
// them or the third question goes back to "Too young".
const source = readFileSync(new URL('../lib/muse/scripts.ts', import.meta.url), 'utf8')
check('the Muse matcher drops too, long and much', /ASKING_WORDS = .*\|too\|long\|much\)/.test(source))
check('the Muse matcher asks for the time script', source.includes('timeScriptFor(query, stage)'))
check('every stage has a script', Object.values(TIME_SCRIPTS).every(n => Number.isInteger(n) && n > 0))

console.log(failed ? `\n${failed} failed` : '\nall passed')
process.exit(failed ? 1 : 0)
