// SET IT UP WITH ME (DiGi feature D, 30 November 2026).
//
// Justin: "DiGi walks a parent through parental controls on the family's
// actual devices and accounts ... one step per screen, the exact menu path,
// tick when done ... every menu path checked against the maker's own current
// help page, with the source URL kept beside each step, and a step that cannot
// be verified is left out."
//
// So a step is data with its proof attached. The walk renders it, DiGi reads
// it, and lib/setup-with-me/setup.test.ts fails the build on a step with no
// source, a source off the maker's own site, or a dash in the words.

import type { AgeBand } from '@/lib/content/stages'

/** What a step serves in the family agreement, so the walk can quote the line. */
export type AgreementTopic = 'bedtime' | 'bedroom' | 'social' | 'spending' | 'contact'

export interface SetupStep {
  /** Stable for ever: progress rows store it. Rename the title, never the id. */
  id: string
  /** A short instruction, a verb first: "Turn on Downtime". */
  title: string
  /** The exact on screen labels in order, as the maker's help page names them. */
  path: string[]
  /** What to choose, in one or two plain sentences. */
  detail: string
  /** The maker's own help page the path was read on. */
  sourceUrl: string
  /** The day the path was read at that page, YYYY-MM-DD. */
  checked: string
  /** Bands the step is for. Absent means every band. */
  bands?: AgeBand[]
  /** What to pick at a given band, where the right choice differs by age. */
  byBand?: Partial<Record<AgeBand, string>>
  /** The agreement line this setting carries out, when it carries one out. */
  agreement?: AgreementTopic
  /** True for the step that links the accounts, which every later step needs. */
  first?: boolean
  /** For a walk with variants (broadband providers), the variant this step belongs to. */
  variant?: string
}

export interface SetupPlatform {
  /** The device_guides.device_key this walk completes, so the passport counts it. */
  key: string
  name: string
  /** Who makes the controls, as a parent would say it: "Apple", "Google". */
  maker: string
  /** One line under the title: what you need in your hand. */
  youNeed: string
  /** Rough minutes for the whole walk, said as "about ten minutes". */
  minutes: number
  /** What a step's source host must be. Every step's sourceUrl is checked against it. */
  sourceHosts: string[]
  /** The family_devices kinds this walk suits, for the device row button. */
  kinds?: ('phone' | 'tablet' | 'tv' | 'console' | 'computer')[]
  /** Set when the steps come from our app safety guide: that entry's slug. */
  fromGuide?: string
  /** Asked first when present: which provider. Steps then filter by variant. */
  variants?: { key: string; name: string }[]
  steps: SetupStep[]
  /** Told plainly at the end: what these settings do not do. */
  limits: string
}

/** A big software update that can move menus, so a finished walk is worth a recheck. */
export interface MajorUpdate {
  platform: string
  name: string
  /** Release day, YYYY-MM-DD. */
  released: string
  sourceUrl: string
}
