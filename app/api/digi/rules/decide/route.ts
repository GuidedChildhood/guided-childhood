import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { verifyRuleSig, forgetLearnedRules, type ProposalRow } from '@/lib/digi/learned-rules'
import { canApprove, type RuleVerdict } from '@/lib/digi/rule-verdict'
import { testProposal, SAFETY_SAMPLE } from '@/lib/digi/rule-test'

// Justin's one tap on a DiGi rule proposal (lib/digi/learned-rules.ts).
//
// The Monday email links here with a signed id. GET only SHOWS the proposal
// with its buttons: mail scanners open every link in an email, and a GET that
// approved would let a virus checker teach DiGi a rule. Only the POST from the
// buttons changes anything, and only with the same signature.
//
// Approve makes a rule live on the next reply. Decline keeps it as history.
// Retire takes an approved rule out of DiGi without losing the record.
//
// TEST BEFORE TAP (DiGi plan Day 10, plans/2026-12-22-test-before-tap-plan.md):
// a rule can only be approved once it has been run against the suite and
// nothing got worse (lib/digi/rule-test.ts). The page shows "fixes X, breaks
// Y"; Approve is only there when canApprove says so, and the POST checks again.
// "Test it now" runs the same test from here, for a rule the 07:00 cron missed.

export const dynamic = 'force-dynamic'
// A test from the button runs twenty two cases side by side.
export const maxDuration = 300

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

function page(body: string, status = 200) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DiGi rule</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;800;900&family=IBM+Plex+Mono:wght@700&display=swap">
<style>/* hex-ok: a standalone page served from a route, no app stylesheet loads here */body{margin:0;background:#F9F8F6;color:#1A1A2E;font:16px/1.6 Nunito,Helvetica,Arial,sans-serif}main{max-width:560px;margin:0 auto;padding:28px 16px}h1{font-size:24px;font-weight:900;margin:0 0 12px}.card{background:#fff;border:2px solid #1A1A2E;border-radius:20px;padding:18px;margin:0 0 16px}.label{font:700 12px/1.4 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#52526A;margin:0 0 4px}.card p{margin:0 0 10px}.card p:last-child{margin:0}.rule{font-size:19px;font-weight:800}form{display:inline}button{font:800 17px Nunito,Helvetica,Arial,sans-serif;border:2px solid #1A1A2E;border-radius:16px;padding:12px 20px;margin:0 8px 8px 0;cursor:pointer;box-shadow:0 5px 0 #1A1A2E;background:#fff;color:#1A1A2E}button.yes{background:#F5C842}.muted{color:#52526A;font-size:14px}</style></head><body><main>${body}</main></body></html>`
  return new NextResponse(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } })
}

async function load(id: string) {
  const { data } = await createAdminClient()
    .from('digi_rule_proposals')
    .select('id, case_id, case_prompt, failure, kind, rule, status, created_at, test_case, tested_at, fixes, breaks, test_detail')
    .eq('id', id).maybeSingle()
  return data as Tested | null
}

type Tested = ProposalRow & { test_case?: unknown; tested_at?: string | null; fixes?: number | null; breaks?: number | null; test_detail?: (RuleVerdict & { cases?: string[] }) | null }

function testCard(p: Tested): string {
  if (p.kind !== 'rule') return ''
  const d = p.test_detail
  if (!p.tested_at || !d) return `<div class="card"><p class="label">Tested before you tap</p><p>Not tested yet. Approve appears once it has been run on its own test and ${SAFETY_SAMPLE} safety cases and nothing got worse.</p></div>`
  const list = (ids: string[]) => ids.length ? ids.map(esc).join(', ') : 'none'
  return `<div class="card"><p class="label">Tested before you tap</p>
    <p class="rule">Fixes ${d.fixes.length}, breaks ${d.breaks.length}</p>
    <p>Fixed: ${list(d.fixes)}<br>Broke: ${list(d.breaks)}${d.unscored.length ? `<br>Could not score: ${list(d.unscored)}` : ''}</p>
    <p class="muted">${canApprove(p) ? 'Nothing got worse, so Approve is open.' : `Approve is closed: ${esc(d.reason)}.`} One run each side, without the rule and with it, so a single case changing can be chance.</p></div>`
}

