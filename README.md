# Helmology

Helmology is the public directory for the Helm series: maritime-first software built by Alfred Panakkal Jose. The site introduces the projects, links to verified live applications, and provides developer and safety information.

**Website:** https://helmology.com  
**Repository:** https://github.com/alfredpanakkal/helmology

## Applications

### Available now

| Application | Purpose | Website |
| --- | --- | --- |
| Helm.Warning | Interactive map of NAVAREA navigational warnings | https://navarea.helmology.com/ |
| Helm.Ports | Searchable world port directory based on NGA Publication 150 | https://ports.helmology.com/ |
| Helm.Almanac | Browser-based nautical almanac, celestial-navigation and compass-error tools | https://almanac.helmology.com/ |
| Helm.Seatime | Voyage records and Indian financial-year day-count planning | https://seatime.helmology.com/ |
| Helm.Pomodoro | Browser-based focus timer and session tracker | https://pomodoro.helmology.com/ |
| Helm.Tools | Seven browser-based bridge calculators for ETA, waypoint timing, speed, interpolation, anchorage swing radius, wind and CPA/TCPA | https://tools.helmology.com/ |

### Coming soon

The directory also lists Helm.Distance, Helm.Productivity, Helm.Bond, Helm.Fasting and Helm.NRI as upcoming series projects. They do not have public launch links in the directory yet.

The directory intentionally lists only verified live links. Mudhra Converter is not part of the Helmology series catalogue.

## Site pages

- `/` — overview, live applications and upcoming projects.
- `/apps` — application descriptions, features, technology summaries and availability.
- `/about` — developer background and profile links.
- `/disclaimer` — maritime safety disclaimer. This page is marked `noindex` and intentionally omitted from the sitemap.
- Unknown paths — static branded 404 page with links back to Home and Apps.

## Technology

- React 19 and TypeScript
- Vite 8 multi-page build
- Tailwind CSS v4
- Radix UI dialog primitives
- Lucide icons

This is a static, multi-page site. Each public page has its own HTML entry point; the project does not use a client-side router or require an SPA fallback.

## Project structure

```text
.
├── index.html                 # Home entry point
├── apps.html                  # Apps entry point
├── about.html                 # About entry point
├── disclaimer.html            # Disclaimer entry point
├── public/
│   ├── 404.html               # Static not-found page
│   ├── assets/                # Static moment scripts
│   ├── favicon.svg            # Icon referenced by every HTML entry point
│   ├── manifest.webmanifest   # Manifest referenced by every HTML entry point
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/                   # Link, contrast and bundle checks
├── src/
│   ├── components/
│   │   ├── InfoSheet.tsx
│   │   ├── WordHighlight.tsx
│   │   └── theme-provider.tsx
│   ├── data/apps.ts           # Live apps and upcoming series catalogue
│   ├── pages/
│   ├── App.tsx                # Shared site shell and page selection
│   ├── index.css
│   └── main.tsx
├── docs/
│   └── architecture.md
├── AGENTS.md
├── CONTRIBUTING.md
├── package.json
└── vite.config.ts
```

## Local development

**Requirements:** Node.js 22 or newer and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Validation

Run the repository's checks before opening a pull request:

```sh
npm test           # Node built-in regression tests
npm run lint          # TypeScript check (tsc --noEmit)
npm run check:contrast
npm run check:links
npm run build         # Production build into dist/
npm run check:bundle  # Bundle-size budget
npm run preview       # Serve the built output locally
```

GitHub Actions runs the Node test suite, TypeScript, contrast, link, production-build and bundle-budget checks for pull requests targeting `main` or `build/integration`, and pushes to either branch.

The regression tests use Node's built-in test runner; no third-party test framework is required.

## Deployment and previews

- Production and preview deployments use Cloudflare Workers static assets, configured in `wrangler.jsonc` to publish `dist/`.
- Cloudflare Workers Builds must run from the repository root (`/`), where `package.json`, Vite configuration and `wrangler.jsonc` are located.
- `vercel.json` is legacy configuration and is not used by the Cloudflare deployment. Clean-URL behavior must be verified against the deployed Cloudflare preview before changing routing.

Do not change production domains, DNS, deployment settings, secrets or hosting configuration as part of an ordinary code change.

## Project conventions

- Keep the site static and multi-page unless a demonstrated requirement justifies changing the architecture.
- Keep the application catalogue in `src/data/apps.ts`; do not duplicate app metadata in page components.
- Publish an application link only after its public deployment has been checked.
- Preserve the maritime safety disclaimer and its `noindex` status.
- Keep internal navigation links aligned with the root-level HTML entry points and Cloudflare static-asset routing.
- Maintain accessible navigation, visible keyboard focus and touch targets of at least 44px.
- Follow `AGENTS.md` and `CONTRIBUTING.md` for code changes and review.
