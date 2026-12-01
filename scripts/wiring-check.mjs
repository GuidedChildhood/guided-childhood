#!/usr/bin/env node
//
// The wiring check: is every surface actually connected to the rest?
//
// We already check three things well. Config is checked by looking (a missing
// key is visible), schema by reading the columns, and crons by heartbeat (a
// dead job stops writing rows). DiGi has its own eval suite on a Monday cron
// that generates real replies and grades them twice.
//
// None of that could catch what actually broke. On 31 July, in one day:
//
//   ask had no code anywhere that could tick it, so no child had ever
//     completed a day since the five a day shipped, and the streak, the
//     celebration and the Planet Friends all sat downstream of it
//   WeeklyReviewCard was imported nowhere at all, built and styled and never
//     rendered for anyone
//   /k/<token>/balance was linked from the five a day and 404'd
//   five surfaces disagreed about what "this week" means, so the same child
//     read 163 stars on one screen and 116 on another
//
// Every one of those passed every health check, because in each case the
// system was up, connected, configured and doing the wrong thing. Health and
// correctness are different questions.
//
// What they have in common is better than that: they are all STATIC FACTS
// ABOUT THE CODE. You do not need a database, a session or a running app to
// know that a link points at a route that does not exist, or that a component
// is imported nowhere, or that a step key has nothing that can write it. So
// these run in CI in about a second and cost nothing.
//
// Deliberately four checks, not fourteen. A check that cries wolf gets
// ignored, and the first one ignored will be the real one. Each of these
// earned its place by catching something that actually shipped.
//
// Usage: node scripts/wiring-check.mjs
// Exits 1 if anything is broken, so CI fails.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const ROOT = process.cwd()
const errors = []
const warnings = []

function walk(dir, out = []) {
  let entries
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    if (name === 'node_modules' || name === '.next' || name === '.git') continue
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) walk(full, out)
    else if (/\.(tsx?|mjs)$/.test(name)) out.push(full)
  }
  return out
}

const FILES = walk(join(ROOT, 'app'))
  .concat(walk(join(ROOT, 'components')))
  .concat(walk(join(ROOT, 'lib')))
const read = f => readFileSync(f, 'utf8')
const rel = f => relative(ROOT, f)
const SOURCE = new Map(FILES.map(f => [f, read(f)]))

// ── 1. Dead internal links ───────────────────────────────────────────
//
// Caught /k/<token>/balance, which the five a day linked to for weeks while
// the route did not exist. A 404 on a link the product itself printed.
//
// Route groups (dashboard) do not appear in the URL, dynamic segments [token]
// match anything, and a ${...} in a template literal is treated as one
// wildcard segment so /k/${token}/balance is checked properly rather than
// skipped for being dynamic.

function appRoutes() {
  const routes = new Set()
  for (const f of walk(join(ROOT, 'app'))) {
    const name = f.split(sep).pop()
    if (name !== 'page.tsx' && name !== 'route.ts') continue
    const url = '/' + relative(join(ROOT, 'app'), f)
      .split(sep).slice(0, -1)
      .filter(seg => !(seg.startsWith('(') && seg.endsWith(')')))
      .join('/')
    routes.add(url === '/' ? '/' : url.replace(/\/$/, ''))
  }
  return [...routes]
}

