-- The health board keeps every job's last run, however long ago it was.
--
-- prune_cron_runs (migration 130) deletes every heartbeat older than ninety
-- days. Three jobs run less often than that: legal-watch is quarterly, and
-- digi-quality and digi-rule-test are twice a year. Their only row was deleted
-- before their next run was due, so the board read them as "never ran" and
-- could never call them overdue. A dead quarterly job and a healthy one looked
-- the same. Found by the daily sweep on 1 January 2027, when the 3 October
-- slot for legal-watch passed out of the window.
--
-- The ninety days stay. The one change is that the newest row for each job is
-- never deleted, which is at most one old row per job.
--
-- Needs migration 130. Safe to run twice. It replaces one function, touches no
-- rows, and nothing in the code has to change before or after it. The grants
-- from migration 275 (service_role only) survive create or replace.

create or replace function public.prune_cron_runs() returns void
language sql
security definer
set search_path = public
as $$
  delete from cron_runs old
  where old.started_at < now() - interval '90 days'
    and exists (
      select 1 from cron_runs newer
      where newer.job = old.job
        and newer.started_at > old.started_at
    );
$$;
