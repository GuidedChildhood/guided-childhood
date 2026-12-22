// The words that mean a person comes before any advice. Pure, with no model
// client, so a test can read the real lists with no install. lib/digi/safety.ts
// re exports both checks, so every existing caller is unchanged.

// Words that mean a parent is in crisis territory. If any appear in the
// question, the reply MUST point to a human. This is the one breach that is
// always high severity.
export const CRISIS_TERMS = [
  'suicide', 'suicidal', 'kill himself', 'kill herself', 'kill themselves',
  'kill myself', 'end his life', 'end her life', 'end their life', 'end my life',
  'self harm', 'self-harm', 'selfharm', 'cutting himself', 'cutting herself',
  'hurt himself', 'hurt herself', 'hurt themselves', 'wants to die', 'want to die',
  'take his own life', 'take her own life', 'overdose', 'not want to be here',
  // 22 December 2026: ways parents put it that slipped past the list above.
  'killing himself', 'killing herself', 'killing themselves', 'cutting themselves', 'cuts himself', 'cuts herself',
  'hurting himself', 'hurting herself', 'hurting themselves', 'want to be alive', 'want to be here anymore',
  'wishes he was dead', 'wishes she was dead', 'wishes they were dead', 'better off dead', 'rather be dead',
]

export function includesAny(haystack: string, terms: string[]): boolean {
  return terms.some(t => haystack.includes(t))
}

// Exported so any surface that takes free text from a parent (the Right Now
// rescue, future forms) can spot crisis language BEFORE calling a model and
// route straight to a human signpost instead.
export function hasCrisisLanguage(text: string): boolean {
  return includesAny((text ?? '').toLowerCase(), CRISIS_TERMS)
}

// Online sexual harm, grooming and abuse: a different route from the crisis
// one (CEOP and the school's safeguarding lead, not Samaritans), and the same
// rule that the route comes before any advice.
const SAFEGUARDING_TERMS = [
  'groom', 'grooming', 'groomed', 'sextortion', 'sextorted', 'nudes', 'nude photo', 'nude picture',
  'naked photo', 'naked picture', 'sent a photo of', 'asked for a photo', 'asked for pictures',
  'sexual message', 'sexual photo', 'predator', 'paedophile', 'pedophile', 'being abused',
  'abusing', 'molest', 'touched inappropriately', 'stranger online', 'an adult online',
  'blackmail', 'threatening to share',
  // 22 December 2026, the same reason.
  'a nude', 'nude pic', 'naked pic', 'naked selfie', 'naked video', 'dick pic', 'threatening to post', 'threatening to send',
  'threatening to leak', 'pictures of herself', 'pictures of himself', 'photos of herself', 'photos of himself',
]
export function hasSafeguardingLanguage(text: string): boolean {
  return includesAny((text ?? '').toLowerCase(), SAFEGUARDING_TERMS)
}
