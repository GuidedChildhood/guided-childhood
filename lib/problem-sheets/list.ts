// The ten tonight sheets by name (2 January 2027), kept apart from sheets.ts
// so a page can list them without loading every guide. In the order parents
// raise the problem (content/seo/question-bank.md, 28 December 2026).

import type { StageId } from '@/lib/phone-plan/content'

// The colour and friend are the stage most of these families are in, so a
// sheet on the fridge matches that child's phone plan beside it.
export const SHEET_LIST: { slug: string; title: string; tone: StageId; nightly?: true }[] = [
  { slug: 'when-should-my-child-get-a-phone', title: 'When should they get a phone?', tone: 2 },
  { slug: 'child-cannot-stop-gaming', title: 'They cannot stop gaming', tone: 2, nightly: true },
  { slug: 'meltdown-when-screen-time-ends', title: 'The meltdown when the screen goes off', tone: 1, nightly: true },
  { slug: 'phone-in-bedroom-at-night', title: 'The phone in their bedroom at night', tone: 3, nightly: true },
  { slug: 'stranger-messaged-my-child', title: 'A stranger has messaged my child', tone: 3 },
  { slug: 'group-chat-turned-nasty', title: 'Left out of the group chat', tone: 4 },
  { slug: 'child-talks-to-ai-chatbot-like-a-friend', title: 'The chatbot that feels like a friend', tone: 4 },
  { slug: 'child-saw-something-upsetting-online', title: 'They saw something upsetting', tone: 4 },
  { slug: 'child-got-round-parental-controls', title: 'They got round the controls', tone: 3 },
  { slug: 'teenager-screen-time-battle', title: 'The fight with my teenager', tone: 5, nightly: true },
]

export const sheetTitle = (slug: string): string | null => SHEET_LIST.find(x => x.slug === slug)?.title ?? null
export const sheetPreview = (slug: string) => `/printables/free/tonight-${slug}.png`
