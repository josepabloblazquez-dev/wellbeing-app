# The Wellbeing App - Claude Code master brief

Date: 2026-06-05
Owner/context: Jose + DSC
Recommended builder: Claude Code working in a real repo, with Lovable used only as a prototype/reference layer.

## What this project is

The Wellbeing App is a wellbeing assessment platform for charities and nonprofit organisations. It helps an organisation run an anonymous wellbeing review, invite staff/volunteers, collect 0-10 responses across question sets, and view aggregated insights once a privacy threshold has been met.

The product should feel:

- calm, trustworthy, accessible and practical
- operational rather than marketing-heavy
- suitable for repeated admin use by charities/nonprofits
- safe for respondents, with privacy rules visible and enforced

## Current status

There are three useful local sources:

1. Claude/static design reference:
   - `mockups/wellbeing-mockup-v2.zip`
   - This is currently the best visual reference.

2. Existing planning/spec documents:
   - `docs/src/01_MVP_Scope_and_Summary.txt`
   - `docs/src/02_Technical_Blueprint_and_Data_Model.txt`
   - `docs/src/03_Screen_by_Screen_Build_Spec.txt`
   - `docs/src/04_Final_Build_Approach_and_Implementation_Plan.txt`
   - `docs/src/06_Phase_1_Build_Checklist.txt`

3. Lovable prototype:
   - Project name: `Charity Wellbeing Compass`
   - Preview URL: `https://preview--charity-well-pulse.lovable.app/`
   - Current stable preview supports public pages, registration/mock verification, admin dashboard, reports privacy threshold, settings, and user review demo.

Important Lovable note:

On 2026-06-05, we prompted Lovable to evolve the demo toward the full Claude-inspired MVP. It started implementing app shell/routes/demo data but introduced an SSR blank-screen runtime error. Free credits ran out before the fix could be applied. The project was reverted to the last stable demo state. Do not blindly copy the failed Lovable direction; rebuild in controlled steps.

## Product roles

### Standard user

- Completes assigned wellbeing questionnaires.
- Can save progress and continue later.
- Can final-submit answers.
- Submitted answers become locked/read-only.
- Can add optional anonymous comments per question set.
- Cannot see dashboards, analytics, reports, exports, users, or other individual answers.

### Organisation admin

- Registers/manages their organisation.
- Creates reviews.
- Adds/invites users.
- Sees completion progress.
- Sees aggregated organisation-level analytics only.
- Can export aggregate CSV reports.
- Must never see individual user answers.

### DSC superadmin

- Manages all organisations.
- Manages users.
- Manages reviews/submissions.
- Manages question sets and questions.
- Can access global analytics and full response datasets.
- Can export global datasets.

## Privacy rules

- Organisation admins only see aggregated data.
- Minimum privacy threshold: 5 completed users in a review before detailed analytics are shown to organisation admins.
- Below 5 completed users, organisation admins see completion status and a clear privacy message only.
- DSC superadmins can access full response datasets.
- Submitted answers are locked/read-only.

## MVP vertical slice

Build this first before polishing secondary screens:

1. Organisation admin registers an organisation.
2. Admin logs in/continues into admin dashboard.
3. Admin creates a wellbeing review.
4. Admin adds/invites users.
5. Standard user sees active review.
6. Standard user sees question set list.
7. Standard user completes one question set using a 0-10 slider.
8. User can save progress and continue later.
9. User final-submits; answers become read-only.
10. User can add an optional anonymous comment per question set.
11. Admin sees completion progress.
12. Admin sees detailed analytics only once 5+ users completed the review.
13. Admin can export aggregate CSV data.
14. DSC superadmin can manage organisations, users, reviews, question sets and questions.

## Routes to implement

Public:

- `/`
- `/how-it-works`
- `/for-charities`
- `/login`
- `/register-organisation`

App/admin:

- `/app/dashboard` or `/admin`
- `/app/reviews`
- `/app/reviews/new`
- `/app/users`
- `/app/users/invite`
- `/app/question-sets`
- `/app/question-set/:id`
- `/app/reports`
- `/app/profile` or `/settings`
- `/superadmin`

For early testing, it is acceptable to use a client-side demo auth/role switch, but structure the code so it can later map to Supabase auth and RLS.

## Seed question sets

Seed 8 editable question sets:

1. Leadership and culture
2. Workload and capacity
3. Communication
4. Psychological safety
5. Inclusion and belonging
6. Support and development
7. Policies and practice
8. Overall wellbeing

Each question set should have 3-5 placeholder 0-10 statements.

Example statements:

- People in this organisation feel able to ask for help when they need it.
- Workload expectations are realistic and manageable.
- Leaders communicate clearly about priorities.
- People feel respected and included.
- There are clear routes to raise concerns safely.

## Data model shape

Use these entities, even if implemented initially in local mock data:

- organisations
- organisation_memberships
- reviews
- question_sets
- questions
- responses
- question_set_submissions
- comments
- invitations
- users/profiles

Keep all admin analytics derived from aggregate functions, not individual response rows.

## Visual direction

Use `mockups/wellbeing-mockup-v2.zip` as the primary design reference.

Preserve:

- calm purple/green accent system
- white and pale grey surfaces
- serif headings paired with clean sans-serif body copy
- left sidebar for authenticated product screens
- compact operational dashboards
- metric cards and status pills
- tables/filters for admin workflows
- one-question-at-a-time user review screen
- 0-10 slider, progress bar, previous/next, save and close

Avoid:

- generic SaaS hero redesigns inside the app
- nested cards
- excessive marketing sections
- rebuilding everything in one giant change
- reading localStorage/window/document during SSR render

## Engineering approach

Preferred stack:

- React + TypeScript
- Vite or Next/TanStack-style routing, but choose one and keep it simple
- Supabase-ready data model
- local seeded data first if needed
- CSV export client-side for MVP
- Playwright or equivalent smoke tests if practical

Implementation order:

1. Create/recover repo and confirm dev server runs.
2. Add stable app shell and route map.
3. Add seed data/data helpers.
4. Build standard user dashboard/question set/question flow.
5. Build organisation admin dashboard/reviews/users/reports.
6. Add privacy threshold logic and CSV export.
7. Add DSC superadmin.
8. QA desktop/mobile and fix only real blockers.

## Acceptance checks

- Public pages load.
- Registration/demo auth flow works.
- Admin dashboard renders without stale form state.
- Direct app routes do not 404.
- User can save progress and continue.
- User can final-submit and submitted answers become read-only.
- Admin sees privacy gate below 5 completed users.
- Admin sees aggregate analytics at 5+ completed users.
- Admin CSV export does not include individual answers.
- DSC superadmin route renders management surfaces.
- No blank SSR screens.
- No text overflow/overlap on mobile.

## Immediate warning from Lovable attempt

The failed Lovable update likely hit SSR/client-state issues while adding routes/app shell/demo store. In Claude Code, avoid:

- direct localStorage reads during module initialization or server render
- direct window/document access outside guarded effects
- route generation changes without checking imports/exports
- broad redesign plus data model plus route changes in one commit

Use small commits/steps and run the app after each one.
