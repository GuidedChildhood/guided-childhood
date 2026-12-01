-- Guided Childhood: Migration 419
-- The free Requirement checker for schools, Phase 1 (the MVP).
-- Plan: plans/week-of-2026-11-30-requirement-checker-plan.md
-- Spec: plans/week-of-2026-11-30-requirement-checker-spec.md (sections 4.1 to 4.3)
--
-- WHAT IT IS. A school finds itself on schools.guidedchildhood.com/check and
-- gets a plain checklist of what it must have in place for online safety,
-- RSHE, phones, filtering and monitoring, what Ofsted looks at, and what is
-- coming next, each line with its status, its date and the primary source.
-- Beside it, the school's own latest Ofsted inspection, in Ofsted's own words.
--
-- FOUR KINDS OF TABLE.
--   school_directory, ofsted_inspections  public data (Ofsted MI, OGL), loaded
--                                         by scripts/schools-data/import-ofsted-mi.mjs
--   requirements, requirement_versions    the register, loaded by
--                                         scripts/schools-data/import-requirements.mjs;
--                                         after that the database is the source
--                                         of truth (Phase 2 adds the one approval
--                                         function that may change it)
--   checker_requests                      the letterbox: the schools app inserts,
--                                         the parent app's invoice-requests cron
--                                         empties it (PDF, confirm email)
--   rules_subscribers                     double opt in for the rule change digest;
--                                         written only by the parent app
--
-- WHO MAY READ IT. Nobody but the service role. RLS is on everywhere with no
-- anon or authenticated policy, and anon and authenticated hold no grant, the
-- shape migration 274 settled for the curriculum. The schools app reads through
-- schools/lib/supabase/server-db.ts on the server with explicit column lists;
-- the wiring check (section 7a) holds it to inserting into checker_requests and
-- never touching rules_subscribers. Even the public directory is not readable
-- from the API directly: search goes through the page, which caps results at
-- twenty, so nobody can pull the whole list in one call (spec risk 10).
--
-- NEVER STORED. Headteacher names or any personal GIAS field. No IP address on
-- a request. No pupil data anywhere.
--
-- Supabase editor rules: idempotent, flat statements. Safe to re-run.

create extension if not exists pg_trgm with schema extensions;

-- ── 4.1 School data ─────────────────────────────────────────────────

create table if not exists schools.school_directory (
  urn                 int         primary key,
  name                text        not null,
  la_code             text,
  la_name             text        not null,
  phase               text,
  establishment_type  text,
  type_group          text,
  has_sixth_form      boolean,
  statutory_low_age   int,
  statutory_high_age  int,
  postcode            text,
  postcode_compact    text,
  town                text,
  pupils              int,
  trust_uid           text,
  trust_name          text,
  is_open             boolean     not null default true,
  gias_date           date,
  updated_at          timestamptz not null default now()
);

-- Names are searched without punctuation, so "st marys" finds St Mary's.
create index if not exists school_directory_name_trgm
  on schools.school_directory using gin ((regexp_replace(lower(name), '[^a-z0-9 ]', '', 'g')) extensions.gin_trgm_ops);
create index if not exists school_directory_postcode_compact
  on schools.school_directory (postcode_compact text_pattern_ops);

create table if not exists schools.ofsted_inspections (
  urn                     int         not null,
  inspection_number       text        not null,
  framework               text        not null check (framework in ('report_card', 'previous')),
  -- 'graded' or 'ungraded' for the previous framework; null for a report card.
  previous_kind           text        check (previous_kind in ('graded', 'ungraded')),
  inspection_type         text,
  inspection_start        date,
  publication_date        date,
  category_of_concern     text,
  -- The report card evaluation areas, in Ofsted's order and Ofsted's words:
  -- [{ "area": "Safeguarding standards", "outcome": "Met" }, ...]. Empty for
  -- the previous framework, whose single word grade is never shown (Justin,
  -- decision 1, 1 December 2026), so it is never stored either.
  areas                   jsonb       not null default '[]'::jsonb,
  relates_to_current_urn  boolean,
  urn_at_inspection       int,
  report_url              text,
  source_file_url         text,
  source_published        date,
  imported_at             timestamptz not null default now(),
  primary key (urn, inspection_number)
);

create index if not exists ofsted_inspections_urn on schools.ofsted_inspections (urn);

-- The latest inspection per school. A report card always wins over an older
-- previous framework inspection; otherwise the later start date wins.
create or replace view schools.school_latest_inspection
with (security_invoker = true) as
select distinct on (urn) *
from schools.ofsted_inspections
order by urn, (framework = 'report_card') desc, inspection_start desc nulls last;

-- Postcode prefix first, then a trigram name match, open schools only, never
-- more than twenty. Region is whatever the directory holds: the importer loads
-- only the launch LAs (config/schools-checker.json).
create or replace function schools.search_schools(q text, lim int default 20)
returns table (urn int, name text, la_name text, phase text, town text, postcode text)
language sql stable
set search_path = schools, extensions, public
as $$
  with input as (
    select regexp_replace(lower(trim(coalesce(q, ''))), '[^a-z0-9 ]', '', 'g') as term,
           upper(regexp_replace(coalesce(q, ''), '\s', '', 'g')) as pc,
           least(greatest(coalesce(lim, 20), 1), 20) as n
  ),
  scored as (
    select d.*, regexp_replace(lower(d.name), '[^a-z0-9 ]', '', 'g') as norm,
           (i.pc ~ '^[A-Z]{1,2}[0-9]' and d.postcode_compact like i.pc || '%') as pc_hit,
           i.term
    from schools.school_directory d, input i
    where d.is_open and length(i.term) >= 3
  )
  select s.urn, s.name, s.la_name, s.phase, s.town, s.postcode
  from scored s
  where s.pc_hit or s.norm like '%' || s.term || '%' or s.term <% s.norm
  order by s.pc_hit desc, (s.norm like s.term || '%') desc, (s.norm like '%' || s.term || '%') desc,
           word_similarity(s.term, s.norm) desc, s.name
  limit (select n from input);
