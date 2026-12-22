#!/usr/bin/env bash
# Clears the one merge conflict GitHub keeps reporting that is not really one.
#
# plans/decisions.md is append only, and .gitattributes marks it merge=union so
# a merge keeps both sides. Locally that works. GitHub's own merge ignores the
# union driver, so whenever two sessions add a decision on the same day GitHub
# marks the pull request as conflicted and refuses the merge button, even
# though `git merge` is clean. By 21 December 2026 this had blocked PRs on four
# separate days and been cleared by hand each time. Justin chose to automate
# it.
#
# For each open pull request (or just ONLY_BRANCH), this:
#   1. reproduces GitHub's view by merging main with the union driver off;
#   2. leaves the branch alone unless plans/decisions.md is the ONLY conflict,
#      so a real conflict in code always reaches a person;
#   3. merges main in with the union driver on, then refuses to push unless
#      there are no conflict markers and every decision heading from both
#      sides is still in the log or in plans/decisions-archive;
#   4. pushes a plain fast forward, never a force, so if the branch has moved
#      meanwhile the push is rejected and the next run tries again.
#
# Each pull request is merged with its OWN base, so a PR stacked on another
# PR's branch is handled too (21 December: #2091 sat on #2087's branch and
# went conflicted when this job updated #2087). The merge commit carries
# [skip ci]: GitHub otherwise starts every workflow for the push and then
# blocks them, leaving empty failed and approval required runs on the PR.
# A second pass catches a stacked PR whose base this run just updated.
#
# Run by .github/workflows/decisions-union-merge.yml. DRY_RUN=1 does
# everything except push. REF_PREFIX (default origin/) lets a test point it at
# local branches.
set -uo pipefail

BASE="${BASE:-main}"
REF_PREFIX="${REF_PREFIX-origin/}"
DRY_RUN="${DRY_RUN:-0}"
LOG=plans/decisions.md
ARCHIVE=plans/decisions-archive
ATTR="$(git rev-parse --git-common-dir)/info/attributes"

if [ -e "$ATTR" ]; then
  echo "::warning::$ATTR already exists; not touching it, nothing done"
  exit 0
fi
mkdir -p "$(dirname "$ATTR")"
trap 'rm -f "$ATTR"; git merge --abort >/dev/null 2>&1 || true' EXIT

# Files GitHub would report as conflicted: merge with the union driver off.
github_conflicts() {
  local base_ref="$1"
  printf '%s merge=text\n' "$LOG" > "$ATTR"
  local out=""
  if ! git merge --no-commit --no-ff "$base_ref" >/dev/null 2>&1; then
    out=$(git diff --name-only --diff-filter=U)
  fi
  git merge --abort >/dev/null 2>&1 || true
  rm -f "$ATTR"
  printf '%s' "$out"
}

# Every decision heading in a version of the log must survive the merge, in
# the live log or (if npm run roll-decisions moved it) in the archive.
headings_kept() {
  local from="$1" missing=0 h
  while IFS= read -r h; do
    [ -z "$h" ] && continue
    if ! grep -qxF -- "$h" "$LOG" && ! grep -rqF -- "${h#\#\# }" "$ARCHIVE" 2>/dev/null; then
      echo "    lost: $h"; missing=$((missing + 1))
    fi
  done < <(git show "$from:$LOG" 2>/dev/null | grep '^## ')
  return "$missing"
}

pushed=0
process() {
  local branch="$1" base="$2" ref="${REF_PREFIX}$1" base_ref="${REF_PREFIX}$2"
  if ! git checkout -q --detach "$ref" 2>/dev/null; then
    echo "$branch: could not check out, skipped"; return
  fi
  local c; c=$(github_conflicts "$base_ref")
  if [ -z "$c" ]; then echo "$branch (into $base): no conflict on GitHub"; return; fi
  if [ "$c" != "$LOG" ]; then
    echo "::warning::$branch conflicts beyond the decisions log ($(echo $c)); left for a person"
    return
  fi
  if ! git merge --no-edit -q -m "Merge $base into $branch: clear the decisions log conflict GitHub cannot [skip ci]

GitHub ignores the merge=union driver on $LOG, so it reported this branch as
conflicted although a local merge is clean. Merged by
scripts/decisions-union-merge.sh after checking no decision entry was lost." "$base_ref" >/dev/null 2>&1; then
    git merge --abort >/dev/null 2>&1 || true
    echo "::warning::$branch: merge failed even with the union driver; left for a person"; return
  fi
  if grep -q '^<<<<<<<\|^>>>>>>>' "$LOG"; then
    echo "::warning::$branch: conflict markers left in $LOG; not pushed"; return
  fi
  if ! headings_kept "$base_ref" || ! headings_kept "$ref"; then
    echo "::warning::$branch: a decision entry would be lost; not pushed"; return
  fi
  if [ "$DRY_RUN" = 1 ]; then
    echo "$branch: would push the merge (dry run)"; return
  fi
  if git push -q origin "HEAD:refs/heads/$branch" 2>/dev/null; then
    echo "$branch: decisions log conflict cleared and pushed"; pushed=1
  else
    echo "$branch: push rejected (the branch moved); the next run will retry"
  fi
}

if [ -n "${ONLY_BRANCH:-}" ]; then
  pairs="$ONLY_BRANCH ${ONLY_BASE:-$BASE}"
else
  pairs=$(gh api "repos/${GITHUB_REPOSITORY:-GuidedChildhood/guided-childhood}/pulls?state=open&per_page=100" --paginate \
    --jq '.[] | select(.head.repo.full_name == .base.repo.full_name) | "\(.head.ref) \(.base.ref)"')
fi

# Every branch, explicitly: a CI checkout may hold only the one it was asked for.
for pass in 1 2; do
  [ -n "$REF_PREFIX" ] && git fetch -q origin "+refs/heads/*:refs/remotes/origin/*"
  pushed=0
  while read -r head base; do
    [ -n "$head" ] && process "$head" "$base"
  done <<< "$pairs"
  # A second pass only if this one pushed: it may have moved a stacked PR's base.
  [ "$pushed" = 1 ] && [ -z "${ONLY_BRANCH:-}" ] && [ "$pass" = 1 ] && echo "second pass" || break
done
exit 0
