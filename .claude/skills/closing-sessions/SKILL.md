---
name: closing-sessions
description: Finish a long Guided Childhood working session so nothing is lost and the next one starts fast. Use when Justin says wrap up, save this, handover, end of day, start a new chat, what's left, or when a session is getting long or slow. Records decisions, leaves work in a pull request, writes a short handoff and updates the command centre.
---

# Closing sessions

Chats forget and folders don't. The next session should know where to start without rereading this one.

## The job

```
- [ ] Every piece of work: done, waiting on Justin, or unfinished
- [ ] Unfinished work pushed on a branch with a draft pull request that says so
- [ ] Decisions added to plans/decisions.md, under a dozen lines each
- [ ] Anything learned put where it will be read
- [ ] Every correction Justin made this session saved (below)
- [ ] Handoff written, if work continues
- [ ] npm run roll-decisions, then npm run context-guard
- [ ] Command centre row updated
- [ ] Three lines to Justin
```

## Where things belong

| It is | Put it in |
| --- | --- |
| A choice Justin made, and why | `plans/decisions.md` |
| A better way to do a repeated job | That job's skill |
| Something every session must know | CLAUDE.md, only if it fits the budget |
| Why the code is like this | A comment beside the code |
| What to do next | The handoff |

Record his words for decisions. Never write a suggestion of ours as something he decided.

## His corrections: never ask twice

Before the session ends, list every time Justin corrected words or a way of working, including small ones.

1. Search the file that owns it first: voice goes in `content/brand-story/voice-bible.md` section 6, process goes in the skill that does that job.
2. Not there: write it in. The public safe version only.
3. Already there: it is a repeat. Sharpen the rule and add a dated line to `plans/corrections-repeats.md`: date, the correction, the file that already had it.
4. Tell him in one line what was saved, or that he made no corrections.

## The handoff

`plans/<date>-<topic>-handoff.md`, one screen:

> **Goal:** [one line]
> **Done:** [with pull request numbers]
> **Next step:** [the exact first thing to do, and the file]
> **Waiting on Justin:** [the question, answerable yes or no]
> **Tried and didn't work:** [so nobody repeats it]
> **Careful:** [migration numbers, clashes, anything switched on]
> **Paste this to start:** [one sentence]

Check each claim against the repo and GitHub before writing it. A handoff that says "merged" when it isn't costs the next session an hour.

## Command centre

`docs/command-centre.md` has the sheet and the rules. Touch only the rows for this work.

## When to suggest it

Next day, past about 200,000 tokens of history (see `/context`), a new subject, or the same thing explained twice. One job per session is cheaper and sharper.

## Never

- Leave work only in the chat or only on this machine.
- Put keys, passwords, family names or real addresses in any of these files.
- Merge something to tidy up. Ask.
