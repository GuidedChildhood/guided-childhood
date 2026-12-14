// End to end test of the Claude to ChatGPT pipeline, with every failure the
// repair brief named simulated and required to end in a HOLD.
//
// It runs against a throwaway register, seeded with a COPY of the one real
// reviewed record, GDC-RR-0754a1641c. That is the "safe existing research
// record" the brief asks for: real review, real cleared figures, real post
// number. The live register, the live post register and Drive are never
// written, and the last three checks prove it by comparing digests of the
// live files from before and after.
//
// What this test does NOT cover, said plainly so a green run is not read as
// more than it is: the transport to Drive. A Node process cannot reach the
// Drive connector, so the Drive steps here use the same verification code on
// bytes held in memory. The real write and readback against Drive was run by
// hand on 10 November and is recorded in content/research-register/
// sync-state.json; this file proves the gates around it.

import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'

const LIVE_DIR = join(process.cwd(), 'content/research-register')
const LIVE_INDEX = join(LIVE_DIR, 'index.json')
const LIVE_JSONL = join(LIVE_DIR, 'studies.jsonl')
const LIVE_POSTS = join(process.cwd(), 'content/gdc-post-register.md')
const digest = (p) => createHash('sha256').update(readFileSync(p)).digest('hex')
const before = { index: digest(LIVE_INDEX), jsonl: digest(LIVE_JSONL), posts: digest(LIVE_POSTS) }

const TMP = mkdtempSync(join(tmpdir(), 'radar-pipeline-test-'))
process.env.RADAR_REGISTER = TMP

// The fixture record carries GDC 054, which Justin has since posted (18 Nov).
// The test reads a copy of the post register in which that one row is put
// back to its claimed, unposted state, so the handoff gates can still be
// exercised end to end. Every other row, posted ones included, is unchanged.
const TEST_POSTS = join(TMP, 'gdc-post-register.md')
writeFileSync(TEST_POSTS, readFileSync(LIVE_POSTS, 'utf8').split('\n').map((l) =>
  /^\| 054 \|/.test(l) ? '| 054 | test fixture row | **CLAIMED** for the Research Radar handoff GDC-RR-0754a1641c. Claude reviewed, verdict EDIT | research-register/handoffs/handoff-GDC-RR-0754a1641c.json |' : l).join('\n'))
process.env.RADAR_POST_REGISTER = TEST_POSTS

const reg = await import('./register.mjs')
const P = await import('./pipeline.mjs')
const S = await import('./sync.mjs')
const C = await import('./contract.mjs')
const Q = await import('./qa.mjs')

