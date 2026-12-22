// Every stage check start, counted by source (migration 379), checked without
// a database.
//
// Review board, 13 October 2026: the target is 1,000 stage checks and nothing
// could say how many had begun, or which post sent them. The things that would
// make the Friday number lie again are pinned here:
//
//   a start with no film cookie going uncounted, which is where we started
//   a reload counted as a second start
//   ?src= on the printed Planet Post going unread again
//   the no link rows becoming a way in (/v/direct)
//   the counts reachable from a browser, which they never need to be
//
// Usage: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-stage-sources.mjs

import { readFileSync } from 'node:fs'
import { startCode, stepCount, CHANNELS, LINK_CHANNELS, CHANNEL_LABEL, SHARE_CODE, NO_LINK_CODES } from '../lib/video/link.ts'

let failures = 0
const check = (name, ok, detail = '') => {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
}
const read = p => readFileSync(p, 'utf8')

// ── WHICH CODE A START COUNTS AGAINST ──────────────────────────────────────
check('a followed link wins', startCode({ video: 'fb-1021-phone-policy', referral: 'SARAH47', school: 'st-marys' }) === 'fb-1021-phone-policy')
check('then a member’s referral link', startCode({ referral: 'SARAH47', school: 'st-marys' }) === 'referral')
check('then a school newsletter', startCode({ school: 'st-marys' }) === 'school')
check('and with no link at all the start is still counted', startCode({}) === 'direct')
check('a reload is not a second start', startCode({ video: 'digi-hero', started: 'digi-hero' }) === null
  && startCode({ started: 'direct' }) === null)
check('a new follow after a direct start is a new start', startCode({ video: 'digi-hero', started: 'direct' }) === 'digi-hero')
check('a cookie that could not be a code counts as no link', startCode({ video: '../x' }) === 'direct')

// The steps after the start (398): counted against the start's code, once each.
check('no start counted, no step counted', stepCount({}, 'pathway') === null && stepCount({ steps: 'r1-left-out:pathway' }, 'save') === null)
check('a step counts against the started code', stepCount({ started: 'r1-left-out' }, 'pathway')?.code === 'r1-left-out'
  && stepCount({ started: 'r1-left-out' }, 'pathway')?.cookie === 'r1-left-out:pathway')
check('a step already counted is not counted twice', stepCount({ started: 'r1-left-out', steps: 'r1-left-out:pathway' }, 'pathway') === null)
check('the next step adds to the list', stepCount({ started: 'r1-left-out', steps: 'r1-left-out:pathway' }, 'save')?.cookie === 'r1-left-out:pathway,save')
check('a start from a new link starts the list again', stepCount({ started: 'r1-mid-match', steps: 'r1-left-out:pathway,save' }, 'pathway')?.cookie === 'r1-mid-match:pathway')

check('every channel has a label', CHANNELS.every(c => typeof CHANNEL_LABEL[c] === 'string' && CHANNEL_LABEL[c].length > 1))
check('the no link rows are never offered as a link',
  Object.values(NO_LINK_CODES).every(c => !LINK_CHANNELS.includes(c)))

