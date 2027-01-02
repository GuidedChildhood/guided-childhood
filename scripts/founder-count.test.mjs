// One paid founder is one place of the fifty, from the card to the first charge
// and after it. Runs the real getFounderCount with Stripe stood in.
import { test, mock } from 'node:test'
import assert from 'node:assert/strict'

process.env.STRIPE_SECRET_KEY = 'sk_test_dummy'
let subs = []
mock.module('stripe', { defaultExport: class { subscriptions = { search: async () => ({ data: subs }) } } })
const { getFounderCount } = await import('../lib/stripe/index.ts')

test('a founder adds exactly one, in the free days and after the first charge', async () => {
  subs = [{ status: 'active' }, { status: 'canceled' }]
  const before = await getFounderCount()
  subs = [...subs, { status: 'trialing' }]
  assert.equal(await getFounderCount(), before + 1)
  subs = [subs[0], subs[1], { status: 'active' }]
  assert.equal(await getFounderCount(), before + 1)
})
