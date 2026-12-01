# Requirement checker and rules watch: specification

Guided Childhood Schools. Drafted 30 November 2026. Status: for Justin's approval before build.
Repo conventions read from origin/main: CLAUDE.md, review.md, plans/decisions.md, the schools app (`schools/`), `scripts/wiring-check.mjs`, the existing watch crons (`legal-watch`, `platform-watch`, `knowledge-refresh`), the schools letterbox (`schools.invoice_requests` plus `app/api/cron/invoice-requests`) and migration 396 (marketing consent).

Before building, copy this into the repo as `plans/week-of-2026-11-30-requirement-checker-plan.md`, as CLAUDE.md asks. Re-check migration numbers at claim time (at drafting, 410 was highest on main and 411, 412 were claimed by open PRs).

## Summary

- **The checker** lives in the schools app (`schools/`) as new open paths `/check` (search) and `/check/[urn]`, server components reading through `schools/lib/supabase/server-db.ts`.
- **Email capture** uses the existing letterbox: a form inserts a row into a new `schools.checker_requests` table and nothing else. The schools app may not send email or call AI (`scripts/wiring-check.mjs` rule 7). The parent app's `invoice-requests` cron picks the row up, builds the PDF with pdf-lib, sends it as a transactional email, then runs double opt in for updates.
- **Consent** follows migration 396: unticked box; the PDF is sent whether or not it is ticked.
- **Ofsted data** is neutral: only the school's own record, in Ofsted's own words; no ranking, colour or old grades. School pages are noindexed.
- **The rules watch** fetches GOV.UK, legislation.gov.uk and Ofcom in plain code (no AI), snapshots and diffs them, and creates detections. AI only triages, summarises and drafts proposals; code checks every quote, URL and date against the fetched text.
- **Approval:** nothing goes live until Justin approves on a founder page. One Postgres function is the only writer to the live register. Approved changes reach schools by email and parents as app cards (reusing `ai_updates`).
- **School data:** monthly Ofsted MI cron and weekly GIAS GitHub Action.
- **Phases:** MVP in 5 days; deterministic watch in week 2; AI and notifications in week 3.

## 0. What this is

1. **The free Requirement checker.** A school finds itself and gets a plain checklist of what it must have in place: online safety, RSHE, phones, filtering and monitoring, Ofsted and the coming under 16 ban. Each item has its date, status, what to have ready, and the source. The school also sees its own latest Ofsted report card, stated neutrally.
2. **The rules watch.** Official sources are watched daily. A change becomes a drafted proposal; Justin approves it; only then does the register change and subscribed schools and parents hear about it.

Both serve the promise "every claim with a proof path": every checklist line links to the primary source and shows when it was last checked.

## 1. Principles carried from the repo

- **Product boundary (wiring check rule 7).** The schools app never sends email, calls a model, takes payment or reads a session. Checker pages live in `schools/`; email, PDF, AI and crons live in the parent app.
- **Letterbox pattern.** A schools form only inserts a row; a parent app cron empties it. Extend `invoice-requests` rather than adding a second job.
- **A human gate, always.** Same rule as `ai_updates`, `legal_watch_items` and the knowledge bank: AI files drafts, only Justin's click publishes.
- **Evidence or silence.** Every row has a primary source URL; a row with no source is dropped; AI quotes are checked in code against fetched text.
- **The model is config.** `RULES_WATCH_MODEL ?? AI_UPDATE_MODEL ?? DIGI_MODEL`, with the existing `callModel` fallback in `lib/ai-updates/draft.ts`.
- **No dashes in copy.** Checker design tokens, Nunito plus IBM Plex Mono, chunky buttons; run `npm run design-tells`; pull Mobbin references before UI work.
- **verified-facts.md is the copy floor.** Its "claims not to make" become a guard: never "downgraded"; never "March" for the ban; never "law" for the ban until regulations are made; never name a school's grades in marketing.

## 2. User flows

