'use client'

import KidIcon, { type KidIconName } from '@/components/kid/KidIcon'
import HappyIcon, { type HappyIconName } from '@/components/kid/HappyIcon'

// Which tile icons have a drawn twin in the child's set.
const HAPPY_FOR: Partial<Record<KidIconName, HappyIconName>> = {
  jobs: 'jobs', time: 'time', star: 'wins', printables: 'print', games: 'games',
  deal: 'deal', lessons: 'lessons', keepsakes: 'heart',
}
import Link from 'next/link'
import SectionTiles, { type SectionTile } from '@/components/ui/SectionTiles'
import type { BoardStatus } from '@/lib/quests/board-status'

// The top of the Quests page: the four places a parent actually goes, as flat
// coloured tiles. Built the way the calmest parent apps do a browse grid (Good
// Inside's Discover): one solid colour per tile, a real drawn icon rather than
// an emoji, a bold title and one short line under it saying what happens.
//
// This replaces the pair of buttons that used to sit at the very top. Two
// buttons could not hold the four real destinations, so the extras were buried
// further down the page where nobody found them.
//
// The tiles carry live state now. Eight labels with no state filled the first
// screen of the page and told a parent nothing: whether anything needed them at
// all took scrolling through thirty six sections to find out. A tile with a
// number is a job to do, a tile without one is quietly done, which is how
// GoHenry and Greenlight both open. Only the tiles with a real outstanding
// action get a badge; inventing one so that every tile has something is how a
// parent learns the numbers do not mean anything.

type Tile = {
  href: string
  label: string
  sub: string
  icon: KidIconName
  /** A drawn icon picked by name, when the tile's own twin is already in use. */
  happy?: HappyIconName
  bg: string
  iconBg: string
  /** The icon's own colour, so eight tiles read as eight places. */
  iconColor: string
  /** Reads the live status into the badge, or null for a tile with no state. */
  badge?: (s: BoardStatus) => string | null
  /**
   * Notification red, for a count with a person waiting behind it.
   *
   * A function where one tile's badge can be either. The screen timer says
   * two different things: a child asking is a question waiting on an answer
   * and goes red, a timer merely running is worth knowing and is not a job to
   * do, so it stays quiet. Same tile, same badge slot, two different weights.
   */
  badgeTone?: 'quiet' | 'alert' | ((s: BoardStatus) => 'quiet' | 'alert')
  /**
   * Where the tile goes WHEN IT HAS A BADGE, if that is somewhere else.
   *
   * A badge is a promise that there is something to deal with. Following it has
   * to land on the thing it counted, or the number is decoration. Only set this
   * where the two genuinely differ; every other tile has one destination and
   * the badge is just extra detail about it.
   */
  hrefWithBadge?: string
}

