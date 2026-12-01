import { appPageTitle } from './content'
import type { AppEntry } from './types'

// THE SEARCH RESULT, WRITTEN TO BE CLICKED (Justin, 1 December 2026).
//
// Search Console, connected on 30 November, showed the Roblox age pages seen
// most of any page (about 1,200 times in four weeks, average position 7 to 17)
// and clicked almost never: the whole site ran at about 0.4 percent of views
// turning into a click. The page answers well; the result in Google did not
// say so. Its title was the bare question and its description the first
// sentence of the answer, "the question is how it is set up rather than
// whether it is allowed", which tells a parent nothing they can use.
//
// So for the apps listed here, the search title names what the page gives
// (the settings, chat, Robux) and the description gives the age specific fact
// first, then what they will find. Every fact restates one already sourced
// and checked in apps.ts (Roblox's age groups and consent rules, minAge.note,
// checked 22 November 2026). The page itself, its h1 and its answer, is
// unchanged: this is only the title and description Google shows.
//
// Roblox first, as a test: read its click rate in Search Console on 15
// December against the other app pages, and extend to the next apps by views
// only if it moved. The rest keep the plain question and the direct answer.

export type Snippet = { title: string; description: string }

const ROBLOX_GROUP = (age: number) => (age <= 8 ? 'Roblox Kids' : age <= 15 ? 'Roblox Select' : 'full Roblox')

function roblox(age: number | null): Snippet | null {
  if (age === null) {
    return {
      title: 'Is Roblox safe for children? Settings, chat, Robux',
      description: 'Roblox puts children in Roblox Kids (5 to 8) or Roblox Select (9 to 15), and chat needs a parent at first. The settings, Robux limits and what to say.',
    }
  }
  const chat = age < 9
    ? 'where chat stays off unless you agree'
    : age < 13
      ? 'and direct chat needs your consent until 13'
      : 'and direct chat no longer needs your consent'
  return {
    title: `${appPageTitle({ name: 'Roblox' }, age)} Settings, chat, Robux`,
    description: `At ${age}, your child is in ${ROBLOX_GROUP(age)}, ${chat}. The settings to change first, Robux limits and what to say.`,
  }
}

const BUILDERS: Record<string, (age: number | null) => Snippet | null> = { roblox }

/** The search title and description for an app page, or null to keep the plain question and direct answer. */
export function searchSnippet(app: Pick<AppEntry, 'slug'>, age: number | null): Snippet | null {
  return BUILDERS[app.slug]?.(age) ?? null
}
