// Owed stars: the arithmetic behind "screen time always costs stars, and
// what the stars cannot cover is owed" (lib/quests/debt.ts, migration 429).
// Run: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-owed-stars.mjs
import assert from 'node:assert/strict'
import { planRepay, starsStillOwed, debtAfterStop, isDebtRepayNote, DEBT_REPAID_NOTE } from '../lib/quests/debt.ts'
import { planTieredRefund } from '../lib/quests/time-tiers.ts'

// Thirty gifted minutes at five a star is six owed. One job no longer clears it.
const gift = [{ id: 'a', stars_owed: 6, stars_paid: 0 }]
let p = planRepay(gift, 1)
assert.deepEqual(p, { payments: [{ id: 'a', pay: 1, paidTotal: 1, settled: false }], paid: 1, stillOwed: 5 }, 'one star pays one star')
p = planRepay([{ id: 'a', stars_owed: 6, stars_paid: 5 }], 3)
assert.equal(p.paid, 1, 'a job worth more than the debt pays only the debt')
assert.equal(p.payments[0].settled, true)
assert.equal(p.stillOwed, 0)

// Oldest first, and the change carries on to the next debt.
p = planRepay([{ id: 'old', stars_owed: 2, stars_paid: 0 }, { id: 'new', stars_owed: 4, stars_paid: 1 }], 3)
assert.deepEqual(p.payments.map(x => [x.id, x.pay, x.settled]), [['old', 2, true], ['new', 1, false]])
assert.equal(p.stillOwed, 2)

// A family job earns nothing, so it pays nothing and closes nothing.
p = planRepay(gift, 0)
assert.equal(p.paid, 0); assert.equal(p.payments.length, 0); assert.equal(p.stillOwed, 6)

// An old row with no amount is closed rather than left open for ever.
p = planRepay([{ id: 'x', stars_owed: null }], 1)
assert.deepEqual(p.payments, [{ id: 'x', pay: 0, paidTotal: 0, settled: true }])

assert.equal(starsStillOwed([{ id: 'a', stars_owed: 6, stars_paid: 2 }, { id: 'b', stars_owed: 3 }, { id: 'c', stars_owed: 1, stars_paid: 9 }]), 7)
assert.equal(isDebtRepayNote(`${DEBT_REPAID_NOTE}: 2`), true)
assert.equal(isDebtRepayNote('Device time: Smart TV'), false)
assert.equal(isDebtRepayNote(null), false)

// Stopping early: paid minutes are used first, and only the owed minutes
// that actually ran are owed.
// 30 paid, 15 added and owed, handed back at 25: nothing owed.
assert.deepEqual(debtAfterStop(45, 15, 25, 5), { paidPlanned: 30, paidUsed: 25, debtUsedMinutes: 0, starsOwed: 0 })
// Handed back at 38: eight owed minutes ran, two stars.
assert.deepEqual(debtAfterStop(45, 15, 38, 5), { paidPlanned: 30, paidUsed: 30, debtUsedMinutes: 8, starsOwed: 2 })
// A whole gift, run to the end.
assert.deepEqual(debtAfterStop(30, 30, 30, 5), { paidPlanned: 0, paidUsed: 0, debtUsedMinutes: 30, starsOwed: 6 })
// A gift stopped after seven minutes owes two stars, not six.
assert.equal(debtAfterStop(30, 30, 7, 5).starsOwed, 2)
// No debt: exactly the block as it always was.
assert.deepEqual(debtAfterStop(30, 0, 12, 5), { paidPlanned: 30, paidUsed: 12, debtUsedMinutes: 0, starsOwed: 0 })

// THE BUG THIS REMOVES. A yes to thirty minutes with two stars charged two
// stars. Stopped at twenty, the old sum treated all thirty as star minutes and
// trimmed the spend UP to four stars. On the paid part alone it stays at two.
const before = planTieredRefund(30, 20, 0, 0, 5)
assert.equal(before.starCost, 4, 'the old sum, for the record')
const now = debtAfterStop(30, 20, 20, 5)
assert.equal(planTieredRefund(now.paidPlanned, now.paidUsed, 0, 0, 5).starCost, 2, 'an early stop never charges more than the start did')
assert.equal(now.starsOwed, 2, 'and the ten owed minutes that ran are owed')

console.log('owed stars rules: ok')
