// The starter jobs seed: once per child, never twice, and never holding screens.
// Run: node --experimental-strip-types --import ./scripts/lib/ts-resolve.mjs scripts/check-starter-seed.mjs
import { seedStarterJobs } from '../lib/quests/starter-seed.ts'
import { STARTER_JOBS } from '../lib/quests/chart-extras.ts'

// A small stand in for the database: one table, the calls the seed makes.
function fakeDb(rows = []) {
  let n = 0
  const table = {
    rows,
    from() {
      const f = { filters: {}, op: 'select', payload: null, head: false }
      const api = {
        select(_c, o) { if (f.op === 'select') f.head = !!o?.head; return api },
        insert(p) { f.op = 'insert'; f.payload = p; return api },
        delete() { f.op = 'delete'; return api },
        eq(k, v) { f.filters[k] = v; return api },
        in(k, v) { f.in = [k, v]; return api },
        order() { return api },
        then(res) {
          const match = r => Object.entries(f.filters).every(([k, v]) => r[k] === v)
          if (f.op === 'insert') { for (const p of f.payload) table.rows.push({ ...p, id: `r${String(++n).padStart(4, '0')}`, created_at: n, active: true }); return res({ error: null }) }
          if (f.op === 'delete') { table.rows = table.rows.filter(r => !f.in[1].includes(r.id)); return res({ error: null }) }
          const found = table.rows.filter(match).sort((a, b) => a.created_at - b.created_at)
          return res(f.head ? { count: found.length, error: null } : { data: found, error: null })
        },
      }
      return api
    },
  }
  return table
}

let bad = 0
const ok = (name, pass) => { console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}`); if (!pass) bad++ }

// 1. An empty child gets the whole set, none of it holding screens.
let db = fakeDb()
let added = await seedStarterJobs(db, 'u', ['kid'], [])
ok('an empty child gets every starter job', added.length === STARTER_JOBS.length && db.rows.length === STARTER_JOBS.length)
ok('none of them holds the screen timer', db.rows.every(r => r.blocks_screens === false))
ok('they keep the order of the day', db.rows.every((r, i) => r.sort_order === i))

// 2. Asked again, nothing more is added.
added = await seedStarterJobs(db, 'u', ['kid'], db.rows)
ok('a second ask adds nothing', added.length === 0 && db.rows.length === STARTER_JOBS.length)

// 3. A parent who switched every job off does not get them back.
db = fakeDb([{ id: 'old', user_id: 'u', child_id: 'kid', title: 'Feed the dog', active: false, created_at: 0 }])
added = await seedStarterJobs(db, 'u', ['kid'], [])
ok('a cleared list stays cleared', added.length === 0 && db.rows.length === 1)

// 4. A child who already has a job is left alone.
db = fakeDb()
added = await seedStarterJobs(db, 'u', ['kid'], [{ child_id: 'kid' }])
ok('a child with a job is left alone', added.length === 0 && db.rows.length === 0)

// 5. Two requests at once end with one of each, not two.
db = fakeDb()
await Promise.all([seedStarterJobs(db, 'u', ['kid'], []), seedStarterJobs(db, 'u', ['kid'], [])])
const titles = db.rows.map(r => r.title)
ok('two asks at once leave one of each job', titles.length === STARTER_JOBS.length && new Set(titles).size === titles.length)

console.log(bad ? `\n${bad} failed` : '\nstarter seed: all passed')
process.exit(bad ? 1 : 0)
