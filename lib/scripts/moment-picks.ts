// The Moment button's tiles, matched to scripts by hand.
//
// The tiles used to score every script on keywords, and when no script fitted
// they still served whichever came top: a trial parent of a ten year old who
// tapped Homework refusal could be handed words about something else. Now each
// tile and stage names the scripts a person chose, best first, and when none
// can be opened the sheet says so and asks for one line instead.
//
// Numbers only (scripts.sort_order). The words live in the database and are
// never copied here. The list runs own stage first, then the nearest age, and
// each cell needs a starter script where one fits, because a trial can open
// nothing else. Pure, so it is tested (moment-picks.test.ts).

export const MOMENT_STAGES = ['foundation', 'builder', 'explorer', 'shaper', 'independent'] as const
export type MomentStage = (typeof MOMENT_STAGES)[number]

export const MOMENT_TILES = ['wont-get-up', 'morning-tv', 'tv-off', 'phone-handover', 'bedtime', 'sibling-fight', 'homework'] as const
export type MomentTile = (typeof MOMENT_TILES)[number]

export const MOMENT_PICKS: Record<MomentTile, Record<MomentStage, number[]>> = {
  'wont-get-up':    { foundation: [9501],       builder: [9502],      explorer: [9503],      shaper: [9503],      independent: [9503] },
  'morning-tv':     { foundation: [1301, 3011], builder: [103],       explorer: [1307, 103], shaper: [1307, 103], independent: [1307, 9624] },
  'tv-off':         { foundation: [1302, 2],    builder: [103],       explorer: [103],       shaper: [111],       independent: [9624] },
  'phone-handover': { foundation: [1302, 2],    builder: [103],       explorer: [1308, 10],  shaper: [10],        independent: [9624] },
  'bedtime':        { foundation: [102],        builder: [1352, 102], explorer: [1308, 10],  shaper: [10],        independent: [115] },
  'sibling-fight':  { foundation: [9504],       builder: [9505],      explorer: [9506],      shaper: [9506],      independent: [9506] },
  // No homework script is open to a trial yet, so a trial is asked for one line.
  'homework':       { foundation: [1346],       builder: [1346],      explorer: [108],       shaper: [1108],      independent: [1108] },
}

export function isMomentTile(v: unknown): v is MomentTile {
  return typeof v === 'string' && (MOMENT_TILES as readonly string[]).includes(v)
}

function stageOf(stage: string | null | undefined): MomentStage | null {
  return (MOMENT_STAGES as readonly string[]).includes(stage ?? '') ? (stage as MomentStage) : null
}

// No child added yet: the middle of primary, with the ages said on the card.
export function picksFor(tile: MomentTile, stage: string | null | undefined): number[] {
  return MOMENT_PICKS[tile][stageOf(stage) ?? 'builder']
}

/** The best pick this account can open. `rows` is whatever the database let them read. */
export function firstOpenable<T extends { sort_order: number }>(picks: number[], rows: T[]): T | null {
  for (const n of picks) {
    const row = rows.find(r => r.sort_order === n)
    if (row) return row
  }
  return null
}

const AGES: Record<MomentStage, string> = {
  foundation: 'ages 4 to 7', builder: 'ages 8 to 10', explorer: 'ages 11 to 13', shaper: 'ages 13 to 15', independent: 'age 16 and up',
}

/** Said on the card when the words were written for another age, else null. */
export function ageNote(childStage: string | null | undefined, scriptStage: string | null | undefined): string | null {
  const written = stageOf(scriptStage)
  if (!written || written === childStage) return null
  return `Written for ${AGES[written]}. The words may still help.`
}