### 2.1 School: find, read, keep (MVP)
1. **Landing** `schools.guidedchildhood.com/check`: headline "What your school needs in place for online safety, and where it says so." One search box: "School name or postcode". MVP region: North Somerset, Bristol, Bath and North East Somerset, Somerset, South Gloucestershire. Outside the region: "We are starting in the South West. Leave your email and we will tell you when your area is in."
2. **Results:** up to 20 matches (name, town, phase, first half of postcode). Never grades on the results list.
3. **Checklist page** `/check/[urn]`, top to bottom:
   - **Your school:** name, URN, phase, LA, pupils, trust (GIAS).
   - **Your latest Ofsted inspection:** neutral, see 2.3.
   - **What needs to be in place**, grouped: Safeguarding and online safety; RSHE; Phones; Filtering and monitoring; Ofsted; Coming next (under 16 ban). Each item card: requirement in plain words; status chip ("In force", "In force from 1 September 2026", "Announced, not yet law"); date; what Ofsted looks at; what to have ready; source link; "Checked on" (automated) and "Reviewed by Justin Phillips on" (human).
   - **How Guided Childhood helps:** only where a mapping exists, always computed (RSHE reads from `RSHE_2026_COUNTS`, as `/hub/rshe-mapping` does).
   - **Self ticks** ("We have this", "Working on it", "Not yet"), stored only in the browser (YourSchool localStorage pattern).
   - **Actions:** Print (existing PrintButton and print CSS); Email me the checklist (2.2); Start the free pilot (`/pilot?from=checker&school=<name>`, reusing `pilot-prefill.ts` and the pilot letterbox).
   - **Footer:** "A guide to the official sources, not legal advice."; OGL attribution; "Spotted something wrong? Tell us" (mailto hello@).
4. **Changes log** `/check/changes`: public, indexable list of approved register changes (date, what changed, source, items touched); no school data.

### 2.2 Email capture (lead magnet)
- Fields: work email (required); role (optional: headteacher, DSL, PSHE or RSHE lead, computing lead, governor, other); one unticked box "Also tell me when one of these rules changes. About once a month at most. Stop any time."; button "Email me the checklist"; privacy link.
- Flow: server action inserts into `schools.checker_requests`; page says "On its way. Check your inbox in a few minutes."; within 15 minutes the parent app `invoice-requests` cron builds and sends the PDF (whether or not ticked); if ticked, sends a separate confirm email (double opt in); on confirm, adds to the Mailchimp schools audience with tag "Requirement checker updates" (`lib/email/mailchimp-schools.ts`); Justin gets one daily note of checker requests.

### 2.3 Ofsted panel rules (neutral, never ranked)
- **Report card framework** (from 10 Nov 2025): date, inspection type, each evaluation area in Ofsted's own order and words (Safeguarding standards Met/Not met; Inclusion; Curriculum and teaching; etc.); category of concern only if recorded, in Ofsted's words; report link. Caveat: "These are Ofsted's own words from its published data, updated monthly. Ofsted does not compare report cards with the old grades, and neither do we."
- **Previous framework only:** "Last inspected on <date>, <type>, under the previous framework. Read the report." Recommended: do not show the old single word grade (decision 1).
- **Predecessor URN:** "This inspection was of the school before it became an academy."
- **Never shown:** other schools, area averages, rank, "at risk" wording, red/amber/green, any link between grade and sales line.
- **Out of search and marketing:** `/check/[urn]` is `noindex`, not in `sitemap.ts`, never used in marketing, emails or posts.
- **"Data as of"** the MI file publication date.

### 2.4 Licensed or pilot school, inside the product
- `/hub/rules` (school code gated): register filtered by phase; "Changed since you last looked" badge (localStorage); mapped lessons with "Teach this" links; "What to show Ofsted" linking to `/hub/progress/export`, the RSHE mapping and DSL crosswalk.
- `/hub/coverage` and `/hub/rshe-mapping` gain "Rules last checked on <date>".

### 2.5 Parents: what and when a child should know (Phase 4)
- Parent app page by age: what the rules say (minimum age 13 for social media, taught in primary RSHE; phone free schools from Sept 2026; under 16 ban status read from the `social_media_law` flag and register row, never hardcoded, see docs/11) and what school teaches when (from `CURRICULUM` year bands via `shared/stage-map.ts`).
- Approved parent-audience changes become `ai_updates` family cards.
- A proposal changing the ban's status creates a task "Consider switching NEXT_PUBLIC_SOCIAL_MEDIA_LAW"; it never flips the flag itself.

