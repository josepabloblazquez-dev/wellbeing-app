# The Wellbeing App (MVP)

A wellbeing assessment platform for charities and nonprofits, built as a React + TypeScript single-page app. It reproduces the Claude Design reference (the `OPEN-ME.html` demo) on a real, controlled codebase, using local sample data, with a data model structured to move to Supabase later.

Stack: React 18, TypeScript, Vite, React Router. No SSR (this avoids the blank-screen class of error from the earlier Lovable attempt).

Brand: DSC / Governance App colourway (navy indigo, sky, warm orange, slate), Gotham brand font with Fraunces as the serif companion, modest rounding, score bands (Strong / Steady / Needs attention / Priority).

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts: `npm run typecheck`, `npm run build`, `npm run preview`.

Note: if a partial `node_modules` folder is present from an earlier session, delete it first, then run `npm install`.

## Trying the four contexts

A "Preview" bar at the top lets you jump between contexts (the same demo mechanism as the reference):

- Public: home, how it works, help and support.
- Org admin (Riverside Mind): dashboard, reviews, people, results, settings.
- Standard user (Tom Selby): the questionnaire flow.
- DSC superadmin: cross-organisation management.

The Spring 2026 review has 23 of 28 completed, so the admin dashboard and reports are above the five-response privacy threshold and show full analytics. The answering screen is interactive, and the CSV export on the Results page downloads a real aggregate file.

## Key behaviours

One question at a time on a 0 to 10 scale, plus/minus and slider, progress, save and continue, final submit, optional anonymous comment per area. Org admins see aggregate analytics only (average, high, low, range, trend vs previous, vs benchmark). Detailed results stay hidden until five people complete a review. Aggregate-only CSV export, never individual responses. DSC superadmin manages organisations, people, reviews, question sets and the shared question library.

## Structure

```
public/                 Gotham fonts, DSC logos, people artwork
src/
  index.css             Full DSC design system (tokens, components)
  ui.tsx                Primitives: Icon, Button, Badge, Field, Notice,
                        Stat, ScoreBar, Progress, Avatar, Delta, Modal
  toast.tsx             Toast notifications
  art.tsx               People artwork + the "how it works" flow illustration
  nav.tsx               TopNav, Footer, preview bar, routing helpers
  data.ts               Sample data (Riverside Mind, 8 question sets, results)
  lib/report.ts         Aggregate-only CSV export
  types.ts              Normalised, Supabase-ready data model (the contract)
  screens/              Public, Auth, Admin, User, Reports, SuperAdmin
  App.tsx               Routes + shell
```

Files outside the list above (under `src/pages`, `src/store`, `src/components`, plus `src/lib/analytics.ts`, `src/lib/csv.ts`, `src/data/seed.ts`) are stubs left over from the first scaffold and can be ignored or deleted.

## Moving to Supabase later

`types.ts` field names mirror the planned `wba_*` tables, so each interface maps to a table. Replace the in-memory sample data with Supabase queries, and enforce the privacy rules (aggregate-only for admins, full data for DSC) with Row Level Security. All admin analytics are derived from aggregates, never from individual rows.
