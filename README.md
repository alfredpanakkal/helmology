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

### Coming soon

Helm.Almanac, Helm.Distance, Helm.Productivity, Helm.Bond, Helm.Fasting and Helm.NRI are listed as upcoming series projects. They do not have public launch links in the directory yet.

The directory intentionally lists only verified live links. Mudhra Converter is not part of the Helmology series catalogue.

## Site pages

- `/` — overview, live applications and upcoming projects.
- `/apps` — application descriptions, features, technology summaries and availability.
- `/about` — developer background and verified profile/source links.
- `/disclaimer` — maritime safety disclaimer. This page is marked `noindex` and is intentionally omitted from the sitemap.
- Unknown paths — static branded 404 page with links back to Home and Apps.

## Technology

- React 19 and TypeScript
- Vite 8 multi-page build
- Tailwind CSS v4
- Radix UI dialog primitives
- Lucide icons

This is a static, multi-page site. Each public page has its own HTML entry point; the project does not use a client-side router.

## Project structure

```text
.
├── index.html                 # Home entry point
├── apps.html                  # Apps entry point
├── about.html                 # About entry point
├── disclaimer.html            # Disclaimer entry point
├── public/
│   ├── 404.html               # Static not-found page
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── check-links.mjs        # Internal routes and SEO asset checks
├── src/
│   ├── components/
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
├── tsconfig.json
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

Run the same checks used by the repository's website workflow:

```sh
npm run lint        # TypeScript type-check (tsc --noEmit)
npm run check:links # Internal route, catalogue URL and SEO asset checks
npm run build       # Production build into dist/
npm run preview     # Serve the built output locally
```

There is currently no separate unit-test framework or `npm test` script. Do not describe the checks above as unit tests.

## Deployment and previews

- Pull requests use the connected Vercel integration to generate preview deployments when the integration is available and configured.
- The Vercel configuration in `vercel.json` enables clean URLs and disables trailing slashes.
- GitHub Actions runs the TypeScript check, internal-link/SEO check and production build for pull requests targeting `main` and pushes to `main`.
- The production hosting path for the apex domain should be confirmed against the active hosting account before changing deployment settings. A successful PR preview does not, by itself, prove which provider serves production.

Do not change production domains, DNS, deployment settings, secrets or hosting configuration as part of an ordinary code change.

## Project conventions

- Keep the site static and multi-page unless a demonstrated requirement justifies changing the architecture.
- Keep the application catalogue in `src/data/apps.ts`; do not duplicate app metadata in page components.
- Publish an application link only after its public deployment has been checked.
- Preserve the maritime safety disclaimer and its `noindex` status.
- Keep internal navigation links aligned with the HTML entry points and Vercel clean-URL behavior.
- Maintain accessible navigation, visible keyboard focus and touch targets of at least 44px.
- Follow `AGENTS.md` and `CONTRIBUTING.md` for code changes and review.
