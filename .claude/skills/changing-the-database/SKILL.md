---
name: changing-the-database
description: Add or change a table, column, policy, function or stored content in the Guided Childhood database safely. Use whenever a change needs a migration, Justin says apply it, scripts or lessons need editing in the database, a table is missing, or two sessions want the same number. Claims the number, protects each family's rows, and gets the migration applied before the code that needs it goes live.
---

# Changing the database

The order matters more than the SQL. On 22 December 2026 code merged before its migration and parents' accounts could not be read for about twelve minutes.
**Migration first, then merge. Every time.**

## The job

```
- [ ] Really needs a change. Nothing already holds this
- [ ] Highest number checked on main AND in every open pull request
- [ ] Number claimed in the pull request title
- [ ] File written, safe to run twice, only adds
- [ ] Row security on, and policies tested as two different families
- [ ] Old code still works after it runs
- [ ] Justin says apply it
- [ ] Applied, then read back
- [ ] Code merged
- [ ] migration-gap is clean
```

## Write it

File: `supabase/migrations/<number>_<plain_name>.sql`. Copy the shape of the newest one.

- Start with a comment: what it is for, whether it needs an earlier one, safe to run twice.
- `if not exists`, `drop policy if exists` then `create policy`.
- Every new table: row security on, a policy that ties the row to the signed in parent **and** checks the child is theirs, grants named, `anon` revoked unless it is public on purpose.
- Delete with the family: foreign keys cascade, so deleting an account really deletes.
- A comment on the table saying who tells us this data and why. A new kind of data about a child needs Justin's yes and a privacy page change in the same pull request.
- A function that runs with raised rights sets its `search_path` and checks who is calling.

## Changing something that exists

Never rename or drop in one step. Add the new, write to both, move readers over, wait, then drop in a later migration. Changing many rows starts with a select that
counts them, and keeps the old values. Scripts and lessons are rows too, so the same care applies.

## Apply it

Only on Justin's clear yes for that migration, on the right project. Say in one line what it changes and what happens if it goes wrong.
Then read back: the table, the columns, the policies. Run the security advisors.

If you can't reach the database, give him the exact steps and wait. Mark the pull request "not applied yet" and don't let it merge.

## Check

`node scripts/migration-gap.mjs probe`, run its select, then `report`. It can't see changes that only add or edit rows, so check those by reading them.

## Never

- Reuse a number, or edit a migration that has already run. Write a new one.
- Test with a real family's row, or paste real rows into a pull request.
- Turn row security off to make something work.
- Put the service key anywhere a browser can reach.