// ── THE TABLE ───────────────────────────────────────────────────────────────
const sql = read('supabase/migrations/379_stage_checks_by_source.sql').replace(/--[^\n]*/g, '')
// The channel list was last redrawn by 388 (tiktok and youtube), so that is
// the one the app must agree with.
const sql388 = read('supabase/migrations/388_utm_and_the_video_channels.sql').replace(/--[^\n]*/g, '')
const channelList = sql388.match(/check \(channel in \(([\s\S]*?)\)\)/)?.[1] ?? ''
check('the database allows exactly the channels the app knows',
  CHANNELS.every(c => channelList.includes(`'${c}'`)) && (channelList.match(/'/g) ?? []).length === CHANNELS.length * 2)
check('the no link rows are switched off, so /v/direct is not a way in',
  /\('direct',[^\n]*false\)/.test(sql) && /\('referral',[^\n]*false\)/.test(sql) && /\('school',[^\n]*false\)/.test(sql))
check('the printed and published ?src= codes are links from day one',
  ['planet-post-1', 'guided-planet-001', 'guided-planet-002'].every(c => sql.includes(`'${c}'`)))
check('the share action’s code is a link', sql.includes(`'${SHARE_CODE}'`))
check('tiktok and youtube are channels a founder can make a link for',
  ['tiktok', 'youtube'].every(c => LINK_CHANNELS.includes(c)))
check('the counts by post are service role only too',
  /revoke all on public\.video_link_utm_counts from anon, authenticated/.test(sql388)
  && !/grant[^;]*video_link_utm_counts[^;]*to[^;]*(anon|authenticated)/.test(sql388))
check('the counts are service role only',
  /revoke all on public\.video_link_counts from anon, authenticated/.test(sql)
  && !/grant[^;]*video_link_counts[^;]*to[^;]*(anon|authenticated)/.test(sql))

// ── THE WAYS IN ─────────────────────────────────────────────────────────────
const started = read('app/api/video-link/started/route.ts')
check('the start counter counts every visitor, not only film cookie holders',
  /startCode\(\{/.test(started) && /REF_COOKIE/.test(started) && /SCHOOL_LINK_COOKIE/.test(started))
const pack = read('app/(marketing)/starter-pack/page.tsx')
const stepRoute = read('app/api/video-link/step/route.ts')
check('the pathway and the save screen are counted, after a counted start (398)',
  /fetch\('\/api\/video-link\/step'/.test(pack) && /'pathway'/.test(pack) && /'save'/.test(pack)
  && /stepCount\(\{/.test(stepRoute) && /VIDEO_STARTED_COOKIE/.test(stepRoute)
  && /'opened', 'started', 'pathway', 'save'/.test(read('supabase/migrations/398_stage_check_steps.sql')))
check('the stage check reads ?src= and hands it to the server',
  /params\.get\('src'\)/.test(pack) && /fetch\('\/api\/video-link\/follow'/.test(pack))
check('and takes it out of the address bar, so a reload is not a second follow', /params\.delete\('src'\)/.test(pack))
const v = read('app/v/[code]/route.ts')
const follow = read('app/api/video-link/follow/route.ts')
check('/v/ keeps the UTMs on its redirect and tells the stage check it has counted the visit',
  /utmQuery\(utm\)/.test(read('app/v/[code]/route.ts')) && /VIA_PARAM/.test(read('app/v/[code]/route.ts')))
check('the stage check posts the UTMs, but not again after /v/',
  /JSON\.stringify\(\{ src, utm \}\)/.test(pack) && /params\.get\(VIA_PARAM\) === VIA_LINK/.test(pack))
check('the start counter and the trial grant read the UTM cookie',
  /UTM_COOKIE/.test(started) && /UTM_COOKIE/.test(read('app/api/trial/start/route.ts')))
check('/v/ and ?src= follow a link the same way', /followLink\(/.test(v) && /followLink\(/.test(follow)
  && /rememberLink\(/.test(v) && /rememberLink\(/.test(follow))
// PostHog's half of the same rule (21 December 2026): 135 of 140 question twos
// in two days were handed off visits nobody had tapped. Since 22 December a
// handed off worry can open on the question after it, so those are held too.
check('a handed off question two reaches PostHog on its first tap, not on load',
  /stepHeld\.current = startNeedsTap\.current && \(step === 'q2' \|\| step === 'q4' \|\| step === 'nights'\)/.test(pack)
  && /if \(stepHeld\.current\) \{\s+stepHeld\.current = false\s+track\('stage_check_step', \{ step: 'q2' \}\)/.test(pack)
  && /if \(!restored\) return\s+stepHeld/.test(pack))
check('a follow only counts a live link', /\.eq\('active', true\)/.test(read('lib/video/follow.ts')))

// ── THE FOUNDER PAGE AND THE SUNDAY BATCH ──────────────────────────────────
const page = read('app/(dashboard)/dashboard/admin/videos/page.tsx')
check('the founder page is founder only', /!== FOUNDER_EMAIL\) redirect\('\/dashboard'\)/.test(page))
check('and leads with the Friday number', /fridayNumber/.test(page) && /data-friday-number/.test(read('app/(dashboard)/dashboard/admin/videos/VideoLinks.tsx')))
const week = read('tools/social-cards/week.mjs')
check('the Sunday batch gives every Facebook post its own link', /postCode\('fb'/.test(week) && /guidedchildhood\.com\/v\/\$\{code\}/.test(week))

console.log(`\n${failures === 0 ? 'all passed' : failures + ' failed'}`)
process.exit(failures === 0 ? 0 : 1)
