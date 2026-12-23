'use client'

import { useState } from 'react'

import WorryIcon from '@/components/onboarding/WorryIcon'
import { worriesForAge, CATCH_ALL_ID } from '@/lib/onboarding/worries'
import { OWN_WORRIES_MAX, ownLines, resolveOwn } from '@/lib/concerns/normalise'

// The grid of worries, in the happy news finish.
//
// A white card on the warm ground with an ink edge and a hard 4px ledge, the
// colour carried by the icon plate rather than the fill, exactly as the parent
// home tiles do (components/ui/SectionTiles). Chosen goes butter and the ledge
// deepens to 5px, so a ticked tile reads across a room instead of asking to be
// compared with its neighbour, and the tick badge says it a second way for
// anybody who cannot tell the two backgrounds apart.
//
// Its own component so the wizard and /dev/worries draw the same thing, which
// is the only way a screen behind a login can be checked at 390 and 1200.
//
// ── THE ONE WE OPEN ON ──────────────────────────────────────────────────────
//
// Justin, 9 September 2026, on the old quiz: "says start here on several icons
// which does not make sense." It did not. That screen put a "Start with this"
// chip on EVERY ticked tile except the first, because it was a button for
// promoting one, but it read as a label claiming three different tiles were
// the starting point at once.
//
// So the control is gone and the fact stays: the first one ticked is the one
// tomorrow opens on, one pill says so on that tile alone, and untick and
// retick is how you change it. Two taps, no chrome, nothing to misread.
//
// The pill says "First" and not "We start here" because a 164px tile at 390
// wraps the longer phrase onto two lines inside the card, which looks like a
// mistake. The full sentence is under the grid, where it has the width.
//
// The pill sits beside the tick badge and takes no room, so ticking a tile
// never nudges the grid under a thumb that is still choosing.