let failed = 0
let count = 0
const check = (name, ok, detail = '') => {
  count += 1
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${detail ? `  [${String(detail).slice(0, 110)}]` : ''}`)
  if (!ok) failed += 1
}
const section = (t) => console.log(`\n${t}`)
const isHold = (r) => r?.verdict === 'HOLD' && r.reasons?.length > 0

// --- seed: a copy of the one real reviewed record, nothing else ------------
const ID = 'GDC-RR-0754a1641c'
const live = JSON.parse(readFileSync(LIVE_INDEX, 'utf8')).heads[ID]
if (!live) { console.error(`the live register has no ${ID}, so there is no safe record to test with`); process.exit(1) }
// Pipeline state is stripped so the copy starts clean: the live record already
// carries a built handoff, and inheriting its version made two checks here fail
// the first time the live handoff was rebuilt.
const { version: _v, gate: _g, pack: _p, packQa: _q, packReview: _r, packDrive: _d, handoff: _h, approval: _a, ...seed } = live
reg.upsert({ ...seed, status: 'EDITORIAL READY' }, { reason: 'test seed, copied from the live register', actor: 'test' })

// A second, unreviewed record, for the missing review simulation.
reg.upsert({ title: 'An unreviewed study about children and smartphone use at school', doi: '10.9999/test.unreviewed',
  url: 'https://example.org/unreviewed', status: 'VERIFIED', dossier: { checkedAt: new Date().toISOString() } },
  { reason: 'test seed', actor: 'test' })
const UNREVIEWED = reg.all().find((r) => r.doi === '10.9999/test.unreviewed').studyId

// --- the pack a correct Stage 2 would hand back, from fixtures.mjs -----------
const { FIXTURE_BODY: GOOD_BODY, fixturePack, fixturePackText } = await import('./fixtures.mjs')
const goodPack = () => fixturePack(C.repoState().commit, reg.get(ID)?.handoff?.version ?? 1)

// ===========================================================================
section('PREFLIGHT')
// ===========================================================================
const pre0 = P.preflight()
check('preflight HOLDS before anything has been synced to Drive', isHold(pre0), pre0.reasons[0])
check('preflight passes on the repo side alone', P.preflight({ requireDrive: false }).verdict === 'PASS')

// ===========================================================================
section('SIMULATION 1, missing repository access')
// ===========================================================================
const noReg = P.preflight({ postRegisterPath: join(TMP, 'does-not-exist.md'), requireDrive: false })
check('a post register that cannot be read is a HOLD', isHold(noReg), noReg.reasons[0])
const empty = mkdtempSync(join(tmpdir(), 'radar-norepo-'))
let childOut = ''
try {
  childOut = execFileSync('node', ['-e', `import('${join(process.cwd(), 'scripts/radar/pipeline.mjs')}').then(p=>console.log(JSON.stringify(p.preflight({requireDrive:false}))))`],
    { env: { ...process.env, RADAR_POST_REGISTER: '', RADAR_REPO: empty, RADAR_REGISTER: mkdtempSync(join(tmpdir(), 'radar-norepo-reg-')) }, cwd: empty, encoding: 'utf8' })
} catch (e) { childOut = String(e.stdout || e.message) }
let noRepo = null
try { noRepo = JSON.parse(childOut.trim().split('\n').pop()) } catch { /* reported below */ }
check('with no repository at all, preflight is a HOLD and says why', isHold(noRepo) && noRepo.reasons.some((x) => /repository cannot be read/.test(x)) && noRepo.reasons.some((x) => /post register/.test(x)),
  noRepo ? noRepo.reasons.join(' | ') : childOut)
const noRepoHandoff = P.handoff(ID, { postRegisterPath: join(TMP, 'does-not-exist.md') })
check('a handoff cannot be built when the post number cannot be checked', isHold(noRepoHandoff), noRepoHandoff.reasons[0])

// ===========================================================================
section('STAGE 1 TO 2, the handoff')
// ===========================================================================
const h1 = P.handoff(ID)
check('the reviewed record produces a handoff', h1.verdict === 'PASS', JSON.stringify(h1.reasons))
const hJson = JSON.parse(readFileSync(join(TMP, 'handoffs', `handoff-${ID}.json`), 'utf8'))
check('the handoff carries the research ID and the existing GDC number', hJson.researchId === ID && hJson.gdcPostNumber === '054')
check('the handoff carries its version and the source commit', hJson.handoffVersion === 1 && /^[0-9a-f]{40}$/.test(hJson.sourceCommit || ''), hJson.sourceCommit)
check('the handoff carries source URLs with verification dates', hJson.sourceUrls?.length > 0 && !!hJson.sourceUrls[0].verifiedAt, JSON.stringify(hJson.sourceUrls?.[0]))
check('the handoff carries cleared figures and prohibited claims', hJson.clearedFigures?.length === 5 && hJson.prohibitedClaims?.length > 0)
check('the handoff carries contradictory evidence and limitations', hJson.contradictoryEvidence?.length > 0 && hJson.limitations?.length > 0)
check('the handoff carries angle, priority, verdict and formats', !!hJson.editorialAngle && !!hJson.editorialPriority && !!hJson.claudeReview?.verdict && hJson.recommendedFormats?.length > 0)
check('paths on the record are repo relative, never absolute', !String(reg.get(ID).handoff.json).startsWith('/'), reg.get(ID).handoff.json)
check('a rebuilt handoff gets the next version, not the same one', P.handoff(ID).handoffVersion === 2)

// ===========================================================================
section('SIMULATION 6, missing Claude review')
// ===========================================================================
const el = Q.eligibility(UNREVIEWED)
check('an unreviewed record is not eligible for Stage 2', isHold(el), el.reasons[0])
const h2 = P.handoff(UNREVIEWED)
check('no handoff is built for an unreviewed record', isHold(h2), h2.reasons[0])
check('the HOLD is written onto the record with its reason', reg.get(UNREVIEWED).gate?.verdict === 'HOLD' && reg.get(UNREVIEWED).gate.reasons.length > 0)
// Each reason isolated. A mutation run on 10 November removed the claudeStatus
// check and nothing fired, because an unreviewed record fails for three other
// reasons as well. Overlap is fine in the gate and useless in the test, so
// these take the real reviewed record and break exactly one thing at a time.
const reviewed = reg.get(ID)
const onlyStatus = Q.eligibility({ ...reviewed, claudeStatus: 'PENDING' })
check('a stored review marked PENDING is not eligible, for that reason alone',
  isHold(onlyStatus) && onlyStatus.reasons.length === 1 && /claudeStatus is PENDING/.test(onlyStatus.reasons[0]), onlyStatus.reasons.join(' | '))
const onlyReview = Q.eligibility({ ...reviewed, claudeReview: null })
check('a record that claims a review but stores none is not eligible',
  isHold(onlyReview) && onlyReview.reasons.length === 1 && /no stored Claude review/.test(onlyReview.reasons[0]), onlyReview.reasons.join(' | '))
const onlyClaims = Q.eligibility({ ...reviewed, claudeReview: { ...reviewed.claudeReview, claims: [] } })
check('a review with no claim by claim verdicts is not eligible',
  isHold(onlyClaims) && onlyClaims.reasons.length === 1 && /claim by claim/.test(onlyClaims.reasons[0]))
const onlyDossier = Q.eligibility({ ...reviewed, dossier: null })
check('a record with no dossier is not eligible', isHold(onlyDossier) && onlyDossier.reasons.length === 1 && /no dossier/.test(onlyDossier.reasons[0]))
const onlyStage = Q.eligibility({ ...reviewed, status: 'VERIFIED' })
check('a reviewed record still before EDITORIAL READY is not eligible', isHold(onlyStage) && onlyStage.reasons.length === 1 && /before EDITORIAL READY/.test(onlyStage.reasons[0]))

const unrevPack = P.submitPack({ ...goodPack(), researchId: UNREVIEWED, gdcPostNumber: '054' })
check('a pack written against an unreviewed record is a HOLD', isHold(unrevPack) && unrevPack.reasons.some((x) => /eligible/.test(x)))
check('the manifest queue does not contain the unreviewed record', !S.currentPayload('manifest').queue.some((q) => q.researchId === UNREVIEWED))

// ===========================================================================
section('SIMULATION 2, stale manifest')
// ===========================================================================
const snap = S.prepareSnapshot('manifest')
const okSync = S.acceptSnapshot({ role: 'manifest', fileId: 'test-file', title: snap.title, sentText: snap.text,
  download: { base64: Buffer.from(snap.text).toString('base64') } })
check('a manifest whose bytes come back identical is accepted', okSync.ok && okSync.verification.level === 'BYTE IDENTICAL')
check('Stage 2 may read a verified, current manifest', S.driveReadable('manifest').verdict === 'PASS')
const reSnap = S.prepareSnapshot('manifest')
check('a commit that changes no fact does not make the manifest stale', snap.payload._contract.factsSha256 === reSnap.payload._contract.factsSha256)
// New unchecked research arriving must NOT hold Stage 2: the queue is the same.
reg.upsert({ title: 'A newly discovered study on children and video game spending', doi: '10.9999/test.new', status: 'DISCOVERED' }, { reason: 'test, a discovery run', actor: 'test' })
check('a discovery run that adds unchecked research does not make the queue stale', S.driveReadable('manifest').verdict === 'PASS')
// Now the facts move: a second story becomes ready after the snapshot.
reg.upsert({ ...reg.get(UNREVIEWED), status: 'EDITORIAL READY' }, { reason: 'test, the queue changes after the snapshot', actor: 'test' })
const staleGate = S.driveReadable('manifest')
check('once the queue changes, the Drive manifest is a HOLD', isHold(staleGate), staleGate.reasons[0])
check('the sync state says STALE, not CURRENT', S.syncState().verdict === 'STALE')
const parsedOld = JSON.parse(snap.text)
check('validateSnapshot calls the old copy STALE against fresh facts',
  C.validateSnapshot(parsedOld, { expectRole: 'manifest', freshPayload: S.currentPayload('manifest'), volatile: S.ROLES.manifest.volatile }).verdict === 'STALE')
check('an unstamped file is never treated as current', C.validateSnapshot({ queue: [] }).verdict === 'UNSTAMPED')
const tampered = JSON.parse(snap.text); tampered.queue[0].gdcPostNumber = '055'
check('a snapshot edited after it was generated is CORRUPT', C.validateSnapshot(tampered).verdict === 'CORRUPT')
reg.upsert({ ...reg.get(UNREVIEWED), status: 'HOLD' }, { reason: 'test, put it back out of the queue', actor: 'test' })

// ===========================================================================
section('SIMULATION 4, failed Drive save')
// ===========================================================================
const mangled = Buffer.from(snap.text.replace('"queue"', '"queu"')).toString('base64')
const badSync = S.acceptSnapshot({ role: 'postRegister', fileId: 'test-file-2', title: 't', sentText: snap.text, download: { base64: mangled } })
check('a Drive copy that differs from what was sent is refused', !badSync.ok && badSync.verdict === 'HOLD', badSync.message)
check('a refused sync is not recorded as a success', !S.syncState().roles.postRegister)
check('the failure is kept where the dashboard can show it', S.syncState().recentFailures.length > 0)
check('a truncated save is caught by size alone', !C.verifyDownload(snap.text, { storedSize: snap.text.length - 40, headB64: 'e', tailB64: '=' }).ok)
check('an unreadable markdown readback fails the write', !C.verifyReadback(snap.text, '{ this is not json').ok)
check('the markdown escaping Drive adds on read is undone and verified',
  C.verifyReadback(snap.text, snap.text.replace(/\[/g, '\\[').replace(/\]/g, '\\]').replace(/_/g, '\\_')).level === 'SEMANTICALLY EQUAL')

// ===========================================================================
section('SIMULATION 7, failed editorial QA')
// ===========================================================================
const bad = P.submitPack({ researchId: ID, gdcPostNumber: '054', sourceCommit: 'abc', status: 'APPROVED',
  linkedin: { body: 'A study found that 73 percent of children are addicted. Read more at https://example.com/x \u2014 act now. Do you agree? We must all take this seriously.' } })
check('a pack that breaks the house rules is a HOLD', isHold(bad), `${bad.failedCount} of ${bad.checked} failed`)
const why = bad.reasons.join(' || ')
check('it names the uncleared figure', /73 percent/.test(why))
check('it names the dash', /dash/.test(why))
check('it names the link in the body', /URL is in the body/.test(why))
check('it names the sentence after the closing question', /after the closing question/.test(why))
check('it names the false approval claim', /APPROVED with no approval record/.test(why))
check('a pack on HOLD cannot be given a Claude review', isHold(P.reviewPack(ID, { verdict: 'PASS', notes: 'looks fine' })))
check('a pack on HOLD does not reach ASSETS READY', isHold(P.readyForApproval(ID)) && reg.get(ID).status === 'EDITORIAL READY')
check('a pack on HOLD cannot be approved, even by Justin', isHold(P.approve(ID, { approvedBy: 'Justin', instruction: 'approve it' })))
check('the story stays in the queue so Stage 2 can fix it', reg.get(ID).status === 'EDITORIAL READY')

// ===========================================================================
section('SIMULATION 5, conflicting post number')
// ===========================================================================
const invented = P.submitPack({ ...goodPack(), gdcPostNumber: '999' })
check('a number GitHub has never heard of is a HOLD', isHold(invented) && invented.reasons.some((x) => /NOT in content\/gdc-post-register/.test(x)))
const spent = P.submitPack({ ...goodPack(), gdcPostNumber: '051' })
check('a number that is already POSTED is a HOLD', isHold(spent) && spent.reasons.some((x) => /already POSTED/.test(x)))
const wrong = P.submitPack({ ...goodPack(), gdcPostNumber: '053' })
check('a number that belongs to a different story is a HOLD', isHold(wrong) && wrong.reasons.some((x) => /matches this research/.test(x)))
const none = P.submitPack({ ...goodPack(), gdcPostNumber: null })
check('a pack with no number at all is a HOLD', isHold(none))
reg.upsert({ ...reg.get(UNREVIEWED), gdcPostNumber: '054' }, { reason: 'test, a second story claims the same number', actor: 'test' })
const collide = P.handoff(ID)
check('two research records carrying one number stops the handoff', isHold(collide) && collide.reasons.some((x) => /Two stories cannot hold one number/.test(x)), collide.reasons[0])
reg.upsert({ ...reg.get(UNREVIEWED), gdcPostNumber: null }, { reason: 'test, undo', actor: 'test' })
// The Drive only number is picked above the highest one the register holds,
// so a real claim can never collide with the fixture (077 was hard coded until
// GDC 077 was claimed on 30 November 2026 and this check failed on main).
const driveOnly = String(Number(C.nextFreeNumber()) + 50).padStart(3, '0')
const rec = C.reconcileNumbers(`Today ChatGPT drafted GDC-054 and also claimed GDC-${driveOnly} for a new idea.`)
check('a number claimed only in a Drive document is reported as a conflict', rec.conflicts.length === 1 && rec.conflicts[0].number === driveOnly)
check('reconciliation confirms the number GitHub does hold', rec.confirmed.some((x) => x.number === '054'))
check('the next free number is one above the highest, never a gap', rec.nextFree === C.nextFreeNumber() && Number(rec.nextFree) === Math.max(...C.parsePostRegister().map((r) => r.n)) + 1, rec.nextFree)

// ===========================================================================
section('SIMULATION 3, duplicate story')
// ===========================================================================
const totalBefore = reg.all().length
const again = reg.upsert({ title: 'A retitled copy of the same paper', doi: seed.doi }, { reason: 'test, the same study found again', actor: 'test' })
check('the same study found again is the same record, not a new one', again.id === ID && reg.all().length === totalBefore)
const corpus = Q.existingCorpus().filter((c) => c.body)
const old = corpus[0]
const dupe = P.submitPack({ ...goodPack(), linkedin: { ...goodPack().linkedin, body: old.body } })
check('a pack that repeats an existing post is a HOLD', isHold(dupe) && dupe.reasons.some((x) => /near duplicate/.test(x)), `repeats ${old.id}`)
check('it is caught at the opening too', dupe.reasons.some((x) => /opening is not a repeat/.test(x)))
check('the duplication corpus is the real archive, not a stub', corpus.length >= 20, `${corpus.length} posts with bodies`)

// ===========================================================================
section('THE PACK FORMAT, the way a pack comes back from Stage 2')
// ===========================================================================
const F = await import('./packformat.mjs')
const gp = goodPack()
const packDoc = fixturePackText(gp.sourceCommit, { handoffVersion: gp.handoffVersion })
const parsed = F.parsePackText(packDoc)
check('a pack document parses into its research ID, number, version and commit',
  parsed.researchId === ID && parsed.gdcPostNumber === '054' && parsed.handoffVersion === gp.handoffVersion && parsed.sourceCommit === gp.sourceCommit)
check('the post body survives the trip word for word', parsed.linkedin?.body === gp.linkedin.body)
check('template guidance left in brackets is not read as copy', !/120 to 220 words/.test(parsed.linkedin?.body || ''))
check('an empty section is absent rather than an empty string', parsed.newsletter === undefined)
check('the parsed pack passes the same QA as the object did', Q.checkPack(parsed).verdict === 'PASS', Q.checkPack(parsed).failures.map((f) => f.check).join(' | '))
// The same document as Drive hands it back: bold labels, escaped punctuation.
const asDrive = packDoc.replace(/^(RESEARCH ID|GDC POST NUMBER|HANDOFF VERSION|SOURCE COMMIT|STATUS):/gm, '**$1:**')
  .replace(/^=== (.+) ===$/gm, '## \\=== $1 \\===').replace(/_/g, '\\_').replace(/\./g, '\\.')
const parsedDrive = F.parsePackText(asDrive)
check('the same pack read back through Drive, with its markdown, parses the same',
  parsedDrive.researchId === ID && parsedDrive.gdcPostNumber === '054' && parsedDrive.linkedin?.body === gp.linkedin.body && parsedDrive.visual?.assetsUsed?.length === 1,
  JSON.stringify({ id: parsedDrive.researchId, n: parsedDrive.gdcPostNumber, body: (parsedDrive.linkedin?.body || '').length }))
// What Drive REALLY hands back, recorded from a live test on 10 November: a
// labelled test pack was written to Drive as a Google Doc, read back, parsed
// and checked, then removed. Every section label came back with its first
// equals sign escaped, and every line break came back doubled with a padded
// blank line between paragraphs. This reproduces that shape exactly.
const asRealDrive = packDoc.split('\n').map((l) => (l === '' ? '  ' : l.replace(/^===/, '\\==='))).join('\n\n')
const parsedReal = F.parsePackText(asRealDrive)
check('a pack in the exact shape the live Drive test returned parses to the same words',
  parsedReal.researchId === ID && parsedReal.gdcPostNumber === '054' && parsedReal.linkedin?.body.split(/\s+/).join(' ') === gp.linkedin.body.split(/\s+/).join(' '))
check('paragraphs come back one blank line apart, never two', !/\n{3,}/.test(parsedReal.linkedin.body) && parsedReal.linkedin.body === gp.linkedin.body)
check('and passes QA', Q.checkPack(parsedReal).verdict === 'PASS', Q.checkPack(parsedReal).failures.map((f) => f.check).join(' | '))
// THE FIRST REAL PACK. ChatGPT wrote GDC-054 on 10 November and this file is
// exactly what Drive returned. It is kept because it broke the QA gate in two
// opposite directions on first contact, which no fixture I wrote had done.
const realText = readFileSync(join(process.cwd(), 'scripts/radar/fixtures/pack-054-v1-as-drive-returned.txt'), 'utf8')
const real = F.parsePackText(realText)
check('the first real pack parses: identity, number, version and commit', real.researchId === ID && real.gdcPostNumber === '054' && real.handoffVersion === 2 && /^[0-9a-f]{40}$/.test(real.sourceCommit || ''))
check('its three declined sections are recorded as declined, not read as captions',
  !real.instagram && !real.facebook && !real.newsletter && ['INSTAGRAM CAPTION', 'FACEBOOK CAPTION', 'NEWSLETTER'].every((k) => /^NOT (RECOMMENDED|WARRANTED)/.test(real.declined?.[k] || '')))
check('"ASSETS USED: NONE" is no assets, not one asset', Array.isArray(real.visual?.assetsUsed) && real.visual.assetsUsed.length === 0 && /^NONE/.test(real.declined?.['ASSETS USED'] || ''))
check('the real pack comes back with one blank line between paragraphs', !/\n{3,}/.test(real.linkedin.body) && real.linkedin.body.split('\n\n').length === 17)
const realQa = Q.checkPack(real)
const realCheck = (re) => realQa.checks.find((c) => re.test(c.name))
check('a brief that says "use no invented screenshot" is not failed for the word invented', realCheck(/invented screen or person/).pass === true)
check('a pack that says plainly it has no card passes the asset check as text only', realCheck(/names its approved assets/).pass === true && /text only/.test(realCheck(/names its approved assets/).detail))
check('a brief that DOES describe an invented screen still fails',
  Q.checkPack({ ...gp, visual: { brief: 'A mock up of a screen showing the app with a regenerated character.', assetsUsed: ['x'] } }).failures.some((f) => /invented screen or person/.test(f.check)))
check('an Instagram version declined with a real reason passes (where appropriate)',
  !Q.checkPack({ ...gp, instagram: undefined, declined: { 'INSTAGRAM CAPTION': 'NOT RECOMMENDED. A policy consultation with no image or single finding a parent would stop for.' } }).failures.some((f) => /Instagram and Facebook versions/.test(f.check)))
check('a bare NOT RECOMMENDED with no reason is still held',
  Q.checkPack({ ...gp, instagram: undefined, declined: { 'INSTAGRAM CAPTION': 'NOT RECOMMENDED' } }).failures.some((f) => /Instagram and Facebook versions/.test(f.check)))
{
  const S = await import('./settings.mjs')
  // The live switch was turned on by Justin on 14 December 2026, so the rule is tested on copies of the settings rather than on whatever the file says today.
  const withE = (v) => ({ ...S.SETTINGS, pause: { all: false, scheduling: false }, permissions: { ...S.SETTINGS.permissions, E_automatic_publishing: v } })
  check('automatic publishing is off unless the settings say exactly "on"', S.autoPublishAllowed(withE('off')) === false && S.autoPublishAllowed(withE('yes')) === false && S.autoPublishAllowed(withE('on')) === true)
  check('the pause switch stops scheduling', S.schedulingAllowed() === true && S.schedulingAllowed({ ...S.SETTINGS, pause: { all: false, scheduling: true } }) === false)
  check('the QA limits are the settings file values', Q.LIMITS.linkedinWordsMin === S.SETTINGS.linkedin.words.min && Q.LIMITS.linkedinCharsHard === S.SETTINGS.linkedin.characters.hard)
}
check('a pack with no Instagram or Facebook version is held (core formats, 24 November)',
  Q.checkPack({ ...gp, instagram: undefined, facebook: undefined }).failures.some((f) => /Instagram and Facebook versions/.test(f.check)))
check('a visual brief with no MOTION line is held, and the reason names it',
  Q.checkPack({ ...gp, visual: { ...gp.visual, brief: gp.visual.brief.replace(/MOTION:.*$/, '') } }).failures.some((f) => /each platform and the motion/.test(f.check) && /MOTION/.test(f.why)))
{
  const { writeFileSync, mkdtempSync } = await import('node:fs')
  const { join } = await import('node:path')
  const { tmpdir } = await import('node:os')
  const cq = join(mkdtempSync(join(tmpdir(), 'cq-')), 'q.json')
  writeFileSync(cq, JSON.stringify({ items: [{ gdc: '060', state: 'APPROVED' }, { gdc: '065', state: 'RESERVE' }, { gdc: '070', state: 'COMPLETED' }, { gdc: '071', state: 'HOLD' }, { gdc: '072', state: 'POSTED' }] }))
  const got = F.completionQueue(cq).map((i) => i.gdc).join(',')
  check('the completion list keeps approved and reserve items and drops completed, held and posted ones', got === '060,065', got)
}
check('a visual with no assets and no statement that there are none still fails',
  Q.checkPack({ ...gp, visual: { brief: 'A card.', assetsUsed: [] } }).failures.some((f) => /names its approved assets/.test(f.check)))
check('the real pack passes the no pointer to the comments check', realCheck(/does not point at the comments/).pass === true)
check('a post that points at the comments is held', Q.checkPack({ ...gp, linkedin: { ...gp.linkedin, body: (gp.linkedin?.body || '') + '\n\nThe paper is in the comments.' } }).failures.some((f) => /point at the comments/.test(f.check)))
check('the real pack passes the repo ai-tells guard', realCheck(/ai-tells guard/).pass === true, realCheck(/ai-tells guard/).detail)
check('copy with a dash or a stock phrase fails the ai-tells guard, by name',
  (() => { const r = Q.aiTells('It is worth noting that this \u2014 frankly \u2014 matters.'); return !r.ok && r.findings.length >= 1 })())
check('every figure in the real pack was on the cleared list', realCheck(/every figure in the copy was cleared/).pass === true)
const stalePack = Q.checkPack({ ...gp, handoffVersion: (gp.handoffVersion || 1) - 1 })
check('a pack written from an older handoff version is a HOLD', stalePack.failures.some((f) => /current handoff/.test(f.check)), stalePack.failures.map((f) => f.why).join(' | ').slice(0, 90))
check('a pack that does not say its handoff version is a HOLD', Q.checkPack({ ...gp, handoffVersion: undefined }).failures.some((f) => /current handoff/.test(f.check)))
const noHeader = F.parsePackText('=== LINKEDIN POST ===\n' + gp.linkedin.body)
const noHeaderQa = Q.checkPack(noHeader)
check('a pack with no header is a HOLD that names what is missing',
  noHeaderQa.verdict === 'HOLD' && noHeaderQa.failures.some((f) => /research ID/.test(f.check)) && noHeaderQa.failures.some((f) => /post number/.test(f.check)))
const brief = F.stage2Brief()
check('the Stage 2 brief names the story, its number and every cleared figure',
  brief.text.includes(`STORY 1 OF 1: ${ID}, GDC-054`) && brief.text.includes('r = 0.308') && brief.text.includes('93.85'))
check('the Stage 2 brief tells ChatGPT not to claim a number', /Do not use it/.test(brief.text) && /claimed in GitHub and nowhere else/.test(brief.text))
check('the Stage 2 brief carries the commit it was generated from', brief.text.includes(C.repoState().commit))
check('the Stage 2 brief contains no dash', !/[\u2010-\u2015\u2212]/.test(brief.text))
// The start here document is tracked for freshness like the JSON beside it.
const okDoc = { ok: true, level: 'HEAD, TAIL AND PROBES', problems: [] }
check('a start here document that failed verification is not recorded', !S.acceptBrief({ fileId: 'b', title: 't', sentText: brief.text, verification: { ok: false, level: 'DIFFERENT', problems: ['cut short'] } }).ok && !S.syncState().roles.stage2Brief)
check('a verified start here document is recorded as current', S.acceptBrief({ fileId: 'b', title: 't', sentText: brief.text, verification: okDoc }).ok && S.syncState().roles.stage2Brief.current === true)
check('outside its Generated line, the document does not mention the repository head, so a commit cannot make it stale',
  !brief.text.split('\n').filter((l) => !l.startsWith('Generated ')).join('\n').includes(C.repoState().commit) || reg.get(ID).handoff.sourceCommit === C.repoState().commit)
check('the pack template carries the handoff commit', brief.text.includes(`SOURCE COMMIT: ${reg.get(ID).handoff.sourceCommit}`))
check('regenerating it a moment later does not make it stale', S.briefFacts(F.stage2Brief().text) === S.briefFacts(brief.text))
reg.upsert({ ...reg.get(ID), editorialPriority: 'HIGH' }, { reason: 'test, the story changes priority after the brief was written', actor: 'test' })
check('when the story it describes changes, the start here document is stale', S.syncState().roles.stage2Brief.current === false && isHold(S.driveReadable('stage2Brief')))
reg.upsert({ ...reg.get(ID), editorialPriority: seed.editorialPriority }, { reason: 'test, undo', actor: 'test' })
check('and current again once the story is back as it was', S.syncState().roles.stage2Brief.current === true)
const asExport = (t) => Buffer.from('\uFEFF' + t.replace(/\n/g, '\r\n')).toString('base64')
check('a Doc export with its byte order mark and CRLF endings is TEXT IDENTICAL', C.verifyDocExport(brief.text, asExport(brief.text)).level === 'TEXT IDENTICAL')
check('one changed digit anywhere in a Doc is caught, with the line', !C.verifyDocExport(brief.text, asExport(brief.text.replace(`GDC-${C.nextFreeNumber()}`, 'GDC-999'))).ok)
check('a Doc cut short is caught', !C.verifyDocExport(brief.text, asExport(brief.text.slice(0, 900))).ok)
check('an empty export is a failure', !C.verifyDocExport(brief.text, '').ok)
check('the doc probe refuses a document that is cut short', !C.verifyDocProbe(brief.text, { head: 'GDC STAGE 2, START HERE', tail: 'THE NUMBER RULE', contains: ['a', 'b', 'c'] }).ok)
check('the doc probe accepts the real start, end and lines, through the markdown',
  C.verifyDocProbe(brief.text, { head: 'GDC STAGE 2, START HERE', tail: 'Nothing is posted by anyone but him.', contains: ['r = 0.308, 95% CI 0.239 to 0.374, p \\< 0.001, the pooled correlation', 'No dashes anywhere, of any length.', 'STATUS: DRAFT'] }).ok)
check('the pack template inside the brief parses back to the right story', F.parsePackText(F.packTemplate({ researchId: ID, gdcPostNumber: '054', handoffVersion: 2, sourceCommit: 'abc' })).researchId === ID)

// ===========================================================================
section('THE CLEAN RUN, start to finish')
// ===========================================================================
check('the handoff rebuilds once the number conflict is gone', P.handoff(ID).verdict === 'PASS')
const sub = P.submitPack(goodPack())
check('a correct pack passes every QA check', sub.verdict === 'PASS', sub.reasons.join(' | ') || `${sub.checked} checks`)
check('the pack keeps its research ID, post number and source commit', reg.get(ID).pack.gdcPostNumber === '054' && !!reg.get(ID).pack.sourceCommit)
check('QA passing alone does not reach ASSETS READY', isHold(P.readyForApproval(ID)))
check('a review with no reasoning is refused', isHold(P.reviewPack(ID, { verdict: 'PASS', notes: '' })))
check('a review that says EDIT is a HOLD', isHold(P.reviewPack(ID, { verdict: 'EDIT', notes: 'the second paragraph overclaims' })))
check('Claude reviews the pack and passes it', P.reviewPack(ID, { verdict: 'PASS', notes: 'Figures match the cleared list, the concession is present, nothing causal is claimed.' }).verdict === 'PASS')
const noSave = P.readyForApproval(ID)
check('reviewed but not saved to Drive is still a HOLD', isHold(noSave) && noSave.reasons.some((x) => /verifiably saved/.test(x)))
const packText = JSON.stringify(goodPack())
check('a failed save of the pack is a HOLD', isHold(P.recordPackSave(ID, { verification: C.verifyDownload(packText, { base64: Buffer.from('{}').toString('base64') }) })))
check('a verified save of the pack is accepted', P.recordPackSave(ID, { fileId: 'test-pack', verification: C.verifyDownload(packText, { base64: Buffer.from(packText).toString('base64') }) }).verdict === 'PASS')
check('now it reaches ASSETS READY', P.readyForApproval(ID).verdict === 'PASS' && reg.get(ID).status === 'ASSETS READY')

const briefAfter = F.stage2Brief()
check('once a pack is through, the start here document tells Stage 2 not to write it again',
  /WHAT HAPPENED TO THE PACKS ALREADY HANDED BACK/.test(briefAfter.text) && /Do not write this story again/.test(briefAfter.text) && /WHAT TO WRITE\n  Nothing\. The queue is empty/.test(briefAfter.text))
check('and carries the review notes back, since there is no other channel', briefAfter.text.includes('Figures match the cleared list'))
check('still with no dash in it', !/[\u2010-\u2015\u2212]/.test(briefAfter.text))
check('with an empty queue the document still does not carry the repository head, so a commit cannot make it stale',
  !briefAfter.text.split('\n').filter((l) => !l.startsWith('Generated ')).join('\n').includes(C.repoState().commit))

section('STAGE 4, approval and publication controls')
const live404 = async () => ({ verdict: 'NOT LIVE', httpStatus: 404, provesItIsLive: false })
const liveOk = async (url) => ({ url, verdict: 'URL RESOLVES', httpStatus: 200, provesItIsLive: true, provesItIsOurs: false, provesTheContent: false })
check('nothing can be published before it is approved', isHold(await P.publish(ID, 'https://www.linkedin.com/posts/x', { check: liveOk })))
check('ChatGPT cannot approve', isHold(P.approve(ID, { approvedBy: 'ChatGPT', instruction: 'approved' })))
check('Claude cannot approve', isHold(P.approve(ID, { approvedBy: 'Claude', instruction: 'approved' })))
check('approval without Justin\'s own words is refused', isHold(P.approve(ID, { approvedBy: 'Justin', instruction: '' })))
check('status has not moved while approval was being refused', reg.get(ID).status === 'ASSETS READY')
check('Justin approves, and his words are stored', P.approve(ID, { approvedBy: 'Justin', instruction: 'TEST ONLY, simulated approval inside the throwaway register' }).verdict === 'PASS' && reg.get(ID).approval?.instruction?.startsWith('TEST ONLY'))
check('approved is not published', reg.get(ID).status === 'APPROVED')
check('publishing with no URL is refused', isHold(await P.publish(ID, '')))
check('a URL that returns 404 does not become PUBLISHED', isHold(await P.publish(ID, 'https://www.linkedin.com/posts/nope', { check: live404 })) && reg.get(ID).status === 'APPROVED')
check('a URL that answers does, in the throwaway register only', (await P.publish(ID, 'https://www.linkedin.com/posts/test', { check: liveOk })).verdict === 'PASS' && reg.get(ID).status === 'PUBLISHED')
check('a published record cannot be pulled back by a rerun', (reg.upsert({ ...reg.get(ID), status: 'DISCOVERED' }, { reason: 'test, a rerun', actor: 'test' }), reg.get(ID).status === 'PUBLISHED'))

section('NOTHING REAL WAS TOUCHED')
check('the live research register index is byte for byte unchanged', digest(LIVE_INDEX) === before.index)
check('the live research register history is byte for byte unchanged', digest(LIVE_JSONL) === before.jsonl)
check('the post register is unchanged, so no number was created or moved', digest(LIVE_POSTS) === before.posts)
const liveNow = JSON.parse(readFileSync(LIVE_INDEX, 'utf8')).heads[ID]
// Compared with what it was before the test ran, not with a status written
// into the test. This check said EDITORIAL READY until the real story moved to
// ASSETS READY on 10 November, at which point the test failed for the story
// making progress.
check('the real story has the status it had before the test, and the test published nothing', liveNow.status === live.status && liveNow.publishedUrl === live.publishedUrl && liveNow.version === live.version, `${live.status} before, ${liveNow.status} after`)

console.log(`\n${failed ? `${failed} of ${count} checks FAILED` : `all ${count} pipeline checks passed`}`)
console.log(`throwaway register: ${TMP}`)
process.exit(failed ? 1 : 0)