### 2.6 Justin: review and approve (Phases 2 and 3)
1. Daily email only when there is something to review, linking to `/dashboard/admin/rules` (never approves from email).
2. Each proposal shows: source and deterministic diff with GOV.UK change note; AI summary; affected rows; editable proposed field edits each with supporting quote and a "found in source" tick; proposed lesson mapping changes; draft school and parent notes; severity.
3. Buttons: Approve; Edit then approve; Park; Reject (with note); Mute this source for 30 days.
4. On approval, one database function applies the change, bumps the version, writes history. Notifications held until 07:30 next weekday and cancellable.

## 3. Pages and routes

Schools app (`schools/`), added to `OPEN_PATHS` in `schools/lib/access.ts`:

| Route | Kind | Notes |
|---|---|---|
| `/check` | Server component, GET `?q=` | Search; indexable; region note |
| `/check/[urn]` | Server component, `revalidate = 3600` | Checklist plus Ofsted panel; `noindex`; email form (server action `schools/app/check/actions.ts`, letterbox insert only) |
| `/check/changes` | Server component | Public change log; indexable; in sitemap |
| `/check/confirmed`, `/check/stopped` | Static | After confirm and unsubscribe |
| `/hub/rules` | Gated | Register, changes, lesson mapping |

Parent app:

| Route | Purpose |
|---|---|
| `/api/checker/pdf?urn=` | pdf-lib PDF styled like `app/api/magnet/[slug]/pdf`; public (no personal data) |
| `/api/checker/confirm?t=` | HMAC token (`leadUnsubscribeToken` pattern); activates subscriber, Mailchimp tag, redirect |
| `/api/checker/stop?t=` | Unsubscribe; redirect |
| `/dashboard/admin/rules` | Founder only (same gate as `/dashboard/insights`) |
| `/api/admin/rules` | POST approve/edit/reject/park/mute/cancel; founder check; calls `schools.apply_rules_proposal` |
| `/api/cron/rules-watch`, `rules-triage`, `rules-notify`, `ofsted-mi`, `rules-links` | Section 6 |
| `/what-and-when` (Phase 4) | Parent page, 2.5 |

## 4. Data model (Supabase)

RLS on every table below, with **no anon or authenticated policies**; service role only on the server (schools app via `server-db.ts` with explicit column selects; founder page via admin client after founder check). Matches migration 274. Add a wiring check: schools app may insert into `checker_requests`, never select from `rules_subscribers`.

### 4.1 School data (schema `schools`)
- `school_directory`: `urn` int pk, `name`, `la_code`, `la_name`, `phase`, `establishment_type`, `type_group`, `has_sixth_form`, `statutory_low_age`, `statutory_high_age`, `postcode`, `postcode_compact`, `town`, `pupils`, `trust_uid`, `trust_name`, `is_open`, `gias_date`, `updated_at`; `pg_trgm` index on `name`, btree on `postcode_compact`. Never store headteacher names or personal GIAS fields.
- `ofsted_inspections`: pk (`urn`, `inspection_number`); `framework` ('report_card' | 'previous'), `inspection_type`, `inspection_start`, `publication_date`, `category_of_concern`, `areas` jsonb, `relates_to_current_urn`, `report_url`, `source_file_url`, `source_published`, `imported_at`.
- View `school_latest_inspection`: latest row per URN.
- `search_schools(q text, lim int)`: postcode prefix then trigram name match, open schools in region LAs, max 20.

### 4.2 The register (schema `schools`)
- `requirements`: `id` text pk, `topic` (online_safety | rshe | phones | filtering_monitoring | ofsted | u16_ban | other), `requirement`, `applies_to` text[], `status` (in_force | in_force_from | statutory_guidance | non_statutory | announced_not_law | consultation | withdrawn), `effective_date`, `effective_note`, `ofsted_looks_at`, `evidence_to_show`, `source_title`, `source_url`, `last_checked`, `last_verified`, `confidence`, `notes` (internal), `public`, `sort_order`, `version`, `updated_at`. Only `apply_rules_proposal` and the import script write it.
- `requirement_versions`: append only (`requirement_id`, `version`, `snapshot` jsonb, `change_source`, `proposal_id`, `changed_at`).
- `requirement_lessons`: `requirement_id`, `module_id` (must exist in `CURRICULUM`), `rshe_ids` text[] (must exist in `RSHE_2026`), `relation` ('teaches' | 'supports' | 'evidence_for'), `note`, `approved_at`. Stage derived via `stage-map.ts`, never stored.