$$;

-- ── 4.2 The register ────────────────────────────────────────────────

create table if not exists schools.requirements (
  id                 text        primary key,
  topic              text        not null check (topic in ('online_safety', 'rshe', 'phones', 'filtering_monitoring', 'ofsted', 'u16_ban', 'other')),
  requirement        text        not null,
  -- Tokens for the applies_to engine (shared/schools-checker.ts), plus the
  -- source's own words for who it applies to, which the card shows.
  applies_to         text[]      not null default '{all}',
  applies_to_note    text,
  -- 'inspection_framework' joins the spec's list: what Ofsted says inspectors
  -- look at is neither law nor guidance, and calling it either would overstate.
  status             text        not null check (status in ('in_force', 'in_force_from', 'statutory_guidance', 'non_statutory', 'inspection_framework', 'announced_not_law', 'consultation', 'withdrawn')),
  -- The research register's own status word, kept as written.
  source_status      text,
  effective_date     date,
  effective_note     text,
  ofsted_looks_at    text,
  evidence_to_show   text,
  source_title       text        not null,
  source_url         text        not null check (source_url like 'https://%'),
  last_checked       date,
  last_verified      date,
  confidence         text        check (confidence in ('high', 'medium', 'low')),
  notes              text,
  public             boolean     not null default false,
  sort_order         int         not null default 0,
  version            int         not null default 1,
  updated_at         timestamptz not null default now()
);

create table if not exists schools.requirement_versions (
  id              bigint      generated always as identity primary key,
  requirement_id  text        not null references schools.requirements (id),
  version         int         not null,
  snapshot        jsonb       not null,
  change_source   text        not null,
  proposal_id     uuid,
  changed_at      timestamptz not null default now(),
  unique (requirement_id, version)
);

-- ── 4.3 Capture and subscription ────────────────────────────────────

create table if not exists schools.checker_requests (
  id                    uuid        primary key default gen_random_uuid(),
  created_at            timestamptz not null default now(),
  -- 'checklist': email me this school's checklist (a PDF goes back).
  -- 'area_waitlist': a school outside the launch region asking to hear when
  -- its area is in; no PDF, Justin gets the note and the one reply is his.
  kind                  text        not null default 'checklist' check (kind in ('checklist', 'area_waitlist')),
  urn                   int,
  school_name           text        not null,
  email                 text        not null,
  role                  text,
  wants_updates         boolean     not null default false,
  consent_text_version  text,
  source_note           text,
  pdf_sent_at           timestamptz,
  confirm_sent_at       timestamptz,
  notified_at           timestamptz,
  error                 text
);

create index if not exists checker_requests_pending
  on schools.checker_requests (created_at) where notified_at is null;

create table if not exists schools.rules_subscribers (
  id               uuid        primary key default gen_random_uuid(),
  email            text        not null,
  audience         text        not null default 'school' check (audience in ('school', 'parent')),
  urn              int,
  topics           text[],
  status           text        not null default 'pending' check (status in ('pending', 'active', 'unsubscribed')),
  consent_text     text,
  consent_at       timestamptz,
  confirmed_at     timestamptz,
  unsubscribed_at  timestamptz,
  last_sent_at     timestamptz,
  source           text,
  created_at       timestamptz not null default now()
);

create unique index if not exists rules_subscribers_email_audience
  on schools.rules_subscribers (lower(email), audience);

-- ── Locks ───────────────────────────────────────────────────────────

alter table schools.school_directory     enable row level security;
alter table schools.ofsted_inspections   enable row level security;
alter table schools.requirements         enable row level security;
alter table schools.requirement_versions enable row level security;
alter table schools.checker_requests     enable row level security;
alter table schools.rules_subscribers    enable row level security;

revoke all on schools.school_directory     from anon, authenticated;
revoke all on schools.ofsted_inspections   from anon, authenticated;
revoke all on schools.school_latest_inspection from anon, authenticated;
revoke all on schools.requirements         from anon, authenticated;
revoke all on schools.requirement_versions from anon, authenticated;
revoke all on schools.checker_requests     from anon, authenticated;
revoke all on schools.rules_subscribers    from anon, authenticated;
revoke all on function schools.search_schools(text, int) from public, anon, authenticated;

grant select, insert, update, delete on schools.school_directory     to service_role;
grant select, insert, update, delete on schools.ofsted_inspections   to service_role;
grant select on schools.school_latest_inspection to service_role;
grant select, insert, update, delete on schools.requirements         to service_role;
grant select, insert, update, delete on schools.requirement_versions to service_role;
grant select, insert, update, delete on schools.checker_requests     to service_role;
grant select, insert, update, delete on schools.rules_subscribers    to service_role;
grant execute on function schools.search_schools(text, int) to service_role;
