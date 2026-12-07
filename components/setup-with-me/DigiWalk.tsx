import Link from 'next/link'

import { getTrialConfig } from '@/lib/config/trial'
import { WALK_CLIPS } from '@/lib/setup-with-me/clips'

import css from './DigiWalk.module.css'
import WalkClip from './WalkClip'

// THE DOOR FROM A PUBLIC PAGE INTO DIGI'S SETTINGS WALK (7 December 2026).
//
// Justin, on the tick box list of an app's age page: the empty boxes should
// link to "ask DiGi to walk you through it", take the parent to sign in, tell
// them what they get free, and every page where we recommend settings should
// offer the same.
//
// So one component, two sizes, used wherever a page lists settings to change:
// the app pages (the "What to set" list and the setup steps) and the device
// pages under /parental-controls. Each links into Set it up with me
// (/dashboard/devices/setup/<key>) through the starter pack, so a new parent
// makes an account and lands in the walk, and a signed in one goes straight
// through (lib/app-safety/handoff.ts builds the links).
//
// The pattern is the setup list most apps use (Shopify, Instagram and
// Discord on Mobbin): the tasks as rows, and one action that opens the guided
// version. One action under the list rather than a link on every row, because
// the rows are our guidance for the age and the walk's steps are the maker's
// menus, so a row does not always have a step of its own to open.
//
// IT SHOWS THE WALK. Each door carries a short silent clip of the real walk
// for that app or device (WalkClip.tsx), when one has been recorded.
//
// WHAT IS FREE IS READ, NOT WRITTEN. The days and the daily DiGi limit are
// pricing decisions that live in platform_config (lib/config/trial.ts). These
// are static pages, so the numbers are read when the page is built, and the
// reader falls back to its own constants if the table cannot be reached.

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const word = (n: number) => WORDS[n] ?? String(n)

/** What a new parent gets before paying, in one line. */
async function FreeLine() {
  const { days, digiDailyLimit } = await getTrialConfig()
  return (
    <p className={css.note}>
      Free to start, no card. The walk is part of membership, and yours to try in the {word(days)} free {days === 1 ? 'day' : 'days'}, with {word(digiDailyLimit)} {digiDailyLimit === 1 ? 'question' : 'questions'} for DiGi each day.
    </p>
  )
}

// eslint-disable-next-line @next/next/no-img-element
const Star = ({ size }: { size: number }) => <img src="/digi-squad/DiGi-star-3d.png" alt="" width={size} height={size} className={css.star} />

/** The full card, under a page's setup steps. */
export function DigiWalkCard({ href, walkKey, name, minutes, track, headingId = 'walk-h' }: { href: string; walkKey: string; name: string; minutes: number; track: string; headingId?: string }) {
  return (
    <aside aria-labelledby={headingId} className={WALK_CLIPS.has(walkKey) ? `${css.walk} ${css.hasClip}` : css.walk}>
      <Star size={56} />
      <div className={css.text}>
        <h3 id={headingId} className={css.title}>Set it up with DiGi</h3>
        <p className={css.line}>DiGi takes you through these same steps one screen at a time, matched to your child&apos;s age, with a tick as each one is done. Show DiGi a screenshot of a setting and it tells you whether it looks right. About {minutes} minutes, with your child beside you.</p>
        <Link href={href} className="btn btn-ink" data-track={track} style={{ minHeight: '48px' }}>Set it up with me</Link>
        <FreeLine />
      </div>
      {WALK_CLIPS.has(walkKey) && <WalkClip walkKey={walkKey} name={name} />}
    </aside>
  )
}

/** The short one, at the foot of a list of settings to change. */
export function DigiWalkAsk({ href, walkKey, name, track }: { href: string; walkKey: string; name: string; track: string }) {
  return (
    <div className={WALK_CLIPS.has(walkKey) ? `${css.ask} ${css.hasClip}` : css.ask}>
      <Star size={44} />
      <div className={css.text}>
        <p className={css.askLine}>DiGi takes you through {name}&apos;s settings one screen at a time and ticks each one off with you.</p>
        <Link href={href} className="btn btn-ink" data-track={track} style={{ minHeight: '48px' }}>Ask DiGi to walk you through it</Link>
        <FreeLine />
      </div>
      {WALK_CLIPS.has(walkKey) && <WalkClip walkKey={walkKey} name={name} />}
    </div>
  )
}