### 4.3 Capture and subscription (schema `schools`)
- `checker_requests` (letterbox): `id`, `created_at`, `urn`, `school_name`, `email`, `role`, `wants_updates`, `consent_text_version`, `source_note`, `pdf_sent_at`, `confirm_sent_at`, `notified_at`, `error`.
- `rules_subscribers`: `id`, `email` (unique per audience), `audience` ('school' | 'parent'), `urn`, `topics`, `status` ('pending' | 'active' | 'unsubscribed'), `consent_text`, `consent_at`, `confirmed_at`, `unsubscribed_at`, `last_sent_at`, `source`.

### 4.4 `applies_to` engine (deterministic, unit tested)
Tokens `all`, `primary`, `secondary`, `all_through`, `special`, `ap`, `maintained`, `academy`, `free_school`, `independent`, `sixth_form`, `eyfs`, `post16`, mapped from GIAS phase, type group, sixth form and ages. Unknown token: show with "Check whether this applies to your school". MVP: state funded only; independents get a plain note.

### 4.5 Rules watch tables (schema `public`)
- `rules_sources`: `id`, `name`, `kind` (govuk_content | govuk_search | atom | legislation_feed | stats_collection | page_hash | si_api), `url`, `govuk_base_path`, `topics`, `requirement_ids`, `audiences`, `cadence`, `active`, `muted_until`, `etag`, `last_modified`, `content_hash`, `public_updated_at`, `last_fetched_at`, `last_ok_at`, `consecutive_failures`. Seeded from `lib/config/rules-sources.ts`.
- `rules_snapshots`: `source_id`, `fetched_at`, `http_status`, `content_hash`, `public_updated_at`, `change_note`, `storage_path` (private bucket `rules-snapshots`; last two inline).
- `rules_detections`: `id`, `source_id`, `kind` (content_changed | new_item | gone | date_changed), `url`, `title`, `detected_at`, `prev_snapshot_id`, `new_snapshot_id`, `diff_excerpt`, `change_note`, `dedupe_key` unique, `status` (new | irrelevant | relevant | proposed | closed).
- `rules_proposals`: `id`, `detection_ids`, `summary`, `impact` (none | wording | date | status | new_requirement | withdrawn), `severity` (low | normal | urgent), `affected_requirement_ids`, `register_patch` jsonb (requirement_id or "new", field, from, to, quote, quote_url), `lesson_patch`, `school_note`, `parent_note`, `audiences`, `quotes`, `checks`, `model`, `prompt_version`, `status` (pending | approved | edited_approved | rejected | parked), `reviewer_note`, `decided_at`, `published_at`.
- `rules_outbox`: `proposal_id`, `audience` (school_subscribers | parents | hub), `scheduled_for`, `status` (held | sent | cancelled), `sent_count`.
- `schools.apply_rules_proposal(proposal_id uuid, edited jsonb)`: SECURITY DEFINER, `service_role` only; one transaction applies patch, bumps version, writes history, sets `last_verified`, writes lesson changes, queues outbox, and inserts published `ai_updates` rows for parent audiences.

## 5. Import scripts (`scripts/schools-data/`, Node .mjs, `--dry-run` default)
1. `import-gias.mjs`: GIAS all establishment data CSV (OGL); filter open state funded schools in region LAs from `config/schools-checker.json`; upsert `school_directory`; print counts and adds/closes/renames. Local in Phase 1; weekly GitHub Action in Phase 2 (`.github/workflows/schools-directory.yml`, `daily_briefing.yml` pattern).
2. `import-ofsted-report-cards.mjs`: reads `schools-ofsted/data-download/ofsted-report-cards-2025-11-10-to-2026-08-31.csv`; strict header check (fail on missing or unknown columns); normalise `NULL` and dd/mm/yyyy; upsert framework `report_card`.
3. `import-ofsted-mi.mjs`: same validation for the monthly MI file (latest per URN, both frameworks, predecessor flag); shared parser `lib/schools-data/ofsted-mi.ts`. A ready local copy: `schools-ofsted/data-download/mi/MI_latest_inspections_31_October_2026.csv`.
4. `import-requirements.mjs`: reads `schools-ofsted/requirements-register.csv`; validates required fields, known status, ISO dates, https source on allowed hosts (gov.uk, assets.publishing.service.gov.uk, legislation.gov.uk, ofcom.org.uk, ofsted), known `applies_to` tokens, no dashes in public fields; upsert with version bump and history. After first import the database is the source of truth; refuses to overwrite proposal-changed rows without `--force`. Companion `export-requirements.mjs`.
5. `seed-rules-sources.mjs`: from config.
6. Guard `scripts/check-requirements-register.mjs` (npm and CI, beside `check-rshe-coverage.mjs`): `module_id` in `CURRICULUM`; `rshe_id` in `RSHE_2026` and "teaches" requires a FULL verdict; banned claims absent ("downgraded", "March" next to the ban, "law"/"in force" on the u16 row unless status says so); every public row has evidence and a source.

