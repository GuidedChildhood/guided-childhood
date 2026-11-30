// The Sunday fridge chart card: one per family with an After school list, keyed
// by next week, never a second on a re-run, last week's unopened one cleared.
import assert from 'node:assert/strict'
import { queueFridgeChartCards, FRIDGE_CARD_PREFIX } from '../lib/quests/fridge-sunday.ts'

function fakeAdmin(state) {
  const calls = []
  const q = (table) => {
    const op = { table, filters: [], kind: 'select' }
    const chain = {
      select() { return chain },
      update(v) { op.kind = 'update'; op.value = v; return chain },
      insert(rows) { calls.push({ table, kind: 'insert', rows }); state.prompts.push(...rows); return Promise.resolve({ error: null }) },
      eq(c, v) { op.filters.push(['eq', c, v]); return chain },
      neq(c, v) { op.filters.push(['neq', c, v]); return chain },
      in(c, v) { op.filters.push(['in', c, v]); return chain },
      like(c, v) { op.filters.push(['like', c, v]); return chain },
      or() { return chain },
      limit() { return chain },
      then(res) {
        calls.push(op)
        if (op.kind === 'update') return Promise.resolve({ error: null }).then(res)
        if (table === 'family_quests') return Promise.resolve({ data: state.quests }).then(res)
        const src = op.filters.find(f => f[0] === 'eq' && f[1] === 'source')?.[2]
        return Promise.resolve({ data: state.prompts.filter(p => p.source === src) }).then(res)
      },
    }
    return chain
  }
  return { from: q, calls }
}

const sunday = new Date('2026-12-06T18:45:00Z')
const state = { quests: [{ user_id: 'u1' }, { user_id: 'u1' }, { user_id: 'u2' }], prompts: [] }
const admin = fakeAdmin(state)
assert.equal(await queueFridgeChartCards(admin, sunday), 2, 'one card per family, not per job')
assert.equal(state.prompts[0].source, `${FRIDGE_CARD_PREFIX}2026-12-07`, 'keyed by the week the new sheet is for')
assert.equal(state.prompts[0].href, '/dashboard/quests/after-school#photo')
assert.equal(await queueFridgeChartCards(admin, sunday), 0, 'a re-run adds nothing')
assert.ok(admin.calls.some(c => c.kind === 'update' && c.value?.status === 'dismissed'), 'last week’s unopened card is cleared')
console.log('fridge Sunday card: ok')
