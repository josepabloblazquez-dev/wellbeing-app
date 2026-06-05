# First prompt for Claude Code

You are helping build The Wellbeing App, a wellbeing assessment MVP for charities and nonprofit organisations.

Please read the attached project materials before coding:

- `claude_code_master_brief_2026-06-05.md`
- `wellbeing-mockup-v2.zip`
- `lovable_prompt_mvp.txt`
- the planning docs under `docs-src/`
- the HTML mockups/prototypes if included

Goal:

Create or evolve a real codebase for a testable MVP. Do not make a marketing-only landing page. Build the product vertical slice in small, reviewable steps.

Important context:

- There is an existing Lovable prototype at `https://preview--charity-well-pulse.lovable.app/`.
- Lovable is useful as reference, but the current build should be controlled in code.
- A previous Lovable attempt to add app shell/routes/demo data caused an SSR blank-screen error. Avoid direct browser-only APIs during SSR/render.

First task:

1. Inspect the repo/project structure.
2. Identify the framework and routing approach.
3. Start the dev server and confirm the app runs.
4. Do not make broad changes yet.
5. Propose a short implementation plan for the MVP vertical slice.
6. Then implement only Step 1 of that plan: a stable authenticated app shell and route map for the product screens.

Step 1 requirements:

- Keep public routes working.
- Add or confirm app routes for:
  - `/admin` or `/app/dashboard`
  - `/reviews`
  - `/reviews/new`
  - `/users`
  - `/users/invite`
  - `/question-sets`
  - `/user-dashboard`
  - `/user-review`
  - `/reports`
  - `/settings`
  - `/superadmin`
- Add a compact authenticated app shell using the Claude mockup direction:
  - left sidebar
  - calm purple/green accents
  - restrained white/grey surfaces
  - serif headings and clean sans-serif body
  - metric/status/dashboard-friendly components
- Use placeholder content where needed, but routes must render without 404s or blank screens.

Constraints:

- Do not implement the whole product in one pass.
- Do not redesign public pages unless required.
- Do not add payment/billing.
- Do not add real email delivery yet.
- Do not require Supabase in the first pass unless already configured.
- Do not read `window`, `document`, or `localStorage` during SSR/module initialization.

Verification:

- Run the dev server.
- Visit the public home route and the new app routes.
- Confirm no blank screen and no route-level errors.
- Report exactly what changed and what remains.

After this first step is stable, we will iterate:

1. Seed data and demo role state.
2. Standard user question set flow.
3. Organisation admin dashboard/reviews/users.
4. Reports/privacy threshold/CSV export.
5. DSC superadmin.
6. QA and deployment.
