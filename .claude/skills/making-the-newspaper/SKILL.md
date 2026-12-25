---
name: making-the-newspaper
description: Make an edition of The Guided Planet or a Happy News family paper, from story research to print ready PDFs. Use when Justin says the newspaper, the next edition, the Guided Planet, the Planet Post, the holiday paper, or asks what stage an issue is at. Follows the publishing system and stops at Justin's two approvals.
---

# Making the newspaper

Two different papers share one look. Pick the right one first.

| Paper | Who for | Where |
| --- | --- | --- |
| The Guided Planet | The public, children 7 to 12 | `publishing/`, twelve pages, monthly |
| A family Happy News or holiday paper | Justin's own family | Outside this repo. Private, never committed |

## The Guided Planet

Read `publishing/README.md` first, every time. It is the runbook, and what follows is only the shape.

```
- [ ] Which issue, and its stage, read from the desk or the issue folder
- [ ] Stories researched and scored, each with a primary source
- [ ] APPROVAL ONE: Justin picks the stories
- [ ] Words written for age 7 to 12, something to do on every page
- [ ] npm run planet -- check <issue>
- [ ] npm run planet -- links <issue>
- [ ] npm run planet -- render <issue>
- [ ] npm run planet-test
- [ ] Every page looked at, at full size, and both QR codes scanned
- [ ] APPROVAL TWO: Justin approves this exact PDF
```

Any word changed after approval two cancels it, so go back to him.

**Look at the pages, don't trust the checks alone.** Text running over a picture, a line cut at the fold and a puzzle that can't be solved all pass a script. Solve every puzzle yourself.

Characters come from the approved library only (`publishing/library/`, `digi-squad/README.md`). Never generate one.

## A family paper

Ask for the dates, the plan, who it is for and the photos he wants to use. Two to four pages: today's plan, one story, one
puzzle, one drawing space. Check opening times and tickets on the official page. Send it to him as a private PDF. Family names, photos and
plans never go in the public paper, the repo or a post.

## Never

- Publish, email or post an edition. Authorising is Justin's.
- Use an unsourced fact, or soften "we don't know yet".
- Ask a child for an account, a photo or their details.
