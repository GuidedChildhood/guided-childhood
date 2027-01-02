# Weekly review board: the scheduled run

Added 12 November 2026 (board task `board-routine-saves-its-run`). The Friday
routine fires at 06:49 London time and follows this file. Read it from
`origin/main`, never from a checkout on disk. The rules in the routine's own
message win over anything here.

**Why it exists.** The routine fired every Friday from 17 October to
6 November and saved nothing. The 6 November run started with no repository
(`config:no-git-repo`), finished in 71 seconds, and left no run file, no
scorecard and no pull request. Its last instruction pointed at a branch and a
pull request (1288) that merged in October. The radar routine failed the same
way on 11 November: the run believed it had no way to attach the repository,
and it did. A scheduled run also has no tool that lists pull requests, so any
step that depends on one stops the run.

## 1. Get the repository with push access, and prove the push

The repository is attached in the routine's own settings (its Repositories
list on claude.ai). When it is attached, the clone is already there and the
push works. `add_repo` on the claude-code-remote server is the fallback: if it
is in the tool list (search the tools for `add_repo` if it is deferred), call
it with owner `GuidedChildhood`, repo `guided-childhood`, access `push`, and
clone the way its answer says. The 27 November run had no `add_repo` tool at
all, so never rely on it.

Then, before any other work, prove the push:

```
git fetch origin --prune
git checkout -B claude/review-board-<date> origin/main
git push --dry-run origin HEAD:refs/heads/claude/review-board-<date>
```

If the dry run answers `not in this session's authorized repository set`, the
repository is not attached to this routine. Nothing in the run can fix that.
Carry on with the whole run, save it the backup way (section 5a), and make the
first line of the reply: "Not saved to GitHub: add GuidedChildhood/guided-childhood
to this routine's repositories."

### How to commit, every time

On 27 November the run's commit was refused by the session's permission check
because it was one joined command (`git add -A ... && git commit -m "..." &&
git push`). The radar routine hit the same wall on 18, 19 and 24 November and
fixed it this way, so do exactly this:

1. Write the commit message to a file with the Write tool:
   `/tmp/review-board-commit-message.txt`. Plain text, no model identifier.
2. Run each of these as its own Bash call. Never join them with `&&` or `;`,
   never use `$( )` or a heredoc, never `git add -A`, never `--force` or
   `--amend`:
   - `git add plans/review-board`
   - `git commit -F /tmp/review-board-commit-message.txt`
   - `git push -u origin claude/review-board-<date>`
3. If one is still refused, do not look for another way round it. Save the
   backup (section 5a) and say so in the first line of the reply.

### The stub, before any lens runs

A silent run must be impossible (review board, 14 November 2026: the 13
November run fired and left no file and no branch). Write
`plans/review-board/runs/<date>.md` with the Write tool, holding two lines:
`# Review board <date>` and `Started. If this line is all there is, the run
stopped early.` Commit and push it the way above, with the message
`Review board <date>: started`. Ingest overwrites the stub with the full
report at step 4.

## 2. The week, found with git

Follow `.claude/skills/review-board/SKILL.md` Phase 0, with these swaps for a
scheduled run:

- **Open pull requests.** If no tool lists them, use git:
  `git for-each-ref --sort=-committerdate --format="%(committerdate:short) %(refname:short)" refs/remotes/origin/claude/ | head -30`
  and for each branch from the last seven days, `git log origin/main..<ref> --oneline | head -3`.
  A branch with commits main does not have is open work. Say in the brief that
  the list came from branches, not pull requests.
- **The routines.** `list_triggers` if it is there. If not, name the routines
  from `plans/review-board/README.md` and say their state is unknown.
- **Real behaviour, and what parents told us.** Both need the Supabase
  connector, which the routine has had since December. If it is not in the
  session, write "unknown" for each, never a number from memory or from last
  week's report.

## 3. The lenses, the skeptic, the chief

SKILL.md Phases 1 to 3, unchanged. If an agent type is not found, use the
general purpose fallback the skill describes. A lens that fails twice is left
out and named.

## 4. Write it down