const TILES: Tile[] = [
  {
    // Its own page now, not a scroll target.
    //
    // This was '#my-todo', so pressing Manage jobs scrolled the parent down a
    // long Quests page to a panel that then had a Close button on it. Justin
    // twice: "it should clearly goto a new page not scroll". A thing you
    // navigate to should be somewhere you have gone.
    // Named for the thing a parent came to do.
    //
    // "Manage jobs" is the maintenance word, and adding one is not maintenance,
    // it is the single most used action on this board. A parent with a job in
    // their head scans eight tiles for the word they are thinking, and the word
    // they are thinking is add.
    // The badge and the destination have to be the same thing.
    //
    // Justin: "on quest it says 1 in red on home page, click on it and you get
    // red 6 on jobs, but when you click jobs nothing there to match the 6."
    //
    // He is right and it was this line. The badge counts ticks WAITING TO BE
    // AGREED, the tile is called Add a job, and the link opened the page on its
    // Add a job tab. So a parent followed a red 6 to a form for creating a
    // seventh job, with the six it was counting sitting behind a tab they had
    // not been shown. Three surfaces, three different numbers, and none of them
    // where the number pointed.
    //
    // The page already takes ?tab, so the link now names the tab that HOLDS
    // what the badge counted. With nothing waiting it opens on Add, which is
    // what the tile is called and what a parent with a clear board came for.
    href: '/dashboard/quests/after-school', label: 'Jobs and star chart', sub: 'Add jobs, tick the week',
    hrefWithBadge: '/dashboard/quests/manage?tab=agree',
    icon: 'jobs', bg: 'var(--terracotta-lt)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#C0603A',
    // The one red count on the board. A ticked job is a child standing there
    // with the stars not yet theirs, which is the only thing on this page with
    // a person waiting on the other end of the number. Bare count, no word:
    // this badge shares its row with the icon on a half width tile, and the
    // red is already saying what kind of thing it is.
    badge: s => s.ticksToConfirm > 0 ? `${s.ticksToConfirm}` : null,
    badgeTone: 'alert',
  },
  {
    // Screen time, as a place you go rather than a card on the board.
    //
    // The timer has had its own page for a while and no tile pointing at it,
    // which is why a card kept having to sit on the Quests page to make it
    // reachable: first full width at the very top, then smaller and further
    // down, and neither was right. Justin, 31 July: it "should be one of those
    // tabs, not taking up quest main page space".
    //
    // The badge carries the only part a parent needs from the board itself. An
    // ask goes red, because a child has asked a person a question and cannot
    // start until it is answered, which is the same test the jobs tile passes.
    // A running timer is worth saying and is not a job to do, so it stays
    // quiet, and an idle house says nothing at all.
    href: '/dashboard/quests/timer', label: 'Screen timer', sub: 'Start it, and watch it together',
    // 'time', not 'star': the star chart tile two along already draws a star,
    // and two tiles wearing the same mark read as the same place.
    icon: 'time', bg: 'var(--tint-blue)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#2E6F8E',
    badge: s => s.timeAsks > 0
      ? `${s.timeAsks} asking`
      : s.timersRunning > 0
        ? `${s.timersRunning} running`
        : null,
    badgeTone: s => s.timeAsks > 0 ? 'alert' : 'quiet',
  },
  {
    // Everything that SETS the system rather than runs the day: the stars and
    // what they are worth, the reward being saved for, the child's link and QR
    // code, pings, routines and the idea lists. It was the bottom fifteen
    // screens of this page until 15 November 2026 and has its own page now.
    href: '/dashboard/quests/setup', label: 'Stars, rewards and sharing', sub: 'Set the deal, send their link',
    // Its own drawing, so it does not wear the star chart's mark two rows down.
    icon: 'star', happy: 'star', bg: 'var(--tint-butter)', iconBg: 'rgba(255,255,255,0.72)', iconColor: 'var(--terracotta-dark)',
  },
  {
    // The star chart is the starter pack, the one printable every family uses,
    // and it was two taps down inside Printables where a parent had to know it
    // existed to find it. It sits next to Manage jobs, in the same terracotta,
    // because they are one idea in two places: the jobs on the screen and the
    // same jobs on the fridge.
    href: '/dashboard/quests/after-school#chart', label: 'Print the star chart', sub: 'The same jobs, on the fridge',
    icon: 'star', bg: 'var(--terracotta-lt)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#B8860B',
    // Two different things this badge can say, and they are not the same
    // question.
    //
    // "To print" is real since migration 117: the print button writes a row, so
    // a family who has never made one is a fact rather than a guess. It goes
    // quiet on the first print and never comes back, because being chased about
    // a thing you have already done is how a badge stops meaning anything.
    //
    // "For Monday" is the weekly rhythm Justin asked for, and only ever appears
    // on a Saturday or Sunday, to a family who already prints the chart, when
    // there is no sheet for the week about to start. See chartWeekDue: the
    // three conditions are all there to keep this an offer rather than a nag.
    //
    // Both are short on purpose. These tiles are half a phone screen wide and
    // the badge shares its row with the icon, so fifteen characters clipped to
    // "Not prin...", which tells a parent nothing at all.
    badge: s => !s.starChartPrinted ? 'To print' : s.chartWeekDue ? 'For Monday' : null,
  },
  {
    href: '/dashboard/printables', label: 'Printables', sub: 'Every other sheet',
    icon: 'printables', bg: 'var(--tint-blue)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#2E6F8E',
    badge: s => s.printablesToConfirm > 0 ? `${s.printablesToConfirm} waiting` : null,
    // The badge counts finished sheets waiting for a confirm, and the confirm
    // card lives on the quests board, not the printables page.
    hrefWithBadge: '/dashboard/quests#printables-to-confirm',
  },
  {
    href: '/dashboard/quests/play', label: 'Learning games', sub: 'Play and earn stars',
    icon: 'games', bg: 'var(--tint-green)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#7A5CC0',
  },
  {
    href: '/dashboard/quests/deal', label: 'Our family deal', sub: 'Print it for the fridge',
    icon: 'deal', bg: 'var(--tint-sage)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#2F8F6B',
    badge: s => s.agreementSigned ? null : 'Not made',
  },
  // Lessons is not in this list any more. It was added when the board had no
  // way in to them, and since then Lessons has had a permanent tab in the bar
  // at the bottom of every screen, so the tile was a second door to a place
  // already one tap away, on a page whose trouble was too many doors.
  {
    // The keepsake shop had no way in from here: it sat behind the passport and
    // the sticker book, so a parent who never opened those never found it. It
    // is the physical end of the same pathway, the star chart and the Planet
    // Friends as things you can hold, so it earns a tile of its own.
    href: '/dashboard/keepsakes', label: 'Keepsakes', sub: 'Rewards you can hold',
    icon: 'keepsakes', bg: 'var(--terracotta-lt)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#D4600A',
    // Stars banked and not yet spent, across every child. A balance rather
    // than a queue, but it is still something owed: the child has earned these
    // and not been given anything for them. It falls as rewards are taken.
    badge: s => s.starsToSpend > 0 ? `${s.starsToSpend} stars` : null,
  },
  {
    // School reminders had a page and effectively no door. It sat in the Explore
    // grid far down Home labelled School tasks, which is not the words a parent
    // searches for, so the honest answer to where are the school reminders was
    // nowhere findable. It belongs here: a school reminder is a job the week
    // puts on the family, which is exactly what this board is for.
    href: '/dashboard/school', label: 'School reminders', sub: 'PE kit, library day, trips',
    icon: 'jobs', bg: 'var(--tint-green)', iconBg: 'rgba(255,255,255,0.72)', iconColor: '#1F6F8B',
    badge: s => s.schoolOpen > 0 ? `${s.schoolOpen} open` : null,
  },
]

