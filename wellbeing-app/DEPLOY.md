# Deploying the demo (Level 1)

This publishes the current demo to a public URL so people can click a link and try the look, flow and copy. It is still demo data (Riverside Mind); submissions do not persist and there is no login. That comes in Level 2 (see SUPABASE.md).

The app is a static single-page app: `npm run build` produces a `dist/` folder of plain files. Any static host serves it. The only thing to get right is the SPA fallback, so that deep links like `/app/dashboard` serve `index.html` instead of a 404. The config for that is already in this project (`public/_redirects`, `netlify.toml`, `vercel.json`).

## Before you publish

This is clearly a DSC-branded product. Confirm the conflict-of-interest position with DSC before sharing the URL outside your own team.

## Option A: Netlify (recommended, simplest)

1. Push this `wellbeing-app` folder to a GitHub repository (or drag-and-drop the built `dist` folder at app.netlify.com/drop for a one-off).
2. In Netlify, "Add new site" then "Import from Git", pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`. Netlify reads `netlify.toml` so this is usually detected automatically.
4. Deploy. You get a URL like `your-site.netlify.app`. The redirect rule handles SPA routing.

## Option B: Vercel

1. Push to GitHub, then "Import Project" in Vercel.
2. Framework preset: Vite. Build command `npm run build`, output `dist`. `vercel.json` handles the SPA rewrite.
3. Deploy.

## Option C: Cloudflare Pages

1. Push to GitHub, create a Pages project from the repo.
2. Build command `npm run build`, output directory `dist`. The `public/_redirects` file (copied into `dist`) handles SPA routing.

## Option D: GitHub Pages (more fiddly)

GitHub Pages needs two extra things, so only use it if you must:

- Set a base path. In `vite.config.ts` add `base: '/your-repo-name/'` (project sites are served from a subpath).
- SPA fallback: copy `dist/index.html` to `dist/404.html` after building, because Pages has no redirect rules.

Netlify or Cloudflare avoid both of these.

## Sharing for feedback

Once live, send the URL with a short note: it is an early demo with sample data, you are after reactions to the look, the wording and whether the flow makes sense, not the numbers. The "Preview" bar at the top lets people switch between the public site, an org admin, a standard user and the DSC superadmin view.

## Updating

Every push to the connected branch redeploys automatically (Options A to C). No manual step.
