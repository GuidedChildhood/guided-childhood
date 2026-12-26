#!/usr/bin/env node
// `npm run guards`: the quick job of .github/workflows/wiring.yml, run here.
//
// WHY THIS EXISTS (Justin, 26 December 2026). The repo goes private at ten
// paying customers, and a private repo pays for GitHub's minutes, so from
// that day the guards run once a night on main and no longer on a pull
// request. The check BEFORE a merge moves to wherever the change was made: a
// Claude session's container, or a laptop, where the minutes cost nothing.
// Until then CI runs them on every push as well, and this is the quick way to
// know before you push.
//
// It reads the workflow rather than keeping a second list, because two lists
// of 170 guards agree for about a week. Whatever the `quick` job runs, this
// runs, in the same order.
//
// Unlike CI it does not stop at the first failure. A session about to ask for
// a merge wants the whole list once, not one failure per attempt.
//
//   npm run guards                 every quick guard
//   npm run guards -- --only hex   only the steps whose command contains "hex"
//   npm run guards -- --list       print the steps and run nothing
//   npm run guards -- --slow       print how to run the two browser jobs
//
// Run `npm ci` first: a handful of the guards import the app's own packages.
import { readFileSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const WORKFLOW = '.github/workflows/wiring.yml'
const args = process.argv.slice(2)
const flag = name => args.includes(name)
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null

if (flag('--slow')) {
  console.log(`The two browser jobs (checkin-guard and wall-fit in ${WORKFLOW}) need the app running.
They take 15 to 20 minutes each. Run them when a change touches a lesson, the
lesson player, the design tokens, the check in card or a page under app/dev.

  npx playwright install chromium        (once)

  npm run dev &                          then, when it is up:
  npm run checkin-guard && npm run wall-contrast-guard \\
    && GC_WALL_QUERY='&teacher=1' npm run wall-contrast-guard && npm run larger-text-guard

  For the slides, stop that server and start it with the fixture path set,
  because the SERVER is the side that reads it:
  GC_DEV_SLIDES=/tmp/gc-dev-slides.json npm run dev &
  GC_DEV_SLIDES=/tmp/gc-dev-slides.json npm run helpline-guard
  GC_DEV_SLIDES=/tmp/gc-dev-slides.json npm run wall-fit-guard

Or press Run workflow on the Wiring workflow in the Actions tab and choose
checkin-guard or wall-fit, which runs it on GitHub against the branch you pick.
wall-fit runs nowhere else while no school is live, so a change to a lesson
or the player is not checked on the wall unless you do one or the other.`)
  process.exit(0)
}

// A small reader for the one shape this file uses, so the guard runner needs
// no packages of its own: the `quick:` job, and under it `- run: command` or
// `- run: |` followed by a deeper indented block. It refuses anything else
// rather than guessing, because a step silently skipped is a guard that
// stopped running.
const lines = readFileSync(WORKFLOW, 'utf8').split('\n')
const start = lines.findIndex(l => l === '  quick:')
if (start < 0) { console.error(`run-guards: no "quick" job in ${WORKFLOW}`); process.exit(2) }
let end = lines.findIndex((l, i) => i > start && /^ {2}[A-Za-z0-9_-]+:\s*$/.test(l))
if (end < 0) end = lines.length

const steps = []
for (let i = start + 1; i < end; i += 1) {
  const m = lines[i].match(/^ {6}- (\w+):\s?(.*)$/)
  if (!m) continue
  const [, key, rest] = m
  if (key === 'uses') continue                  // checkout and setup-node
  if (key !== 'run') {
    console.error(`run-guards: line ${i + 1} of ${WORKFLOW} is a "- ${key}:" step. Keep the quick`)
    console.error('  job to plain "- run:" steps, or teach this reader the new shape.')
    process.exit(2)
  }
  if (rest.trim() === '|') {
    const block = []
    while (i + 1 < end && (/^ {10}/.test(lines[i + 1]) || lines[i + 1].trim() === '')) block.push(lines[++i].slice(10))
    steps.push({ line: i + 1 - block.length, cmd: block.join('\n').trim() })
  } else {
    steps.push({ line: i + 1, cmd: rest.trim() })
  }
}
// The install is the caller's job here, and re-running it on every pass would
// throw away the point of a quick check.
const wanted = steps.filter(s => s.cmd !== 'npm ci').filter(s => !only || s.cmd.includes(only))
if (!wanted.length) { console.error('run-guards: no steps matched'); process.exit(2) }

if (flag('--list')) {
  for (const s of wanted) console.log(`${String(s.line).padStart(4)}  ${s.cmd.split('\n')[0]}`)
  console.log(`\n${wanted.length} step(s)`)
  process.exit(0)
}
if (!existsSync('node_modules')) {
  console.error('run-guards: no node_modules. Run `npm ci` first; some guards import the app\'s packages.')
  process.exit(2)
}

const failed = []
const began = Date.now()
for (const s of wanted) {
  const r = spawnSync('bash', ['-e', '-o', 'pipefail', '-c', s.cmd], { encoding: 'utf8', env: { ...process.env, CI: 'true' } })
  if (r.status === 0) { process.stdout.write('.'); continue }
  process.stdout.write('F')
  failed.push({ ...s, out: `${r.stdout ?? ''}${r.stderr ?? ''}`.trim() })
}
const secs = Math.round((Date.now() - began) / 1000)
console.log('')
for (const f of failed) {
  console.log(`\nFAIL  ${f.cmd.split('\n')[0]}   (${WORKFLOW} line ${f.line})`)
  console.log(f.out.split('\n').slice(-40).map(l => `  ${l}`).join('\n'))
}
console.log(`\nrun-guards: ${wanted.length - failed.length} of ${wanted.length} passed in ${secs}s.`
  + (failed.length ? ` ${failed.length} failed.` : ' The browser jobs are separate: npm run guards -- --slow'))
process.exit(failed.length ? 1 : 0)