export default function WorryPicker({
  selected, onToggle, primary, other, onOther, initial, age,
}: {
  /** Puts the likeliest worries for this age first. */
  age?: number | null
  selected: string[]
  onToggle: (id: string) => void
  /** The worry tomorrow opens on. Omit for a plain grid with no marker. */
  primary?: string | null
  /** Their own words, when Something else is ticked. Omit both to hide it. */
  other?: string
  onOther?: (text: string) => void
  /**
   * How many tiles to show before "See more". Omit to show them all.
   *
   * Justin, 16 November 2026: twelve at once can overwhelm, and this is only
   * the start; the platform raises the rest as the child grows and DiGi adds
   * whatever comes up. So the stage check shows the six most common, the other
   * six one tap away. A ticked tile is never hidden by folding.
   */
  initial?: number
}) {
  const saved = ownLines(other)
  const showOther = onOther !== undefined && selected.includes(CATCH_ALL_ID)
  // The box holds a draft and Add keeps it (Justin, 9 September 2026). What is
  // kept leaves the box and joins the list under it, so adding another is the
  // obvious next thing to do ("clear they can add more", 22 December 2026).
  const [draft, setDraft] = useState('')
  const keep = (lines: string[]) => onOther?.(lines.join('\n'))
  const commit = () => {
    if (!draft.trim()) return
    keep([...saved, draft.trim()])
    setDraft('')
  }
  const [open, setOpen] = useState(false)
  const all = worriesForAge(age)
  const named = all.filter(w => w.id !== CATCH_ALL_ID)
  const catchAll = all.filter(w => w.id === CATCH_ALL_ID)
  const folds = initial !== undefined && !open && named.length > initial
  const shown = folds
    ? named.filter((w, i) => i < initial || selected.includes(w.id))
    : named
  const hiddenCount = named.length - shown.length
  // Two grids from one drawing: the worries, then Add your own on its own under
  // See more, with its box directly beneath it.
  const grid = (list: typeof all) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 9em), 1fr))', gap: '10px', alignItems: 'stretch' }}>
      {list.map(w => {
        const on = selected.includes(w.id)
        const first = primary === w.id
        return (
          <button
            key={w.id}
            onClick={() => { if (on && w.id === CATCH_ALL_ID) keep([]); onToggle(w.id) }}
            aria-pressed={on}
            style={{
              background: on ? 'var(--terracotta-lt)' : '#fff',
              border: 'var(--edge)',
              borderRadius: 'var(--radius-card)',
              boxShadow: on ? 'var(--lift-deep)' : 'var(--lift)',
              // Room for the badge in the top right, and a floor that keeps a
              // one word tile the same height as "Seeing things they should
              // not" so the grid never looks half built.
              padding: '13px 13px 15px',
              minHeight: 118,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex', flexDirection: 'column', gap: '9px',
              height: '100%',
              position: 'relative',
              transition: 'background 0.12s, box-shadow 0.12s',
              // Something else spans the row: with twelve tiles above it, a
              // lone card under one column read as a leftover rather than as
              // the open door it is.
              ...(w.id === CATCH_ALL_ID ? { gridColumn: '1 / -1', minHeight: 0 } : {}),
            }}
          >
            <span aria-hidden style={{
              width: 44, height: 44, borderRadius: 'var(--radius-tile)',
              background: w.tint, border: 'var(--edge)', boxSizing: 'border-box',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: 'var(--ink)',
            }}>
              <WorryIcon name={w.icon} size={24} />
            </span>
            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'var(--text-md)', lineHeight: 1.25, color: 'var(--ink)',
            }}>
              {w.id === CATCH_ALL_ID && onOther ? 'Add your own' : w.label}
            </span>
            {/* What we bring for it (16 November 2026): the tile names the
                problem and then what changes, so the grid reads as a menu of
                help rather than a list of things going wrong at home. */}
            <span style={{
              fontSize: 'var(--text-sm)', fontWeight: 600, lineHeight: 1.35,
              color: 'var(--ink-soft)', marginTop: -4,
            }}>
              {w.id === CATCH_ALL_ID && onOther ? 'Not here? Type it in, as many as you like' : w.promise}
            </span>
            {/* Beside the tick, not under the words: a row kept for it at the
                foot of every tile was 30px of nothing on each one and pushed the
                third row off a phone (22 December 2026). */}
            {first && selected.length > 1 && (
              <span style={{
                position: 'absolute', top: 10, right: 40,
                fontSize: 'var(--text-sm)', fontWeight: 800, lineHeight: 1,
                background: 'var(--ink)', color: 'var(--terracotta)',
                borderRadius: 'var(--radius-pill)', padding: '4px 9px',
              }}>
                First
              </span>
            )}
            {on && (
              <span aria-hidden style={{
                position: 'absolute', top: 9, right: 9,
                width: 24, height: 24, borderRadius: '50%',
                background: 'var(--terracotta)', border: 'var(--edge)',
                boxSizing: 'border-box',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
  return (
    <div>
    {grid(shown)}

    {folds && hiddenCount > 0 && (
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          marginTop: 10, width: '100%', minHeight: 48, padding: '12px 16px',
          background: 'none', border: '1.5px dashed var(--border)', borderRadius: 'var(--radius-tile)',
          font: 'inherit', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)',
          cursor: 'pointer',
        }}
      >
        See {hiddenCount} more
      </button>
    )}

    <div style={{ marginTop: 10 }}>{grid(catchAll)}</div>

    {/* ── SOMETHING ELSE, IN THEIR OWN WORDS ────────────────────────────────
        Justin, 9 September 2026: "How do we deal with something else? Note
        they can add as many as they want and all areas we will cover through
        the journey."

        It was the one tile that did nothing. No slug, so no concern row, so
        the parent who could not find themselves in nine tiles told us their
        worry and we dropped it between the question and the check in. Their
        words become a real worry now, rated at check in beside the rest.

        The field appears only once the tile is ticked, so nine tiles do not
        arrive with a text box under them, and it is never required: a parent
        who ticks it and types nothing has still said "there is something
        else", which is worth hearing on its own. */}
    {showOther && (
      <div style={{ marginTop: 12 }}>
        {saved.length > 0 && (
          <ul data-own-worries style={{ listStyle: 'none', margin: '0 0 12px', padding: 0, display: 'grid', gap: 8 }}>
            {saved.map(line => {
              // Said out loud when we know the worry by another name: filing
              // "tikok all evening" under Social media is right, and doing it
              // silently is how a parent comes to think we lost their answer.
              const known = resolveOwn(line).filter(w => w.matched).map(w => w.label)
              return (
                <li key={line} style={{
                  display: 'flex', alignItems: 'center', gap: 10, background: 'var(--terracotta-lt)',
                  border: 'var(--edge)', borderRadius: 'var(--radius-tile)', padding: '6px 6px 6px 14px',
                }}>
                  <span style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.35, overflowWrap: 'anywhere' }}>
                    <strong>{line}</strong>
                    {known.length > 0 && !known.some(k => k.toLowerCase() === line.toLowerCase()) && <><br />Kept with {known.join(' and ')}</>}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${line}`}
                    onClick={() => keep(saved.filter(l => l !== line))}
                    style={{ flexShrink: 0, width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-lg)', fontWeight: 800, color: 'var(--ink)' }}
                  >
                    ×
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        {saved.length < OWN_WORRIES_MAX && (<>
        <label
          htmlFor="worry-other"
          style={{ display: 'block', marginBottom: 7, fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--ink)' }}
        >
          {saved.length ? 'Anything else?' : 'What is it, in your words?'}
        </label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
          <input
            id="worry-other"
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value.slice(0, 80))}
            // Kept on blur and on Enter as well as on the button, so nobody
            // loses their words by carrying on.
            onBlur={commit}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); commit() } }}
            placeholder={saved.length ? 'Add another' : 'Getting off the Switch at teatime'}
            maxLength={80}
            style={{
              flex: '1 1 0', minWidth: 0, boxSizing: 'border-box', padding: '13px 15px',
              background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-tile)', boxShadow: 'var(--lift)',
              fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', color: 'var(--ink)',
            }}
          />
          <button
            type="button"
            onClick={commit}
            disabled={!draft.trim()}
            style={{
              flexShrink: 0, padding: '13px 20px', color: 'var(--ink)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
              background: draft.trim() ? 'var(--terracotta)' : 'var(--border)',
              boxShadow: draft.trim() ? 'var(--lift)' : 'none',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-md)',
              cursor: draft.trim() ? 'pointer' : 'default',
            }}
          >
            Add
          </button>
        </div>
        </>)}
        <p style={{ margin: '8px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          We ask how each one is going, the same as the others.
        </p>
      </div>
    )}
    </div>
  )
}