## 6. Scheduled jobs (parent app `vercel.json`, `withHeartbeat`, `CRON_SECRET`, `maxDuration` 300, UTC)

| Job | Schedule | AI? | What it does |
|---|---|---|---|
| `invoice-requests` (extended) | every 15 min | No | Empties `checker_requests`: PDF, transactional email, confirm email, stamp row; daily lead note |
| `/api/cron/rules-watch` | `10 5 * * *` | No | Fetch due sources, normalise, hash, diff, write snapshots and detections; move `last_checked` on clean unchanged sources |
| `/api/cron/rules-triage` | `40 5 * * *` | Yes (Phase 3) | Up to 20 detections: triage, summary, proposal, code checks; one email to Justin if any |
| `/api/cron/rules-notify` | `30 7 * * 1-5` | No | Send due outbox items: school digest via Resend with stop link, Hub flag, parent cards |
| `/api/cron/ofsted-mi` | `30 4 * * *` | No | Check MI collection `public_updated_at` via Content API; only on change, fetch CSV, header check (fail closed, alert), upsert, record "data as of" |
| `/api/cron/rules-links` | `0 6 * * 1` | No | HEAD every register `source_url`; 404 or redirect becomes a `gone` detection |
| GIAS (GitHub Action) | weekly, Sunday | No | `import-gias.mjs` |

Health: a source failing 7 days in a row, or a stopped heartbeat, shows on `/api/cron/health-alert`. Only five new crons. Generic User-Agent "GuidedChildhoodRulesWatch/1.0 (+https://guidedchildhood.com)"; ETag and If-Modified-Since; stay well under GOV.UK rate guidance.

First watched sources (re-verify every URL at build):
- GOV.UK Content API (`https://www.gov.uk/api/content/<base_path>`; `public_updated_at`, `details.change_history`, body, attachments): RSHE statutory guidance; Mobile phones in schools; School inspection toolkit and operating guide; Keeping children safe in education (current); Filtering and monitoring standards; Teaching online safety in schools; Working together to safeguard children; Generative AI in education; Ofsted report card and EIF pages; monthly Ofsted MI collection; the under 16 announcement.
- GOV.UK Search API daily (`/api/search.json`, organisations `department-for-education` and `ofsted`, newest first) with keyword prefilters in code ("online safety", "RSHE", "relationships", "mobile phone", "filtering", "monitoring", "safeguarding", "inspection", "report card", "social media", "artificial intelligence"), then AI triage.
- GOV.UK Atom feeds for Ofsted and DfE as a cross check.
- legislation.gov.uk new UK SI feed filtered by title keywords, plus feeds for the Children's Wellbeing and Schools Act and the Online Safety Act 2023 (detects when ban regulations are made).
- Ofcom children's codes and age assurance pages by page hash (mostly parent audience).
- Phase 4 option: Parliament SI API.

Why not model web search (as `legal-watch` uses): a checklist schools rely on cannot depend on what a model remembers or finds. Detection is deterministic from primary sources; AI only reads what was fetched. Later, move `legal-watch` onto this pipeline.

## 7. Agent design

