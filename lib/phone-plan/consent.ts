// The words beside the unticked box, kept by version (migration 446). A lead's
// marketing_consent_source names one of these, so the record of how someone
// said yes always reads back to the exact sentence they saw. Change the words,
// add a version: never edit one already shown to a parent.

export const PHONE_PLAN_CONSENT = {
  'phone-plan-result-v1': 'Yes, Guided Childhood can email me one idea to try at home, once a week at most. I can stop them any time.',
  'phone-plan-free-v1': 'Yes, Guided Childhood can email me one idea to try at home, once a week at most. I can stop them any time.',
} as const

export type PhonePlanConsentSource = keyof typeof PHONE_PLAN_CONSENT

export const PHONE_PLAN_CONSENT_WORDS = PHONE_PLAN_CONSENT['phone-plan-result-v1']

export function consentSourceFor(from: unknown): PhonePlanConsentSource {
  return from === 'free' ? 'phone-plan-free-v1' : 'phone-plan-result-v1'
}
