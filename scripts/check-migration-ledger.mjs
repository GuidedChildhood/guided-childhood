// Do the migration files and the database's own ledger still agree?
//
// Justin, 1 December 2026: "reconcile the migrations properly."
//
// WHAT WENT WRONG, AND IT WAS NOT THE COLLISION. On 1 December two files both
// claimed 411 and the wiring check caught it, which is what it is for. The
// collision was the symptom. Underneath it, three things had quietly drifted:
//
//   - 409_school_pass.sql had been renumbered from 408 at some point, and the
//     ledger still said 408_school_pass. The file and the record disagreed, so
//     "is this applied?" had two answers depending on where you looked.
//   - Four migrations were applied to the live database from branches that had
//     not merged, so the ledger held names with no file behind them.
//   - 411_device_setup_walks was applied on the morning of 1 December, and was
//     then reported in good faith as not applied. Nobody could have known
//     without asking the database, because nothing in the repository says.
//
// The through line is that the ledger is the only honest record of what has
// run, and nothing was comparing it to the files. A number collision is easy
// to see in a directory listing. A file that says 409 against a record that
// says 408 is invisible until it costs somebody an afternoon.
//
// WHY THIS IS NOT A CI CHECK. CI has no database credentials and should not
// have any: the ledger lives in production. So this runs where credentials
// already exist, on demand, and passes quietly without them, the same way
// check-lesson-path and the other live checks do. It is a tool for the person
// applying a migration, not a gate on a pull request. The gate on a pull
// request is the duplicate number check in wiring-check.mjs, which stays.
//
// THE RULE IT ENFORCES, which is the whole fix: a migration is applied under
// the EXACT basename of its file. Not a shortened version, not a renamed one.
// If the file is 413_device_setup_walks.sql then the ledger says
// 413_device_setup_walks, and the two can always be diffed.
//
// Run: npm run migration-ledger

import { readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const DIR = join(ROOT, 'supabase', 'migrations')

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_KEY

const files = readdirSync(DIR)
  .filter(f => f.endsWith('.sql'))
  .map(f => f.replace(/\.sql$/, ''))
  .sort()

// Same numbers already baselined in wiring-check.mjs. They are history, long
// applied, and are reported here as context rather than counted as drift.
const HISTORIC_DUPLICATES = new Set([
  '002', '027', '028', '031', '032', '033', '034', '035', '038', '049',
  '071', '098', '101', '103', '104', '105', '106', '109', '147',
])

let bad = 0

// ── Duplicate numbers, files only. Works with no database. ────────────────
const byNumber = new Map()
for (const f of files) {
  const n = f.split('_')[0]
  if (!/^\d+[a-z]?$/.test(n)) continue
  // A LETTER SUFFIX IS NOT A COLLISION, and treating it as one was this
  // script's own first bug, caught within the hour by 412_ask_before_you_tap
  // sitting beside 412b_ask_before_tap_narrow_grants.
  //
  // 412b is a deliberate follow on: it narrows the grants on the tables 412
  // had just created, and it has to run after 412 and before 413. The suffix
  // is how that order is written down. Stripping it to compare numbers turned
  // an intentional pair into a reported fault, which is worse than not
  // checking, because a guard that cries wolf gets ignored and then misses a
  // real one. wiring-check.mjs already had this right; this did not.
  if (!byNumber.has(n)) byNumber.set(n, [])
  byNumber.get(n).push(f)
}
for (const [n, names] of [...byNumber].sort()) {
  if (names.length < 2) continue
  if (HISTORIC_DUPLICATES.has(n)) {
    console.log(`  known   ${n}  ${names.join('  and  ')}  [baselined, already applied]`)
  } else {
    console.error(`  BROKEN  ${n}  ${names.join('  and  ')}  share a number`)
    bad++
  }
}

if (!url || !key) {
  console.log('\nNo database credentials, so the ledger half is skipped.')
  console.log('Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to compare')
  console.log('the files against what has actually been applied.')
  process.exit(bad ? 1 : 0)
}

// ── The ledger half. ───────────────────────────────────────────────────────
const res = await fetch(`${url}/rest/v1/rpc/exec_sql`, {
  method: 'POST',
  headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ q: 'select name from supabase_migrations.schema_migrations' }),
}).catch(() => null)

if (!res || !res.ok) {
  // No RPC for raw SQL is the normal case: this project applies migrations
  // through the Supabase MCP rather than a helper function. Say what to do
  // rather than failing, because a missing convenience is not a broken repo.
  console.log('\nCould not read the ledger over REST.')
  console.log('Read it with the Supabase tooling instead (list_migrations, or')
  console.log('select name from supabase_migrations.schema_migrations) and compare')
  console.log('against the file list this printed.')
  process.exit(bad ? 1 : 0)
}

const applied = new Set((await res.json()).map(r => r.name))
const fileSet = new Set(files)

const missingFromLedger = files.filter(f => !applied.has(f))
const missingFromRepo = [...applied].filter(a => !fileSet.has(a)).sort()

if (missingFromLedger.length) {
  console.log('\nIn the repository, not in the ledger (unapplied, or renamed after applying):')
  for (const f of missingFromLedger) console.log(`  ${f}`)
}
if (missingFromRepo.length) {
  console.log('\nIn the ledger, not in the repository (applied from a branch that has not merged,')
  console.log('or applied under a name that no longer matches its file):')
  for (const a of missingFromRepo) console.log(`  ${a}`)
  bad++
}

if (!bad) console.log('\nThe files and the ledger agree.')
process.exit(bad ? 1 : 0)