| # | Step | Who | Guard |
|---|---|---|---|
| 1 | Fetch sources, follow change history, parse feeds | Code | Allowed hosts; ETag; record failures |
| 2 | Normalise (Content API JSON body, strip volatile fields), hash, diff | Code | Ignore whitespace and boilerplate |
| 3 | Dedupe; map detection to register rows | Code | `dedupe_key` unique |
| 4 | Triage new items | AI (small model) | Must quote the relevant line; irrelevant items logged, visible |
| 5 | Summarise change from diff plus change note | AI | Every quote verbatim in new snapshot (code check); dashes stripped |
| 6 | Classify impact and severity; propose field edits and lesson mapping | AI | Every `to` needs a quote; dates must appear in source; URL must be the fetched URL; u16 status never `in_force` unless a legislation.gov.uk SI quote contains "comes into force"; banned claims; lesson ids from `CURRICULUM` only |
| 7 | Draft school and parent notes | AI | House voice; "drafted with AI help from the official text, checked by a person" |
| 8 | Run all checks, store in `checks`; failures mark "needs care" | Code | |
| 9 | **Approve, edit, reject or park** | **Justin** | Founder login; no one click approval from email |
| 10 | Apply patch, version, history, outbox | Code (`apply_rules_proposal`) | Only writer of live rows |
| 11 | Notify; publish change log | Code | Held until 07:30, cancellable; subscribers only; no tracking |

Prompts versioned in `lib/rules-watch/prompts.ts`; JSON via tool use, validated in code. Eval fixtures in `lib/rules-watch/fixtures/` replay the July 2025 RSHE publication, phones guidance becoming statutory (29 Jun 2026), the toolkit v2.0 summary of changes, plus two non changes; `npm run rules-watch:eval` must pass before Phase 3 ships. Max 20 proposals per run; no subscriber personal data to any model.

