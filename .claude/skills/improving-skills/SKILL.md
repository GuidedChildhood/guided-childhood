---
name: improving-skills
description: Keep the whole set of skills working. Finds repeated jobs that have no skill, makes slow or costly ones cheaper without making them worse, and keeps each one easy to find. Use for the Friday skills check, when Justin asks what skills we have or need, when a job has been done twice with no skill, or when a skill or routine is slow, burns tokens or repeats a mistake.
---

# Improving skills

Noticing is free because it reads logs already on the computer. Improving costs
tokens because it runs the skill again. So notice often and improve rarely.

## In this project

- This project has no SKILLS.md, so skip `check-list.mjs`. The full list for every business is Justin's Skills master list Sheet and `SKILLS.md` in his Agency HQ folder.
- Skill names are called by schedules and by other skills. Never rename one without `git grep`.
- `npm run token-audit` shows what sessions really cost. `npm run context-guard` must still pass.
- A skill change goes in a pull request like any other change.

## The Friday check (free)

```
- [ ] check-list.mjs: does the list match what is installed?
- [ ] find-gaps.mjs: what did we do twice with no skill?
- [ ] find-waste.mjs: which skill costs most?
- [ ] plans/corrections-repeats.md: any line since last Friday is a failure. Name it and fix the skill.
- [ ] Intern test on each skill changed this week
- [ ] One suggestion to the person, with the reason. Then stop.
```

1. `node scripts/check-list.mjs <SKILLS.md> <skills folder>` and fix what it names.
2. `node scripts/find-gaps.mjs --days 30 --show`. It groups requests by matching words,
   so read them before believing them. It only sees this computer, not web or phone chats.
3. The waste check below.
4. Intern test: `git log --since="7 days ago" --name-only --pretty=format: -- .claude/skills | sort -u`.
   Read each changed skill as a new starter on day one. Anywhere you would have to ask someone is a
   missing rule, so add it in a line or two. Cut something if you can.

**When a skill exists but doesn't get used:** first check it lives where the work is happening. Then check the room.
Claude Code gives the whole skill list about 1% of its memory, and drops the descriptions of the least used skills when it
overflows, so Claude can't tell what they're for. Past about 20 skills, set `"skillListingBudgetFraction": 0.05` in
`.claude/settings.json`, then look at `/doctor`. It costs a little more each session, so also cut long descriptions and
switch off skills nobody uses.

**When to make a skill:** the job came up twice, will come up again, and has steps or
rules Claude would not know. Look in SKILLS.md first. If a skill nearly fits, add to
it, because two skills that sound alike mean the wrong one gets picked. If it is truly
new, propose the name and one line, and build it only on a yes. Add it to the list
the same day.

## 1. Notice (free, weekly)

`node scripts/find-waste.mjs --days 14`

It ranks skills and scheduled tasks by total cost and shows files read twice,
failed steps and oversized results. Look at what is costly and run often. A slow
skill used twice a year is not worth fixing.

Also read the corrections people made: `voice.md`, `decisions.md`, rejected drafts.
The same correction twice is a missing instruction.

## 2. Decide if it is worth it

One round runs three test cases twice and judges them, so expect about seven
times the cost of one normal run. Go ahead only if the saving should pay that
back within a month. Tell the person the expected cost and get a yes.

## 3. Run one round

Copy this list and tick it off:

```
- [ ] Old version saved in a separate folder
- [ ] Three real test cases, from evals/ or recent work
- [ ] Old version run: result, tokens and seconds saved
- [ ] Waste named, with the log line that shows it
- [ ] Copy fixed, one or two changes only
- [ ] New version run on the same cases, same model
- [ ] Blind judging done
- [ ] decide.mjs says KEEP or REJECT
```

**Fix in this order**, because the first ones usually save most:

1. Work a script could do, such as sorting, counting, checking or fetching.
2. The same file read twice, or a whole file read for one part.
3. Big results pulled into the chat. Filter them first.
4. Connectors and tools the job never uses.
5. Instructions Claude already knows, or says twice.
6. A smaller model for mechanical steps. Ask the person before changing models.

Never save tokens by removing a safety rule, a source check or an approval step.
Those look like waste in a log and are the reason people trust the result.

## 4. Judge blind

1. `node scripts/blind.mjs old-output new-output judging/` mixes up the pairs and hides which is which.
2. Give each pair to a fresh judge with the request and the expected outcome only.
   Ask which is better, or a tie, and why. Do not mention speed or cost.
3. Put the answers and timings in `results.json`, then run
   `node scripts/decide.mjs results.json judging/key.json`.

`decide.mjs` says KEEP only when no test got worse, the judges did not prefer the
old one, and it is at least 10% cheaper. Under 10% is normal variation between runs.

On REJECT, try one different fix. After three rounds, stop. The skill is good enough.

## 5. Swap it in

Show the person before and after in three lines: cost, time, quality. Swap only on
their yes. Keep the old version for a month and log the change in `decisions.md`.

## results.json

```json
{"cases":[{"name":"quick-check","request":"...",
  "old":{"tokens":52000,"seconds":140,"passed":3,"checks":3},
  "new":{"tokens":31000,"seconds":80,"passed":3,"checks":3},
  "judge":"A"}]}
```

`judge` is A, B or tie. The key file turns it back into old or new.
