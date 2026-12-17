# Architecture

## Overview

Helmology is a static, multi-page React site built with Vite. Each public page has a root-level HTML entry point, and the same React shell is reused across those entries. This repository does not contain an application API server or database.

## Request and render flow

1. The browser requests a page URL.
2. The hosting layer maps the clean URL to its matching HTML entry point.
3. The entry point loads `src/main.tsx` and provides a `data-page` value on `#root`.
4. `src/main.tsx` passes that page identifier to `src/App.tsx`.
5. `src/App.tsx` renders the shared header, navigation, theme controls, page content and footer.

| Public URL | HTML entry | React page |
| --- | --- | --- |
| `/` | `index.html` | `src/pages/Home.tsx` |
| `/apps` | `apps.html` | `src/pages/Apps.tsx` |
| `/about` | `about.html` | `src/pages/About.tsx` |
| `/disclaimer` | `disclaimer.html` | `src/pages/Disclaimer.tsx` |

The Vercel configuration enables clean URLs and disables trailing slashes. The static `public/404.html` provides recovery links for unknown paths on hosts that honor this convention.

## Shared application catalogue

`src/data/apps.ts` is the source of truth for the directory:

- `apps` contains applications with verified public links and the content rendered on Home and Apps.
- `seriesProjects` contains upcoming projects without public launch links.

Do not duplicate catalogue entries inside page components. Do not add a live URL merely because a deployment name or repository exists; verify the public target first.

Mudhra Converter is intentionally outside the Helmology series catalogue.

## Styling, theme and shared UI

- Tailwind CSS v4 is integrated through the Vite plugin.
- Shared design tokens and global styles live in `src/index.css`.
- Shared navigation, page shell and theme controls are composed in `src/App.tsx`.
- The theme provider supports light, dark and system themes; the selected preference uses the `helmology-theme` storage key.
- Shared dialog/sheet primitives are under `src/components/ui/`.

Prefer existing tokens and components over introducing another styling system.

## SEO and static assets

- Page titles, descriptions, canonical URLs and social metadata live in the HTML entry points.
- `public/robots.txt` points crawlers to the sitemap.
- `public/sitemap.xml` lists indexable pages.
- The Disclaimer is intentionally `noindex` and excluded from the sitemap.
- `public/og-image.png` provides the social preview image. `public/manifest.webmanifest` and `public/favicon.svg` are referenced by every HTML entry point.

When adding or renaming a page, update its HTML entry, page selection, internal links, SEO metadata and sitemap policy as appropriate.

## Build and quality checks

- `npm test` runs the regression suite with Node's built-in test runner.
- `npm run lint` runs the TypeScript compiler without emitting files.
- `npm run check:contrast` runs the theme contrast check.
- `npm run check:links` checks internal routes, catalogue URL formats and SEO asset/policy requirements.
- `npm run build` creates the production site in `dist/`.
- `npm run check:bundle` enforces the configured bundle-size budget.
- GitHub Actions runs the test suite and all five repository checks for pull requests targeting `main` or `build/integration`, and pushes to either branch.

These are repository quality checks, not a separate unit-test suite. The static link check does not prove that external services are healthy or that every interactive browser behavior works.

## Hosting boundary

The repository includes Vercel clean-URL configuration and the project uses Vercel previews for pull-request review. The production apex-domain hosting path must be confirmed from the active hosting configuration before deployment changes are made. Preview success is not proof of production provider ownership or routing.