// Same outlined tile as the passport page now, so the two read as one product.
// The flat fill with no edge was the softest thing on either page.
const ACCENT: Record<string, string> = {
  'var(--terracotta-lt)': 'var(--terracotta)',
  'var(--tint-blue)': '#A9C8E4',
  'var(--tint-green)': '#9CC3B4',
  'var(--tint-sage)': '#9CC3B4',
  'var(--tint-amber)': '#D6BE8A',
}

// How many tiles are ACTIONS. The rest are places.
//
// Justin, 15 November 2026, on this page: "seems way too much". Nine equal
// tiles was a fair answer to "where is everything" and the wrong answer to
// "what do I do here", because nine doors the same size say that nothing is
// the main thing. The two a parent uses daily stay as big tiles: add a job,
// and the screen timer, which is also where a child asking for time shows up.
// Everything else is somewhere a parent goes now and then, so it is one quiet
// list under them, the way Greenlight and GoHenry both keep one button on the
// chores screen and put the rest behind it. The badges all survive the move:
// a row with something waiting still says so.
const ACTIONS = 2

export default function QuestShortcuts({ status }: { status?: BoardStatus }) {
  const tiles: SectionTile[] = TILES.map(t => {
    const badge = status && t.badge ? t.badge(status) : null
    return {
      // A badged tile goes where its number lives. See hrefWithBadge.
      href: badge && t.hrefWithBadge ? t.hrefWithBadge : t.href,
      label: t.label, sub: t.sub,
      // The story icons from the child's home, where one exists, so the two
      // apps share a drawing style (the happy news finish, 5 September).
      icon: t.happy ? <HappyIcon name={t.happy} size={34} /> : HAPPY_FOR[t.icon] ? <HappyIcon name={HAPPY_FOR[t.icon]!} size={34} /> : <KidIcon name={t.icon} size={23} />,
      bg: t.bg, accent: ACCENT[t.bg] ?? 'var(--border)', iconColor: t.iconColor,
      ...(badge ? { badge, badgeTone: typeof t.badgeTone === 'function' ? t.badgeTone(status!) : (t.badgeTone ?? 'quiet') } : {}),
    }
  })
  const more = tiles.slice(ACTIONS)
  return (
    <>
      <SectionTiles tiles={tiles.slice(0, ACTIONS)} />
      {/* Folded (1 December 2026). To do today now answers "what do I do",
          so this list is the rest of Quests rather than the page itself, and
          seven rows of it were a screen a parent scrolled past every day. It
          opens itself when a row has something to say. */}
      <details open={more.some(t => t.badge)} style={{ marginBottom: 18 }}>
      <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', padding: '0 4px' }}>
        More in Quests
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>rewards, printables, games, the deal</span>
      </summary>
      <nav aria-label="More in Quests" style={{
        background: 'var(--white)', border: 'var(--edge)', boxShadow: 'var(--lift)',
        borderRadius: 'var(--radius-card)', overflow: 'hidden', marginTop: 8,
      }}>
        {more.map((t, i) => (
          <Link
            key={t.href + t.label}
            href={t.href}
            onClick={t.href.includes('#') ? () => {
              // A badge can point at a card on this same page. Next does not
              // scroll for a hash on the route it is already on, so do it.
              const el = document.getElementById(t.href.split('#')[1])
              if (el) el.scrollIntoView({ block: 'start' })
            } : undefined}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none',
              padding: '11px 14px', minHeight: 60, boxSizing: 'border-box',
              borderTop: i === 0 ? 'none' : '1px solid var(--border)',
            }}
          >
            <span aria-hidden style={{
              width: 40, height: 40, borderRadius: 'var(--radius-tile)', background: t.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              color: t.iconColor,
            }}>
              {t.icon}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)', color: 'var(--ink)', lineHeight: 1.25 }}>
                {t.label}
              </span>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.35 }}>
                {t.sub}
              </span>
            </span>
            {t.badge && (
              <span style={{
                flexShrink: 0, background: t.bg, border: 'var(--edge)', color: 'var(--ink)',
                borderRadius: 'var(--radius-pill)', padding: '0.25em 0.8em',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700,
              }}>
                {t.badge}
              </span>
            )}
            <span aria-hidden style={{ flexShrink: 0, color: 'var(--ink-muted)', fontSize: 'var(--text-lg)', lineHeight: 1 }}>›</span>
          </Link>
        ))}
      </nav>
      </details>
    </>
  )
}
