// make-my-week only chains other skills, so it breaks quietly if one of them
// moves. This holds every path it names, and the two rules that matter most:
// it never posts and it stops at the review queue. Usage: node scripts/check-make-my-week.mjs
import { readFileSync, existsSync } from 'node:fs'
const dir = '.claude/skills/make-my-week'
const text = ['SKILL.md', 'brand.md', 'voice.md'].map(f => readFileSync(`${dir}/${f}`, 'utf8')).join('\n')
const fails = []
const paths = [...new Set([...text.matchAll(/`((?:\.claude|content|brand|tools|scripts)\/[^`<>*]+?)`/g)].map(m => m[1].replace(/\/$/, '')))]
for (const p of paths) if (!existsSync(p)) fails.push(`names ${p}, which does not exist`)
for (const s of [...text.matchAll(/`([a-z][a-z-]+)`/g)].map(m => m[1]).filter(s => /^(content-engine|linkedin-week|family-social|sb-carousel|social-week|talking-head-video|silent-ugc|evidence-reveal|founder-voice-review)$/.test(s))) {
  if (!existsSync(`.claude/skills/${s}/SKILL.md`)) fails.push(`chains to skill ${s}, which is gone`)
}
if (!/Never posts and never schedules/.test(text)) fails.push('the never posts rule is missing')
if (!/stop/i.test(text) || !/review queue/i.test(text)) fails.push('it no longer stops at the review queue')
if (!existsSync('THE-STORY.md')) fails.push('THE-STORY.md is gone')
if (fails.length) { console.error('check-make-my-week FAILED\n  ' + fails.join('\n  ')); process.exit(1) }
console.log(`check-make-my-week: ${paths.length} paths and the chained skills all exist; never posts; stops at the review queue.`)