// Redirects declared in next.config.ts are reachable URLs too: /schools is
// served by a redirect to the schools app (the holding pattern until the
// real domain attaches), not by a page file, and the nav links to it. A
// :param or :param* segment counts as one wildcard, same as [dynamic].
function redirectSources() {
  const out = []
  try {
    const src = readFileSync(join(ROOT, 'next.config.ts'), 'utf8')
    let m
    const re = /source:\s*['"`]([^'"`]+)['"`]/g
    while ((m = re.exec(src))) out.push(m[1].replace(/:[^/]+/g, '*').replace(/\/$/, ''))
  } catch { /* no config, nothing to add */ }
  return out
}

function routeMatches(href, routes) {
  const want = href.split('/').filter(Boolean)
  return routes.some(r => {
    const have = r.split('/').filter(Boolean)
    if (have.length !== want.length) return false
    return have.every((seg, i) =>
      (seg.startsWith('[') && seg.endsWith(']')) || seg === '*' || seg === want[i])
  })
}

function checkDeadLinks() {
  const routes = appRoutes().concat(redirectSources())
  const seen = new Set()
  for (const [f, src] of SOURCE) {
    if (rel(f).startsWith('app' + sep + 'ref-') || rel(f).includes(sep + 'dev' + sep)) continue
    // href="/x" and href={`/x/${y}/z`} and router.push('/x')
    const pats = [/href=["'](\/[^"'#?]*)/g, /href=\{`(\/[^`#?]*)/g, /(?:push|replace)\(["'`](\/[^"'`#?]*)/g]
    for (const re of pats) {
      let m
      while ((m = re.exec(src))) {
        let href = m[1].replace(/\$\{[^}]*\}/g, '*').replace(/\/$/, '')
        // Anything still carrying template syntax after that is a nested
        // interpolation we cannot resolve, so it is not asserted on. A check
        // that guesses is a check that cries wolf, and the first false alarm
        // ignored will be the real one.
        if (/[$`{}]/.test(href)) continue
        if (!href || href.startsWith('/api') || href.includes('.')) continue
        if (href === '') href = '/'
        const key = `${rel(f)} ${href}`
        if (seen.has(key)) continue
        seen.add(key)
        if (!routeMatches(href, routes)) {
          errors.push(`dead link  ${href}  (in ${rel(f)})`)
        }
      }
    }
  }
}

// ── 2. Components nobody imports ─────────────────────────────────────
//
// Caught WeeklyReviewCard, which was written to put the weekly round up on
// Home and was never imported by anything. It looked finished in the file and
// had never rendered for a single parent.
//
// Imported only by a ref-* fixture is a warning, not an error: that is a real
// state for something being built, but it means no parent can reach it.

function checkOrphanComponents() {
  const comps = walk(join(ROOT, 'components')).filter(f => f.endsWith('.tsx'))
  for (const f of comps) {
    const base = f.split(sep).pop().replace(/\.tsx$/, '')
    // components/x/index.tsx is imported as @/components/x, never as
    // @/components/x/index, so both spellings count.
    const importPath = relative(join(ROOT), f).replace(/\.tsx$/, '').replace(/\\/g, '/')
    const needles = ['@/' + importPath]
    if (base === 'index') needles.push('@/' + importPath.replace(/\/index$/, ''))
    let real = 0, fixtureOnly = 0
    for (const [g, src] of SOURCE) {
      if (g === f) continue
      const named = base === 'index' ? null : new RegExp(`from ['"][^'"]*/${base}['"]`)
      if (!needles.some(n => src.includes(n)) && !(named && named.test(src))) continue
      if (rel(g).startsWith('app' + sep + 'ref-') || rel(g).includes(sep + 'dev' + sep)) fixtureOnly++
      else real++
    }
    // A warning, not a failure. An unimported component does not break a
    // path a parent walks: it is either dead code or wiring somebody forgot,
    // and the check cannot tell which. WeeklyReviewCard was the second kind
    // and one line in a report read every run would have caught it. Errors
    // here are reserved for things that are broken FOR A PARENT, so that a
    // red build always means someone cannot do something.
    if (real === 0 && fixtureOnly === 0) warnings.push(`orphan        ${rel(f)}  imported nowhere, dead code or forgotten wiring`)
    else if (real === 0) warnings.push(`fixture only  ${rel(f)}  imported only by a ref-/dev page`)
  }
}

// ── 3. Steps that navigate away and are never ticked ─────────────────
//
// The worst bug of the day, and it turns out it was not alone.
//
// A step with an href renders as a plain <a> in KidFiveADay: it navigates and
// never calls mark(). So a step that sends the child somewhere can ONLY be
// completed if the page it lands on ticks it. A step with no href is a button
// that marks itself, which is why the offline ones are fine.
//
// ask was one of the two steps ALWAYS in the five, so no day could ever be
// finished, so no streak existed, so the celebration and the Planet Friends
// were unreachable. Nothing errored. It simply never happened, for months.
//
// This is the check that would have caught it on the day it shipped, and
// running it found three more of exactly the same shape.

function checkUnwritableSteps() {
  const defFile = join(ROOT, 'lib', 'kid', 'five-a-day.ts')
  let src
  try { src = read(defFile) } catch { return }
  const block = src.split('export const STEPS')[1] ?? ''
  // Each key, and whether it carries an href (so navigates) or not.
  const defs = [...block.matchAll(/^\s{2}(\w+):\s*\{([\s\S]*?)^\s{2}\}/gm)]
    .map(m => ({ key: m[1], navigates: /href:\s*t\s*=>/.test(m[2]) }))
  if (!defs.length) { warnings.push('five a day: could not read STEPS, check skipped'); return }
  for (const { key, navigates } of defs) {
    // A step that stays on the list is ticked by the list's own mark(step).
    if (!navigates) continue
    // Two shapes count as ticking it, and the second was learned the hard way.
    //
    // The first is the key named as a field or a prop: step: 'lesson', or
    // step="balance" on MarkStepOnArrival. That is how the client side ticks.
    //
    // The second is the key passed as an argument to the shared marker:
    // markStepQuietly(admin, userId, childId, 'lesson'). Server side ticks are
    // written that way, and this check ORIGINALLY MISSED THEM ENTIRELY. It went
    // on reporting all three as broken after they were fixed, which is the
    // failure mode that matters most here: a check nobody can turn green is one
    // that gets deleted, and it takes the true findings with it.
    const named = new RegExp(`step(?::\\s*|=)['"\`{]{1,2}${key}['"\`]`)
    const marked = new RegExp(`markStep(?:Quietly)?\\([^)]*['"\`]${key}['"\`]`)
    const writer = [...SOURCE].some(([g, s2]) => g !== defFile && (named.test(s2) || marked.test(s2)))
    if (!writer) {
      errors.push(`unticked step  "${key}"  sends the child away and nothing on the far side ticks it, so the day can never complete`)
    }
  }
}

// ── 4. More than one definition of the week ──────────────────────────
//
// Caught the 163 vs 116 stars. The star bank, the quest board and the rollover
// cron count a star week (Monday, London). The stats page and week-report
// rolled back seven days instead, so two screens quoted different totals for
// "this week" and neither was wrong on its own terms.
//
// starWeekStart() is the one definition. A hand rolled seven day window in
// anything that reports a week is how the seam gets back in.

function checkWeekWindows() {
  const ROLLING = /Date\.now\(\)\s*-\s*7\s*\*|7\s*\*\s*24\s*\*\s*60\s*\*\s*60\s*\*\s*1000|7\s*\*\s*86400000/
  for (const [f, src] of SOURCE) {
    if (rel(f).startsWith('scripts')) continue
    if (!ROLLING.test(src)) continue
    if (src.includes('starWeekStart')) continue
    warnings.push(`rolling week  ${rel(f)}  hand rolled 7 day window, starWeekStart() is the shared definition`)
  }
}


// ── 5. Two migrations wearing the same number ────────────────────────
//
// Documenting this rule has now failed three times in one week. Two 147s are
// on main (digi_outcomes and kid_homework_notes, 2 August, two sessions the
// same day), and a third was in flight on an open PR carrying a second 149.
//
// Nothing broke, because they happened to create different tables. That is
// luck, not design: two migrations with the same number have no defined order,
// so the next pair that touch the same object apply in whichever order the
// tooling happens to pick, and the answer is different on a fresh database
// than on this one.
//
// CLAUDE.md already says to claim the number in the draft PR at claim time.
// The rule is right and people are following the rest of that file, so the
// problem is not the wording. A rule that has been ignored three times needs a
// check, not a fourth restatement.

function checkMigrationNumbers() {
  const dir = join(ROOT, 'supabase', 'migrations')
  let files
  try { files = readdirSync(dir) } catch { return }

  const byNumber = new Map()
  for (const f of files) {
    const m = f.match(/^(\d+)_/)
    if (!m) continue
    const n = m[1]
    if (!byNumber.has(n)) byNumber.set(n, [])
    byNumber.get(n).push(f)
  }

  for (const [n, names] of [...byNumber].sort((a, b) => Number(a[0]) - Number(b[0]))) {
    if (names.length < 2) continue
    errors.push(`migration ${n}  ${names.join('  and  ')}  share a number, so their order is undefined. Renumber the newer one.`)
  }
}


// ── The baseline ─────────────────────────────────────────────────────
//
// Three real bugs were live the day this check was written, all the same
// shape as ask: a step that sends the child away where nothing on the far
// side ticks it. Fixing them is three product decisions (does a lesson count
// on arriving or on passing?) rather than a line of code, so they are
// recorded here instead of being quietly dropped.
//
// This exists so the check can be GREEN for new breakage while these are
// still open. A check that lands permanently red teaches everyone to ignore
// it within a week, and the first one ignored is the real one. That is the
// same failure as an alert that fires every morning, arrived at from the
// other direction.
//
// The rules for it: every entry is dated, printed loudly on every run, and
// counted in the exit summary. Nothing gets in here silently, and an entry
// that starts passing is itself reported so the list cannot rot.
// Empty, and it got here the right way round. The three that were recorded on
// 1 August (lesson, quiz, printable) were fixed the same day, the FIXED line
// said so on the next run, and they were removed rather than left to rot.
//
// Keep it empty if you can. A finding belongs here only when it is real, known,
// and blocked on a decision rather than on work.
// Every duplicate migration number already on main on 2 August 2026.
//
// The check was written expecting the two 147s from this week. It found
// NINETEEN, the oldest from migration 002. So this was never a new problem or
// a multi session problem: it has been happening for months, quietly, and
// nothing broke only because no colliding pair ever touched the same object.
// That is luck holding, not a design working.
//
// These are baselined rather than renumbered ON PURPOSE. They have already
// been applied to the live database. Renaming an applied migration does not
// reorder anything, it just makes the files disagree with the ledger, which
// trades a dormant problem for an active one.
//
// So the line is drawn here: everything below is history, printed loudly on
// every run, and any NEW collision fails the build. Number 20 cannot happen.
const BASELINE = [
  { match: 'migration 002', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 027', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 028', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 031', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 032', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 033', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 034', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 035', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 038', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 049', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 071', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 098', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 101', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 103', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 104', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 105', since: '2 Aug 2026, pre-existing' },
  { match: 'migration 106', since: '2 Aug 2026, pre-existing, three files' },
  { match: 'migration 109', since: '2 Aug 2026, pre-existing' },
  // The one that prompted the check. Two sessions, same day, 2 August.
  { match: 'migration 147', since: '2 Aug 2026, the collision that prompted this check' },
  // Two sessions both took 257 on 6 September, then both renumbered to 260 the same afternoon. Waiting on a decision about which moves again.
]

// ── 6. Small print ───────────────────────────────────────────────────
//
// The type scale carries a rule in globals.css: --text-xs is for mono
// eyebrows and labels only, never a sentence. The phase 2 readability audit
// (plans/type-readability-review-plan.md, 7 August 2026) found the rule had
// quietly failed ten times out of 943 uses: reading text in the body font at
// 12px, which is exactly the small print the reference apps refuse to ship.
// Ten is a good score, and the reason it stays good is this check rather
// than the comment, because the comment was already there when the ten
// happened.
//
// A body-font sentence at xs is an error. An xs with no family at all
// inherits the body font, so it gets a warning rather than a failure, since
// some of those are decorative glyphs; marking the element aria-hidden is
// the way to say "this is decoration" and be left alone.

function checkSmallPrint() {
  for (const [f, src] of SOURCE) {
    if (rel(f).startsWith('scripts')) continue
    let idx = 0
    const NEEDLE = "fontSize: 'var(--text-xs)'"
    while ((idx = src.indexOf(NEEDLE, idx)) !== -1) {
      // Walk back to the innermost object literal this size sits in, then
      // forward to its close, so the family check reads the same style
      // object and not a neighbour's.
      let depth = 0, start = idx
      while (start > 0) {
        const c = src[start]
        if (c === '}') depth++
        else if (c === '{') { if (depth === 0) break; depth-- }
        start--
      }
      let end = start; depth = 0
      while (end < src.length) {
        const c = src[end]
        if (c === '{') depth++
        else if (c === '}') { depth--; if (depth === 0) break }
        end++
      }
      const obj = src.slice(start, end + 1)
      const lineNo = src.slice(0, idx).split('\n').length
      const decorative = src.slice(Math.max(0, start - 250), start).includes('aria-hidden')
      if (obj.includes('var(--font-body)')) {
        errors.push(`small print   ${rel(f)}:${lineNo}  body font at 12px; reading text starts at --text-sm, eyebrows are --font-mono`)
      } else if (!obj.includes('var(--font-mono)') && !obj.includes('var(--font-display)') && !decorative) {
        warnings.push(`small print   ${rel(f)}:${lineNo}  12px with no family inherits the body font; add --font-mono if it is a label, aria-hidden if decoration`)
      }
      idx = end
    }
  }
}

// ── 7. The product boundary ──────────────────────────────────────────
//
// The split (plans/split-plan.md) rests on one promise: shared/ and the
// schools app can never read a session, take a payment or call a model.
// Promises kept by discipline decay; this one is a static fact about
// imports, so it lives here with the other static facts. The moment a
// file under shared/ or schools/ imports an auth capable Supabase
// client, Stripe, the Anthropic SDK, push or email, the build fails
// with the file named.

function checkProductBoundary() {
  const BANNED = [
    '@supabase/ssr',
    'lib/supabase/server',
    'lib/supabase/admin',
    'lib/supabase/client',
    '@anthropic-ai/sdk',
    'stripe',
    'web-push',
    'resend',
  ]
  const zones = [join(ROOT, 'shared'), join(ROOT, 'schools')]
  for (const zone of zones) {
    for (const f of walk(zone)) {
      // The schools app owns exactly one Supabase file, server-db.ts. It
      // may import @supabase/supabase-js (which carries no cookies and no
      // session) but nothing on the banned list. Section 8a keeps that one
      // file out of the browser.
      const src = read(f)
      for (const b of BANNED) {
        const needle = new RegExp(`from ['"][^'"]*${b.replace(/[/@]/g, m => '\\' + m)}['"]`)
        if (needle.test(src)) {
          errors.push(`${rel(f)} imports "${b}", which the product boundary forbids (plans/split-plan.md)`)
        }
      }
    }
  }
}

// ── 8. The schools app reads the schools schema ──────────────────────
//
// Migration 177 moved school_lessons out of public and into the schools
// schema, and the schools app's only Supabase client was not told. Every
// content page then queried a table that was not there any more, so the
// site launched on 14 August with an empty catalogue while the invoice
// form kept working, because pricing/actions.ts is the one caller that
// names .schema('schools') by hand. Nothing failed loudly: PostgREST
// answers a missing relation with an error the pages were discarding.
//
// Two static facts stop it happening again. The client must set the
// default schema, and no page may query a table without one of the two
// being true.

function checkSchoolsSchema() {
  const clientPath = join(ROOT, 'schools', 'lib', 'supabase', 'server-db.ts')
  const client = read(clientPath)
  const hasDefault = /db:\s*\{[^}]*schema:\s*['"]schools['"]/.test(client)
  if (!hasDefault) {
    errors.push(
      `schools/lib/supabase/server-db.ts does not set db.schema to "schools", so every ` +
      `unqualified .from() reads the public schema, where the lesson content no ` +
      `longer lives (migration 177)`,
    )
  }
  // Belt and braces: if the default ever comes off, name every page that
  // was relying on it rather than making someone grep for them.
  if (!hasDefault) {
    for (const f of walk(join(ROOT, 'schools'))) {
      const src = read(f)
      if (/\.from\(['"][a-z_]+['"]\)/.test(src) && !/\.schema\(['"]schools['"]\)/.test(src)) {
        errors.push(`${rel(f)} queries a table with no schema, and the client has no default`)
      }
    }
  }
}

// ── 8a. The schools app's one client never reaches a browser ─────────
//
// Until 8 September the schools app read its content with the public anon
// key, and the rule here was "no privileged Supabase client in schools/",
// enforced by section 7. The rule was right about the danger and wrong about
// the shape of it: the anon key kept the browser safe and left the DATABASE
// open, because schools.school_lessons granted SELECT to anon under a policy
// of USING (true). Anyone could skip the site entirely and read all 21
// modules, every exit quiz answer key and every DSL note straight from the
// API. Verified by running the query as the anon role on 8 September.
//
// The fix (migration 274) revokes that grant and moves the read behind this
// server, which authenticates with the service role key. So the old rule is
// re-pointed rather than dropped: the danger was never "a privileged key
// exists", it was "a privileged key reaches a browser". server-db.ts throws
// at import time if window is defined, and this is the static half of that
// pair, because a throw only fires on the code path that runs and this fires
// on the file that exists.
//
// Next would not inline SUPABASE_SERVICE_ROLE_KEY into a client bundle
// anyway (no NEXT_PUBLIC_ prefix), so a slip would break the page rather
// than leak the key. Breaking a page for every teacher is still a bad day,
// and naming the file at build time costs nothing.

function checkSchoolsServerOnly() {
  const NEEDLE = /from ['"][^'"]*lib\/supabase\/server-db['"]/
  for (const f of walk(join(ROOT, 'schools'))) {
    const src = read(f)
    if (!NEEDLE.test(src)) continue
    // 'use client' has to be the first statement in the file for Next to
    // honour it, so only the top of the file can carry it.
    const head = src.slice(0, 400)
    if (/^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*['"]use client['"]/.test(head)) {
      errors.push(
        `${rel(f)} is a client component and imports lib/supabase/server-db, which ` +
        `holds the service role key. Read the data in a server component and pass ` +
        `down only the fields this component needs.`,
      )
    }
  }
}

// ── 8b. The checker letterbox is a letterbox ──────────────────────────
//
// The free Requirement checker (migration 421, 1 December 2026) collects work
// emails and, with a ticked box, a wish to hear about rule changes. The
// schools app holds the service role key, so the database alone cannot stop
// a page reading the pile back. These two static facts do: the schools app
// may only INSERT into schools.checker_requests (the parent app's cron empties
// it), and may never name schools.rules_subscribers at all, because the list
// of who said yes belongs to the app that sends the email (spec section 4).

function checkCheckerLetterbox() {
  for (const f of walk(join(ROOT, 'schools'))) {
    const src = read(f)
    if (/rules_subscribers/.test(src)) {
      errors.push(`${rel(f)} names rules_subscribers. The schools app never reads or writes the subscriber list; the parent app owns it (migration 421).`)
    }
    for (const m of src.matchAll(/\.from\(['"]checker_requests['"]\)\s*\.(\w+)\(/g)) {
      if (m[1] !== 'insert') {
        errors.push(`${rel(f)} calls .${m[1]}() on checker_requests. The schools app may only insert into the letterbox; the parent app's cron reads it.`)
      }
    }
  }
}

// ── 9. Filters on columns the table does not have ────────────────────
//
// board-status.ts asked the children table for user_id. The column is called
// parent_id and always has been (migration 001). PostgREST answered every
// request with an unknown-column error, the fail-soft path read the error as
// an empty family, and the starsToSpend badge on the Quests board sat on 0
// for every family until a review happened to look. Nothing crashed, nothing
// logged, the wrong number just held still.
//
// Which columns a table has is a static fact about the migrations, and which
// columns a query filters on is a static fact about the code, so the two can
// be checked against each other without a database.
//
// Conservative on purpose. Only tables the migrations create in public are
// asserted on, only column names written as plain string literals, and only
// select lists with no embeds or renames. A table this check does not know,
// a dynamic column, a .schema() call, a storage bucket: all skipped without
// comment, because a guess that cries wolf gets the whole check ignored.

function stripSql(sql) {
  // Comments and string bodies out, in one pass, so prose that says "alter
  // table" and lesson copy with an apostrophe cannot confuse the parsing.
  let out = '', i = 0
  while (i < sql.length) {
    const c = sql[i]
    if (c === '-' && sql[i + 1] === '-') { while (i < sql.length && sql[i] !== '\n') i++; continue }
    if (c === '/' && sql[i + 1] === '*') { i += 2; while (i < sql.length && !(sql[i] === '*' && sql[i + 1] === '/')) i++; i += 2; continue }
    if (c === "'") {
      out += "''"; i++
      while (i < sql.length) {
        if (sql[i] === "'" && sql[i + 1] === "'") { i += 2; continue }
        if (sql[i] === "'") { i++; break }
        i++
      }
      continue
    }
    if (c === '$' && sql[i + 1] === '$') { const end = sql.indexOf('$$', i + 2); i = end === -1 ? sql.length : end + 2; continue }
    out += c; i++
  }
  return out
}

function migrationColumns() {
  const dir = join(ROOT, 'supabase', 'migrations')
  let files
  try { files = readdirSync(dir).filter(f => f.endsWith('.sql')).sort() } catch { return new Map() }

  const tables = new Map()
  const NOT_COLUMNS = new Set(['primary', 'foreign', 'unique', 'check', 'constraint', 'exclude', 'like'])

  for (const f of files) {
    const sql = stripSql(readFileSync(join(dir, f), 'utf8'))
    let m

    // create table [if not exists] [public.]name ( col type, ... )
    // A second create of the same name unions rather than replaces: if not
    // exists means only one of them ran, and this check cannot know which.
    const createRe = /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:(\w+)\.)?(\w+)\s*\(/gi
    while ((m = createRe.exec(sql))) {
      if ((m[1] ?? 'public') !== 'public') continue
      const open = createRe.lastIndex - 1
      let depth = 0, close = -1
      for (let i = open; i < sql.length; i++) {
        if (sql[i] === '(') depth++
        else if (sql[i] === ')') { depth--; if (depth === 0) { close = i; break } }
      }
      if (close === -1) continue
      const cols = tables.get(m[2]) ?? new Set()
      // Top level commas separate columns; commas inside check (...) do not.
      let d = 0, item = ''
      const items = []
      for (const ch of sql.slice(open + 1, close)) {
        if (ch === '(') d++
        else if (ch === ')') d--
        if (ch === ',' && d === 0) { items.push(item); item = '' } else item += ch
      }
      items.push(item)
      for (const it of items) {
        const word = it.trim().match(/^"?([a-zA-Z_]\w*)"?/)
        if (word && !NOT_COLUMNS.has(word[1].toLowerCase())) cols.add(word[1])
      }
      tables.set(m[2], cols)
    }

    // alter table: add column extends, rename column moves, drop column and
    // set schema remove. Migration 177 moved ten tables to the schools
    // schema, and a moved table must stop being asserted on entirely.
    const alterRe = /alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?(?:(\w+)\.)?(\w+)([^;]*)/gi
    while ((m = alterRe.exec(sql))) {
      if ((m[1] ?? 'public') !== 'public') continue
      const rest = m[3]
      if (/set\s+schema/i.test(rest)) { tables.delete(m[2]); continue }
      const cols = tables.get(m[2])
      if (!cols) continue
      let a
      const addRe = /add\s+column\s+(?:if\s+not\s+exists\s+)?"?([a-zA-Z_]\w*)"?/gi
      while ((a = addRe.exec(rest))) cols.add(a[1])
      const renameRe = /rename\s+column\s+"?(\w+)"?\s+to\s+"?(\w+)"?/gi
      while ((a = renameRe.exec(rest))) { cols.delete(a[1]); cols.add(a[2]) }
      const dropRe = /drop\s+column\s+(?:if\s+exists\s+)?"?(\w+)"?/gi
      while ((a = dropRe.exec(rest))) cols.delete(a[1])
    }

    const dropTableRe = /drop\s+table\s+(?:if\s+exists\s+)?(?:(\w+)\.)?(\w+)/gi
    while ((m = dropTableRe.exec(sql))) {
      if ((m[1] ?? 'public') === 'public') tables.delete(m[2])
    }
  }
  return tables
}

function checkColumnNames() {
  const tables = migrationColumns()
  if (!tables.size) { warnings.push('column check: no migrations readable, check skipped'); return }

  // The filters whose first argument names a column. insert/update/upsert
  // payloads name columns too, but as object keys built every way JavaScript
  // allows, and a check that guesses is a check that cries wolf.
  const FILTERS = new Set(['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'in', 'is', 'order'])
  const IDENT = /^[a-zA-Z_]\w*$/

  // Walks a chain: skips whitespace and comments, then finds the matching
  // close of the next .method( with quotes respected, so a ')' inside a
  // string argument does not end the call early.
  const skipWs = (src, i) => {
    while (i < src.length) {
      const c = src[i]
      if (c === ' ' || c === '\n' || c === '\t' || c === '\r') { i++; continue }
      if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue }
      if (c === '/' && src[i + 1] === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++; i += 2; continue }
      break
    }
    return i
  }
  const matchParen = (src, open) => {
    let depth = 0
    for (let i = open; i < src.length; i++) {
      const c = src[i]
      if (c === "'" || c === '"' || c === '`') {
        const q = c; i++
        while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; i++ }
        continue
      }
      if (c === '(') depth++
      else if (c === ')') { depth--; if (depth === 0) return i }
    }
    return -1
  }

  const seen = new Set()
  const flag = (f, src, at, table, col, via) => {
    const line = src.slice(0, at).split('\n').length
    const key = `${rel(f)}:${line} ${table}.${col}`
    if (seen.has(key)) return
    seen.add(key)
    errors.push(`phantom column  ${table}.${col}  ${via} in ${rel(f)}:${line}, no migration ever created it, so PostgREST errors and fail-soft reads it as empty`)
  }

  for (const [f, src] of SOURCE) {
    let m
    const fromRe = /\.from\(\s*['"]([a-z_][a-z0-9_]*)['"]\s*\)/g
    while ((m = fromRe.exec(src))) {
      const cols = tables.get(m[1])
      if (!cols) continue
      // A .schema() chain reads another schema and a .storage chain reads a
      // bucket; the public map answers for neither.
      const before = src.slice(Math.max(0, m.index - 60), m.index)
      if (/\.schema\s*\(/.test(before) || /\.storage\s*$/.test(before)) continue

      let i = fromRe.lastIndex
      while (true) {
        i = skipWs(src, i)
        const call = src.slice(i, i + 40).match(/^\.\s*(\w+)\s*\(/)
        if (!call) break
        const open = i + call[0].length - 1
        const close = matchParen(src, open)
        if (close === -1) break
        const inner = src.slice(open + 1, close)

        if (FILTERS.has(call[1])) {
          // Only a plain string literal counts; a variable column is skipped.
          const lit = inner.match(/^\s*['"]([^'"]+)['"]/)
          if (lit && IDENT.test(lit[1]) && !cols.has(lit[1])) {
            flag(f, src, open, m[1], lit[1], `.${call[1]}()`)
          }
        } else if (call[1] === 'select') {
          const lit = inner.match(/^\s*['"`]([^'"`]*)['"`]/)
          // Embeds, renames and interpolation all opt out: anything with a
          // '(' or ':' or '$' is more grammar than this check speaks.
          if (lit && !/[(:$]/.test(lit[1])) {
            for (const raw of lit[1].split(',')) {
              const col = raw.trim()
              if (col === '*' || !IDENT.test(col)) continue
              if (!cols.has(col)) flag(f, src, open, m[1], col, '.select()')
            }
          }
        }
        i = close + 1
      }
    }
  }
}

checkDeadLinks()
checkOrphanComponents()
checkUnwritableSteps()
checkWeekWindows()
checkMigrationNumbers()
checkSmallPrint()
checkProductBoundary()
checkSchoolsSchema()
checkSchoolsServerOnly()
checkCheckerLetterbox()
checkColumnNames()

const line = '─'.repeat(64)

// Split what is new from what was already known and written down.
const known = []
const fresh = []
for (const e of errors) {
  const hit = BASELINE.find(b => e.includes(b.match))
  ;(hit ? known : fresh).push(hit ? `${e}   [known since ${hit.since}]` : e)
}
// A baseline entry that no longer fires has been fixed, and saying so is how
// the list stays honest rather than accumulating dead entries forever.
const healed = BASELINE.filter(b => !errors.some(e => e.includes(b.match)))

console.log(line)
console.log('Wiring check: is every surface connected to the rest?')
console.log(line)
if (!fresh.length && !known.length && !warnings.length) console.log('Nothing unwired. All four checks clean.')
for (const w of warnings) console.log(`  warn    ${w}`)
for (const k of known) console.log(`  known   ${k}`)
for (const e of fresh) console.log(`  BROKEN  ${e}`)
for (const h of healed) console.log(`  FIXED   "${h.match}" no longer fires, remove it from BASELINE`)
console.log(line)
console.log(
  `${fresh.length} new, ${known.length} known and still open, ` +
  `${warnings.length} to look at, across ${SOURCE.size} files.`
)
if (known.length) console.log('Known entries are real bugs waiting on a decision, not noise. See BASELINE.')

// Only NEW breakage fails the build. The known three are already written
// down, in the PR, and printed above on every single run.
process.exit(fresh.length ? 1 : 0)
