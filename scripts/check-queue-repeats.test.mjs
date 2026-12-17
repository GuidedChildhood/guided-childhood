// The week of 15 December repeated one closer, one provenance line, stacked
// openers and tidy threes across the family captions. That week must warn; a
// varied week must pass. Run with: node --test scripts/check-queue-repeats.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parsePosts, check } from './check-queue-repeats.mjs'

const REPETITIVE = `Screens off. Same fight, every single day. This is from a lesson we teach in Years 7 to 9. It gives a short check in, the words to say tonight, and lessons for every age up to 16. What stage is your child? Three questions, no sign up.
---
Bedtime again. Same row, every single night. This is from a lesson we teach in Years 7 to 9. You get a plan for tonight, a script for the moment, and a check in for the week. What stage is your child? Three questions, no sign up.
---
New phone. Same worry, every single parent. This is from a lesson we teach in Years 7 to 9. Inside: the settings, the words to say, and a plan that grows with them. What stage is your child? Three questions, no sign up.`

const VARIED = `Our youngest asked why the tablet goes in the kitchen at seven. I said it sleeps better there than he does with it, and he laughed, which was the end of the argument for once.
---
Ofcom's latest numbers put AI chatbots in the hands of most children between eight and seventeen, more than adults. I build with these tools every day and they still sound sure when they are wrong, which is why checking matters more than banning.
---
A school in our area asked whether the lessons work without a smartboard. They do, on paper, and the teacher said the class argued more about the fake picture when it was printed out on the table than when it was on the wall.`

test('a week that repeats its closer, provenance line and openers warns', () => {
  const kinds = check(parsePosts(REPETITIVE)).map((f) => f.kind)
  assert.ok(kinds.includes('same closer'), kinds.join(', '))
  assert.ok(kinds.includes('repeated phrase'), kinds.join(', '))
  assert.ok(kinds.includes('stacked short openers'), kinds.join(', '))
})

test('a varied week passes', () => {
  assert.deepEqual(check(parsePosts(VARIED)), [])
})

test('headed packs read one post per heading and skip notes and first comments', () => {
  const pack = '## A\n\nFirst post body has enough words in it to count as a real post for the check here.\n\n**First comment:** link\n\n## B\n\nSecond post body also has enough words in it to count as a real post for the check.\n'
  const posts = parsePosts(pack)
  assert.equal(posts.length, 2)
  assert.ok(!posts[0].text.includes('link'))
})