SKILL.md Phase 4, unchanged: run file, `npm run review-board -- ingest`,
`npm run review-board-test`, `npm run ai-tells`.

## 5. Never finish without a trace

Whatever happens, before stopping:

1. `plans/review-board/runs/<date>.md` exists. If the run stopped early, write
   it by hand with what was done, what was not and why, under the heading
   `# Review board <date>: incomplete`, and still commit it.
2. Commit only `plans/review-board/`, the way section 1 says, and push
   `claude/review-board-<date>`.
3. If a pull request tool is in the session, open a pull request titled
   `Review board <date>: <n> of 12 at ten`. If not, say so in the reply and
   give the branch name so Justin can open it.
4. If the commit or the push was refused, save the backup (5a) and say plainly
   in the first line of the reply that it is not in GitHub. Never say it was
   saved when it was not.

A run that leaves no file is indistinguishable from a run that never happened.

### 5a. The backup when GitHub refuses

The dashboard is published with the Artifact tool whatever happens, so the run
travels with it. Publish the dashboard with the run file and the report as
supporting files on the same URL:

```
Artifact publish
  url:        the dashboard_url in scorecard.json
  file_path:  plans/review-board/dashboard.html
  files:      { "runs/<date>.json": "<scratchpad>/run.json",
                "runs/<date>.md":   "plans/review-board/runs/<date>.md" }
```

`run.json` is the file you gave to `ingest`. It is the whole run, so nothing
is lost when the container is reclaimed (the 27 November report was lost that
way). If the Artifact tool is missing too, print the whole report in the reply.

### 5b. Recovering a backup in a later session

Any interactive session can bring a backed up run into the repository: read
the file with the Artifact tool (`action: read`, the dashboard URL, `path:
runs/<date>.json`), save it to the scratchpad, then on a fresh
`claude/review-board-<date>` branch from origin/main run
`npm run review-board -- ingest <that file>`, the tests, and commit and push
as section 1 says. The session start alert says "The Friday board has not run
for N days" until that lands.

## 6. Hand over

Publish the dashboard to the URL in `scorecard.json` if the Artifact tool is
there (say so if it is not). Then three lines for Justin: the scores and what
moved, the one thing, what he needs to do. Then the dashboard link, the
branch or pull request, and the draft pull request section 7 opened, if any.

**The reply is what reaches Justin** (2 January 2027: "the Friday review needs
to come to me"). It goes to his phone and, once "Scheduled task emails" is on in
his Claude settings, his inbox. So the reply itself must carry the week, never
"see the pull request". Open it with one line on what parents told us (how many
answered, the reasons and what we will change, or "nobody answered this week"),
then the three lines.

This is a scheduled run with nobody to answer, so skip the session start
alert's questions.

## 7. Build one task as a draft pull request

Justin, 30 November 2026: "yes to draft PRs". After the hand over (section 6), and
only if the run was saved to GitHub, build one task:

1. Pick Claude's top open task: owner claude, size small, priority 1 first,
   then the oldest due date. Skip any task that needs a migration, touches
   payments or Stripe, rewrites a lesson or a script in the scripts table, or
   is outward copy (a post, an email, a page's marketing words). If none is
   left, say "No small task to build this week" and stop here.
2. Check it is not claimed: no `origin/claude/*` branch from the last seven
   days names the task id (`git for-each-ref` as in section 2).
3. From a fresh `origin/main`, create `claude/board-fix-<task id>`. Build the
   smallest change that does the task. Follow CLAUDE.md and review.md, run the
   guards and tests for what you touched and `npx tsc --noEmit -p .` when you
   touched TypeScript.
4. Commit and push the way section 1 says (message in a file, each git command
   its own call), adding only the files you changed, by name.
5. If a pull request tool is in the session, open a DRAFT pull request whose
   title starts with the task id and whose body says what changed and how it
   was checked. If not, give the branch name. A merge that names the task id
   closes it at the next run (`close-merged`).
6. Never merge, never mark it ready for review, never more than one a run. If
   a check fails and you cannot fix it in the run, leave the draft and say so.