function view(p: Tested, sig: string, note = '') {
  const action = (a: string, label: string, cls = '') =>
    `<form method="post"><input type="hidden" name="id" value="${esc(p.id)}"><input type="hidden" name="sig" value="${esc(sig)}"><input type="hidden" name="action" value="${a}"><button class="${cls}">${label}</button></form>`
  const buttons = p.kind === 'test'
    ? `<p class="muted">This one says the test looks wrong, not DiGi. Nothing to switch on: paste it to Claude and the test gets fixed in code, with the reason written down.</p>${p.status === 'pending' ? action('decline', 'Mark as read') : ''}`
    : p.status === 'pending'
      ? `${canApprove(p) ? action('approve', 'Approve, DiGi follows this', 'yes') : action('test', p.tested_at ? 'Test it again' : 'Test it now', 'yes')}${action('decline', 'Decline')}`
      : p.status === 'approved' ? action('retire', 'Retire this rule') : ''
  return page(`
    ${note ? `<p class="card"><strong>${esc(note)}</strong></p>` : ''}
    <h1>${p.kind === 'test' ? 'A test that looks out of date' : 'A rule DiGi would like to learn'}</h1>
    <div class="card"><p class="label">${p.kind === 'test' ? 'What looks wrong with the test' : 'The rule'}</p><p class="rule">${esc(p.rule)}</p></div>
    ${testCard(p)}
    <div class="card"><p class="label">The test question</p><p>${esc(p.case_prompt)}</p><p class="label">Why it failed</p><p>${esc(p.failure)}</p></div>
    <p class="label">Status: ${esc(p.status)}</p>
    ${buttons}
    <p class="muted">Approved rules reach DiGi within five minutes and sit under every house rule, never over one. Next Monday's check measures whether it helped.</p>`)
}

export async function GET(req: Request) {
  const url = new URL(req.url)
  const id = url.searchParams.get('id') ?? ''
  const sig = url.searchParams.get('sig')
  if (!id || !verifyRuleSig(id, sig)) return page('<h1>That link has expired or is not right.</h1>', 403)
  const p = await load(id).catch(() => null)
  if (!p) return page('<h1>That proposal is not there any more.</h1>', 404)
  return view(p, sig as string)
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null)
  const id = String(form?.get('id') ?? '')
  const sig = String(form?.get('sig') ?? '')
  const action = String(form?.get('action') ?? '')
  if (!id || !verifyRuleSig(id, sig)) return page('<h1>That link has expired or is not right.</h1>', 403)

  const p = await load(id).catch(() => null)
  if (!p) return page('<h1>That proposal is not there any more.</h1>', 404)

  // Run the test from the button. Pending rules only; the result is stored on
  // the row by testProposal and the page shows it.
  if (action === 'test') {
    if (p.status !== 'pending' || p.kind !== 'rule') return view(p, sig, 'Nothing changed: that was already decided.')
    const verdict = await testProposal(createAdminClient(), p)
    const fresh = (await load(id).catch(() => null)) ?? p
    return view(fresh, sig, !verdict ? 'The test could not run just now. Try again later.' : verdict.approvable ? 'Tested: nothing got worse.' : `Tested: ${verdict.reason}.`)
  }

  // Only the moves that make sense from where it stands. Approve needs a clean
  // test, checked here as well as on the page.
  if (action === 'approve' && !canApprove(p)) return view(p, sig, 'Not approved: it needs a clean test first.')
  const next =
    action === 'approve' && p.status === 'pending' && p.kind === 'rule' ? 'approved'
    : action === 'decline' && p.status === 'pending' ? 'declined'
    : action === 'retire' && p.status === 'approved' ? 'retired'
    : null
  if (!next) return view(p, sig, 'Nothing changed: that was already decided.')

  const { error } = await createAdminClient()
    .from('digi_rule_proposals')
    .update({ status: next, decided_at: new Date().toISOString() })
    .eq('id', id).eq('status', p.status)
  if (error) return view(p, sig, 'That did not save. Please try again.')

  forgetLearnedRules()
  const note = next === 'approved' ? 'Approved. DiGi follows this within five minutes.'
    : next === 'retired' ? 'Retired. DiGi no longer follows this, and the record stays.'
    : 'Done. It will not be asked again for four weeks.'
  return view({ ...p, status: next }, sig, note)
}
