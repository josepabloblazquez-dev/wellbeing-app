# From demo to real app (Level 2): Supabase plan

This turns the demo into a working app: real accounts, persistent data, and the privacy rules enforced by the database rather than the screen. `schema.sql` in this folder is the starting point. Work in phases so each step is testable.

## What the demo already gives you

The hard design work is done. `src/types.ts` is the normalised data model and the `wba_*` tables in `schema.sql` match it. The UI, the flow, the privacy threshold and the aggregate shape all exist. Level 2 is mostly swapping the in-memory `src/data.ts` for Supabase queries, and adding auth.

## Phase 1: Project and schema

1. Create a free Supabase project (choose a UK / EU region for data residency).
2. Run `schema.sql` in the SQL editor. This creates the tables, RLS policies, the lock trigger, the aggregate function and the 8 question sets.
3. Seed the statements: insert the `STATEMENTS` arrays from `src/data.ts` into `wba_questions`.
4. Add the client library: `npm install @supabase/supabase-js`.
5. Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, and a small `src/lib/supabase.ts` that creates the client. Never commit the keys.

## Phase 2: Auth

1. Replace the demo "Preview" role switch with real auth: register, log in, email verification, password reset (Supabase Auth handles the emails).
2. On login, read the user's memberships to decide context (standard user vs org admin) and which organisation. Superadmin is `profiles.is_superadmin` (set manually for DSC staff).
3. Registration creates the organisation, the profile (the `on_auth_user_created` trigger does the profile row) and an `organisation_admin` membership.

## Phase 3: Replace the data layer

Swap `src/data.ts` reads for queries, screen by screen, keeping the same component props:

- Question sets / questions: `select` from `wba_question_sets` / `wba_questions`.
- User flow: read the user's own responses; `upsert` on save; on final submit set the submission to `submitted` (the trigger then locks the responses).
- Admin dashboard / reports: call the `get_category_results(review_id)` RPC. It returns nothing below five completed users, which is exactly the privacy gate, now enforced server-side. Completion counts come from `wba_question_set_submissions`.
- CSV export: build from the RPC result (same shape as `src/lib/report.ts`).

## Phase 4: Invitations and email

1. Admin invites create a row in `wba_invitations` and send an email with the token link.
2. Supabase Auth covers verification and reset emails. For branded invitation emails, a transactional provider (for example Resend, which has a free tier) called from a Supabase Edge Function works well.
3. The accept-invite screen already exists in the UI; wire it to mark the invitation accepted and create the membership.

## Phase 5: Deploy with the backend

Same hosts as DEPLOY.md, but add the two `VITE_SUPABASE_*` environment variables in the host's settings. Run a closed pilot first: one organisation, a handful of real users.

## Verify the privacy guarantee (do not skip)

The whole product rests on this, so test it explicitly, not just visually:

- Signed in as an org admin, confirm a direct query to `wba_responses` returns zero rows (there is no admin select policy). It must fail to read individual answers even through the raw API.
- Confirm `get_category_results` returns nothing until five users have submitted.
- Confirm that once a set is submitted, trying to update a response raises the lock error.

A short automated test against the API with an admin token is the right place to prove all three.

## Cost and constraints

Supabase has a free tier suitable for a pilot. The main ongoing consideration is transactional email volume if you send many invitations. Nothing here needs paid infrastructure to start. Confirm the DSC conflict-of-interest position before any external pilot.
