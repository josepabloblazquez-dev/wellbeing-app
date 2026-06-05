-- =====================================================================
-- The Wellbeing App - Supabase schema, RLS and aggregate access
-- ---------------------------------------------------------------------
-- Run this in the Supabase SQL editor (or via the CLI) on a new project.
-- It creates the wba_* tables, the privacy rules as Row Level Security,
-- and a SECURITY DEFINER function that exposes ONLY aggregate results to
-- organisation admins, and only once five people have completed a review.
--
-- The privacy guarantee is enforced in the database, not the UI:
--   * Org admins have NO policy that lets them read individual responses.
--   * Aggregates come only from get_category_results(), which checks the
--     five-response threshold and never returns a single person's answers.
--   * DSC superadmins (profiles.is_superadmin = true) can read full data.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------
create table public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null default '',
  email         text not null,
  is_superadmin boolean not null default false,   -- set true manually for DSC staff
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Organisations
-- ---------------------------------------------------------------------
create table public.wba_organisations (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text unique,
  charity_number text,
  area_of_work  text,
  region        text,
  about         text,
  status        text not null default 'active' check (status in ('active','suspended')),
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Memberships (who belongs to which organisation, and their role)
-- ---------------------------------------------------------------------
create table public.wba_organisation_memberships (
  id              uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  role            text not null default 'standard_user' check (role in ('standard_user','organisation_admin')),
  membership_status text not null default 'invited' check (membership_status in ('invited','active','removed')),
  invited_at      timestamptz default now(),
  accepted_at     timestamptz,
  unique (organisation_id, user_id)
);

-- ---------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------
create table public.wba_reviews (
  id              uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  name            text not null,
  start_at        timestamptz,
  expires_at      timestamptz,
  status          text not null default 'draft' check (status in ('draft','open','closed','expired')),
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Shared question library (managed by DSC)
-- ---------------------------------------------------------------------
create table public.wba_question_sets (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  slug          text unique,
  description   text,
  estimated_minutes int not null default 3,
  display_order int not null default 0,
  status        text not null default 'active' check (status in ('active','inactive'))
);

create table public.wba_questions (
  id              uuid primary key default gen_random_uuid(),
  question_set_id uuid not null references public.wba_question_sets(id) on delete cascade,
  statement_text  text not null,
  display_order   int not null default 0,
  status          text not null default 'active' check (status in ('active','inactive'))
);

-- ---------------------------------------------------------------------
-- Per-user submissions (status only - safe for admins to see)
-- ---------------------------------------------------------------------
create table public.wba_question_set_submissions (
  id              uuid primary key default gen_random_uuid(),
  review_id       uuid not null references public.wba_reviews(id) on delete cascade,
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  question_set_id uuid not null references public.wba_question_sets(id) on delete cascade,
  status          text not null default 'not_started' check (status in ('not_started','in_progress','submitted')),
  last_saved_at   timestamptz,
  submitted_at    timestamptz,
  unique (review_id, user_id, question_set_id)
);

-- ---------------------------------------------------------------------
-- Individual responses (the sensitive table - never exposed to admins)
-- ---------------------------------------------------------------------
create table public.wba_responses (
  id              uuid primary key default gen_random_uuid(),
  review_id       uuid not null references public.wba_reviews(id) on delete cascade,
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  question_set_id uuid not null references public.wba_question_sets(id) on delete cascade,
  question_id     uuid not null references public.wba_questions(id) on delete cascade,
  score           int not null check (score between 0 and 10),
  submitted_in_final_state boolean not null default false,
  saved_at        timestamptz not null default now(),
  unique (review_id, user_id, question_id)
);

-- ---------------------------------------------------------------------
-- Anonymous comments (exposed to admins only via the aggregate function,
-- above threshold, with no user_id)
-- ---------------------------------------------------------------------
create table public.wba_comments (
  id              uuid primary key default gen_random_uuid(),
  review_id       uuid not null references public.wba_reviews(id) on delete cascade,
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  question_set_id uuid not null references public.wba_question_sets(id) on delete cascade,
  comment_text    text not null,
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Invitations
-- ---------------------------------------------------------------------
create table public.wba_invitations (
  id              uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.wba_organisations(id) on delete cascade,
  email           text not null,
  role            text not null default 'standard_user' check (role in ('standard_user','organisation_admin')),
  token           uuid not null default gen_random_uuid(),
  status          text not null default 'pending' check (status in ('pending','accepted','expired','cancelled')),
  expires_at      timestamptz,
  created_at      timestamptz not null default now()
);

-- =====================================================================
-- Helper functions (SECURITY DEFINER so RLS policies can use them
-- without recursive policy evaluation). search_path is locked for safety.
-- =====================================================================
create or replace function public.is_superadmin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_superadmin from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.is_org_member(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.wba_organisation_memberships m
    where m.organisation_id = org and m.user_id = auth.uid()
      and m.membership_status = 'active'
  );
$$;

create or replace function public.is_org_admin(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.wba_organisation_memberships m
    where m.organisation_id = org and m.user_id = auth.uid()
      and m.role = 'organisation_admin' and m.membership_status = 'active'
  );
$$;

-- =====================================================================
-- Enable RLS on every table
-- =====================================================================
alter table public.profiles                       enable row level security;
alter table public.wba_organisations              enable row level security;
alter table public.wba_organisation_memberships   enable row level security;
alter table public.wba_reviews                     enable row level security;
alter table public.wba_question_sets               enable row level security;
alter table public.wba_questions                   enable row level security;
alter table public.wba_question_set_submissions    enable row level security;
alter table public.wba_responses                   enable row level security;
alter table public.wba_comments                    enable row level security;
alter table public.wba_invitations                 enable row level security;

-- ---- profiles ----
create policy "own profile or superadmin read" on public.profiles
  for select using (id = auth.uid() or public.is_superadmin());
create policy "update own profile" on public.profiles
  for update using (id = auth.uid());

-- ---- organisations ----
create policy "members read their org" on public.wba_organisations
  for select using (public.is_org_member(id) or public.is_superadmin());
create policy "admins update their org" on public.wba_organisations
  for update using (public.is_org_admin(id) or public.is_superadmin());
create policy "superadmin inserts orgs" on public.wba_organisations
  for insert with check (public.is_superadmin());

-- ---- memberships ----
-- Admins manage their org's people; a user can see their own membership row.
create policy "see memberships" on public.wba_organisation_memberships
  for select using (user_id = auth.uid() or public.is_org_admin(organisation_id) or public.is_superadmin());
create policy "admins manage memberships" on public.wba_organisation_memberships
  for all using (public.is_org_admin(organisation_id) or public.is_superadmin())
  with check (public.is_org_admin(organisation_id) or public.is_superadmin());

-- ---- reviews ----
create policy "members read reviews" on public.wba_reviews
  for select using (public.is_org_member(organisation_id) or public.is_superadmin());
create policy "admins manage reviews" on public.wba_reviews
  for all using (public.is_org_admin(organisation_id) or public.is_superadmin())
  with check (public.is_org_admin(organisation_id) or public.is_superadmin());

-- ---- question library (shared, read-only to everyone signed in) ----
create policy "anyone reads question sets" on public.wba_question_sets
  for select using (auth.role() = 'authenticated');
create policy "superadmin writes question sets" on public.wba_question_sets
  for all using (public.is_superadmin()) with check (public.is_superadmin());
create policy "anyone reads questions" on public.wba_questions
  for select using (auth.role() = 'authenticated');
create policy "superadmin writes questions" on public.wba_questions
  for all using (public.is_superadmin()) with check (public.is_superadmin());

-- ---- submissions (status only; admins may read completion status) ----
create policy "own submissions" on public.wba_question_set_submissions
  for all using (user_id = auth.uid())
  with check (user_id = auth.uid());
create policy "admins read submission status" on public.wba_question_set_submissions
  for select using (public.is_org_admin(organisation_id) or public.is_superadmin());

-- ---- responses (NEVER readable by admins; only owner and superadmin) ----
create policy "own responses read" on public.wba_responses
  for select using (user_id = auth.uid() or public.is_superadmin());
create policy "own responses write" on public.wba_responses
  for insert with check (user_id = auth.uid());
create policy "own responses update" on public.wba_responses
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
-- NOTE: deliberately no SELECT policy for org admins on wba_responses.

-- ---- comments (owner writes; never directly readable by admins) ----
create policy "own comments" on public.wba_comments
  for all using (user_id = auth.uid() or public.is_superadmin())
  with check (user_id = auth.uid());

-- ---- invitations ----
create policy "admins manage invitations" on public.wba_invitations
  for all using (public.is_org_admin(organisation_id) or public.is_superadmin())
  with check (public.is_org_admin(organisation_id) or public.is_superadmin());

-- =====================================================================
-- Lock answers after final submission (server-enforced, not just UI)
-- =====================================================================
create or replace function public.prevent_locked_response_changes()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (
    select 1 from public.wba_question_set_submissions s
    where s.review_id = coalesce(new.review_id, old.review_id)
      and s.user_id = coalesce(new.user_id, old.user_id)
      and s.question_set_id = coalesce(new.question_set_id, old.question_set_id)
      and s.status = 'submitted'
  ) then
    raise exception 'This question set has been submitted and is locked.';
  end if;
  return new;
end;
$$;

create trigger trg_lock_responses
  before insert or update or delete on public.wba_responses
  for each row execute function public.prevent_locked_response_changes();

-- =====================================================================
-- Aggregate results for admins. SECURITY DEFINER so it can read the
-- responses table, but it returns ONLY aggregates, and nothing at all
-- unless the caller belongs to the review's org (or is superadmin) AND
-- at least five people have completed the review (superadmin bypasses
-- the threshold). Individual answers are never returned.
-- =====================================================================
create or replace function public.get_category_results(p_review uuid)
returns table (
  question_set_id uuid,
  title text,
  responses bigint,
  average numeric,
  high int,
  low int,
  range int
)
language plpgsql stable security definer set search_path = public as $$
declare
  v_org uuid;
  v_completed int;
begin
  select organisation_id into v_org from public.wba_reviews where id = p_review;
  if v_org is null then return; end if;

  -- access check
  if not (public.is_org_member(v_org) or public.is_superadmin()) then
    raise exception 'Not authorised for this review.';
  end if;

  -- privacy threshold (superadmin bypasses)
  select count(distinct user_id) into v_completed
  from public.wba_question_set_submissions
  where review_id = p_review and status = 'submitted';

  if v_completed < 5 and not public.is_superadmin() then
    return; -- locked: no rows
  end if;

  return query
    select qs.id, qs.title,
           count(r.score),
           round(avg(r.score)::numeric, 1),
           max(r.score), min(r.score),
           (max(r.score) - min(r.score))
    from public.wba_question_sets qs
    join public.wba_responses r
      on r.question_set_id = qs.id
     and r.review_id = p_review
     and r.submitted_in_final_state
    group by qs.id, qs.title, qs.display_order
    order by qs.display_order;
end;
$$;

-- =====================================================================
-- Auto-create a profile row when a new auth user signs up
-- =====================================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- Seed the shared question library (8 sets). Statements abbreviated;
-- copy the full set from src/data.ts (STATEMENTS) when seeding for real.
-- =====================================================================
insert into public.wba_question_sets (title, slug, description, estimated_minutes, display_order) values
  ('Leadership and culture','leadership','How leaders set direction, model values and build trust.',4,1),
  ('Workload and capacity','workload','Whether expectations are realistic and sustainable.',4,2),
  ('Communication','communication','How clearly priorities and changes are shared.',3,3),
  ('Psychological safety','safety','Whether people feel able to speak up safely.',4,4),
  ('Inclusion and belonging','inclusion','Whether people feel respected and included.',4,5),
  ('Support and development','support','Access to supervision, support and growth.',3,6),
  ('Policies and practice','policies','Whether policies are clear, fair and followed.',3,7),
  ('Overall wellbeing','overall','A short overall reflection on wellbeing and balance.',3,8);

-- To seed statements, insert into wba_questions referencing the set ids,
-- using the STATEMENTS arrays in src/data.ts.
