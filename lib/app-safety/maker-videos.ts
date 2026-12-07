// The maker's own films of a setup step, linked beside the step.
//
// Justin, 7 December 2026: "can we show footage of the actual app interface"
// and then "can you research if this footage is anywhere on the web". It is:
// Roblox has a film per parental control on its own YouTube channel, and Snap
// has short films of Family Centre on its parents' page. We link to them and
// never copy them, because the screens and the films are the makers' own.
// TikTok has no step by step film of Family Pairing that we could find, so
// that one waits for footage Justin films on a test account
// (plans/week-of-2026-12-07-real-app-footage-plan.md).
//
// A step film is keyed by words the step must contain, never by its position,
// so a step that is rewritten or moved loses its film loudly in the test
// rather than pointing at the wrong one.

export interface StepVideo {
  /** Words the step's text contains. Exactly one step may match. */
  match: string
  /** The film's own title, as the maker published it. */
  title: string
  url: string
}

export interface MakerVideos {
  /** The short name a parent knows the maker by. */
  by: string
  steps: StepVideo[]
  /** A page of the maker's films that do not map to one step. */
  page?: { line: string; label: string; url: string }
  /** When the films were last opened and their titles read. */
  checked: string
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`

export const MAKER_VIDEOS: Record<string, MakerVideos> = {
  roblox: {
    by: 'Roblox',
    checked: '2026-12-07',
    steps: [
      { match: 'Add parent', title: 'How to Set Up a Roblox Parent Account and Link It to Your Child’s Account', url: yt('KQ8sP00pmGk') },
      { match: 'Content maturity', title: 'How to Set the Content Maturity Level for Your Child on Roblox', url: yt('J7sga3CFWZ0') },
      { match: 'In Communication', title: 'How to Manage Your Child’s Communication and Chat Settings on Roblox', url: yt('nKiWWH7eCtY') },
      { match: 'Monthly spending limit', title: 'How to Set Up Spending Limits and Notifications on Roblox', url: yt('USS1a6hPJbE') },
    ],
  },
  snapchat: {
    by: 'Snapchat',
    checked: '2026-12-07',
    steps: [],
    page: {
      line: 'Snapchat has short films of Family Centre in use, made by Snapchat itself.',
      label: 'Watch them on Snapchat’s page for parents',
      url: 'https://parents.snapchat.com/family-center?lang=en-GB',
    },
  },
}

/** The maker's film of this step, if there is one. */
export function videoForStep(slug: string, step: string): StepVideo | null {
  return MAKER_VIDEOS[slug]?.steps.find(v => step.includes(v.match)) ?? null
}
