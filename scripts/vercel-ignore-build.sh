#!/bin/sh
# Vercel's "Ignored Build Step" for the root app (vercel.json ignoreCommand).
# Exit 0 skips the build; any other exit builds. It lives here because Vercel
# caps ignoreCommand at 256 characters, and the rules below are longer.
#
# 1. A preview of a claude/ branch never builds (Justin, 11 December 2026, to
#    cut the build bill). Production on main and previews of any other branch
#    carry on to rule 2. If VERCEL_ENV is missing this does not match, so a
#    missing variable can never skip a build.
case "$VERCEL_ENV:$VERCEL_GIT_COMMIT_REF" in
  preview:claude/*)
    echo "Skipping: preview of a claude/ branch"
    exit 0
    ;;
esac

# 2. Skip when the push changes nothing the app reads. The app imports nothing
#    from these folders (checked 11 December 2026); content/ and publishing/
#    ARE read, so they still build. Keep this list in step with paths-ignore
#    in .github/workflows/typecheck.yml. git diff exits 0 when nothing else
#    changed (skip), 1 when something did (build), and 128 on any git error
#    such as a missing parent (build), so an error can never skip a deploy.
git diff --quiet HEAD^ HEAD -- . \
  ':(exclude)plans' ':(exclude)docs' ':(exclude)research' ':(exclude)videos' \
  ':(exclude)design-refs' ':(exclude)brand' ':(exclude)digi-squad' \
  ':(exclude).claude' ':(exclude,glob)*.md'