## 8. Email capture and consent (UK GDPR, PECR, ICO)
- The PDF is a requested transactional email, sent whether or not the box is ticked.
- Rule change emails need consent (Art 6(1)(a)): unticked box, double opt in, versioned consent wording with timestamp, one click stop link, no contact added without confirmation.
- Minimum data: email and optional role; no name; no IP stored.
- Retention: checker request deleted 12 months after last contact; unsubscribed kept only as a suppression hash.
- No tracking: keep Resend tracking off and turn off open and click tracking on the Mailchimp schools audience, or the privacy notice is untrue. Check before launch.
- Update `schools/lib/legal/privacy.ts` section 2 (checker, updates, public data sources). Processor list unchanged (Anthropic sees only public documents).
- Paperwork in `plans/`: a legitimate interests note for pilot follow up; DPIA screening (low risk: staff work emails, no children's data).
- OGL line on every `/check` page and the PDF: "Contains public sector information licensed under the Open Government Licence v3.0."
- Register Guided Digital Childhood Ltd with the ICO (£52 a year) before launch.

## 9. Links to existing products
- Schools product: `requirement_lessons` connects rules to lessons; RSHE via guarded `shared/schools-rshe-2026.ts` ids; `/hub/rules`; "Rules last checked on" on coverage pages; pilot via `/pilot` prefill.
- Parents app: approved parent notes become `ai_updates` cards; "what and when" page from the register plus `CURRICULUM` and `stage-map.ts`; `social_media_law` stays the single switch.
- DiGi (Phase 4): approved register rows feed DiGi knowledge.
- Marketing: `/check` and `/check/changes` are shareable; school pages never. Hook: "Check what your school needs in place", never a named school.

## 10. Build phases
- **Phase 0 (half a day):** plan into `plans/`; draft PR claiming the schools lane and migration numbers; Mobbin references; founder voice review of copy.
- **Phase 1, MVP (5 days, no AI, no monitoring):** Day 1 migrations 4.1 to 4.3 and imports 1, 2, 4 (3 if MI file to hand), load five LAs and register. Day 2 `/check` and `/check/[urn]`, `applies_to` engine with tests, Ofsted panel, print CSS. Day 3 email form, extend `invoice-requests`, PDF route, confirm and stop routes, Mailchimp tag. Day 4 privacy notice, `OPEN_PATHS`, sitemap, `noindex`, register guard, `design-tells`, dash check. Day 5 Playwright screenshots mobile and desktop tapping every button; review.md; deploy; Justin hand checks five local schools against Ofsted.
- **Phase 2 (week 2):** sources config and seed; `rules-watch`, snapshots, detections; founder page with raw diffs (Justin writes proposals by hand); `apply_rules_proposal`; public change log; `ofsted-mi` cron; GIAS Action; `rules-links`.
- **Phase 3 (week 3):** AI triage, summary, proposal with guards and eval fixtures; daily email to Justin; outbox and `rules-notify`; `/hub/rules`; parent cards.
- **Phase 4 (later):** all of England; trust view on `/trusts`; parent "what and when" page; DiGi knowledge; Parliament SI API; move `legal-watch` onto the pipeline.

## 11. Risks and mitigations
1. Wrong statutory requirement: primary source on every row, human approval, separate checked and reviewed dates, "not legal advice", corrections answered within 2 working days.
2. Seen as ranking or shaming schools: rules in 2.3, noindex, no grades in marketing, same pitch for every school.
3. Stale or misleading Ofsted data: "data as of", predecessor note, fail-closed header checks.
4. Noisy diffs: Content API text, ignore volatile fields, mute, severity, one daily digest.
5. AI invents a change: verbatim quote checks, URL allow list, date checks, AI never writes live tables, eval set.
6. Under 16 ban wording: "Announced, not yet law" and "expected spring 2027 (government announcement, 15 June 2026)" until a made SI is detected. Never "March".
7. Privacy notice drift: tracking off, notice updates in the same PR, no personal data to models.
8. Product boundary breach: email and AI stay in the parent app; wiring check enforces it.
9. Vercel limits: five crons, batched steps under 300 seconds, GIAS on GitHub Actions.
10. Search scraping: server side only, at least 3 characters, max 20 results, firewall rate limits, no API route.
11. Sessions colliding: claim migrations in the draft PR, one schools lane, merge the same day.
12. Accessibility: WCAG AA; status never by colour alone.

## 12. Acceptance checks
1. "Backwell" or "BS48" returns the right North Somerset schools in under 1 second; a Leeds postcode shows the South West note.
2. A primary shows no sixth form items; a secondary with a sixth form does. Every item shows status, date or "no fixed date", evidence, working source link, checked and reviewed dates.
3. Ofsted panel matches the CSV for 5 hand checked schools; previous framework schools show date, type and link only; no other school's data; `noindex`; not in sitemap.
4. No copy on `/check`, PDF or emails contains a dash, "downgraded", "March" next to the ban, or "law" for the ban; guards pass.
5. Unticked: PDF within 15 minutes, no subscriber, no Mailchimp call. Ticked: PDF plus confirm; active and tagged only after the click; stop link works in one click.
6. Schools app passes the wiring check: no email, AI or payment imports; only inserts into `checker_requests`.
7. Privacy notice describes checker and updates; tracking off in Resend and Mailchimp.
8. Phase 2: editing a fixture source gives exactly one detection; unchanged gives none and moves `last_checked`; a 404 gives `gone`.
9. Phase 2: approving changes the live row, bumps version, writes history, appears on `/check/changes`, holds notifications until 07:30; cancelling sends nothing.
10. Phase 3: eval fixtures pass; a quote not in the source is marked "needs care"; only `apply_rules_proposal` can write `schools.requirements` (tested with a non service role).
11. A new MI file imports within a day; a changed column set alerts Justin and imports nothing.
12. Screenshots on mobile (375 px) and desktop with every button tapped; console clean.

## 13. Decisions for Justin
1. Show a previous framework school's old single word grade? Recommendation: no; date, type and link only.
2. Launch region: the five LAs, or add Gloucestershire and Wiltshire?
3. Checker at `schools.guidedchildhood.com/check` (recommended, beside the pilot) or `guidedchildhood.com/schools/check`?
4. Update emails: monthly digest only, or also immediate emails for changes marked urgent?
5. Public parent "tell me when the rules change" signup now, or wait until Phase 4?

## Critical files
- `schools/lib/access.ts` (OPEN_PATHS)
- `schools/lib/supabase/server-db.ts` (the only schools client)
- `app/api/cron/invoice-requests/route.ts` (letterbox drain to extend)
- `lib/ai-updates/draft.ts` and `app/api/cron/legal-watch/route.ts` (gate and model patterns)
- `shared/schools-rshe-2026.ts` and `scripts/check-rshe-coverage.mjs` (lesson mapping source of truth)
- `schools/lib/legal/privacy.ts` and `scripts/wiring-check.mjs` (consent and boundary)
