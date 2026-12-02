# Architecture

## Overview

Helmology is a static, multi-page React site built with Vite. Each public page has a root-level HTML entry point, and the same React shell is reused across those entries. There is no client-side router, API server or application database in this repository.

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

## Styling and theme

- Tailwind CSS v4 is integrated through the Vite plugin.
- Shared design tokens and global styles live in `src/index.css`.
- The shared theme provider supports light, dark and system themes.
- The selected theme is stored under the `helmology-theme` local-storage key.
- The HTML entry points include a small pre-render theme script to avoid a theme flash.

Prefer existing tokens and components over introducing another styling system.

## SEO and static assets

- Page titles, descriptions, canonical URLs and social metadata live in each HTML entry point.
- `public/robots.txt` points crawlers to the sitemap.
- `public/sitemap.xml` lists the indexable Home, Apps and About pages.
- The Disclaimer is intentionally `noindex` and excluded from the sitemap.
- `public/og-image.png` is the shared social preview image.
- `public/manifest.webmanifest` and `public/favicon.svg` provide site metadata and the icon.

When adding or renaming a page, update its HTML entry, page selection, internal links, SEO metadata and the sitemap policy as appropriate.

## Build and quality checks

- `npm run lint` runs the TypeScript compiler without emitting files.
- `npm run check:links` checks known internal routes, application URL formats, canonical/social image metadata, PNG dimensions and sitemap/disclaimer policy.
- `npm run build` creates the production site in `dist/`.
- GitHub Actions runs these checks for pull requests targeting `main` and pushes to `main`.

The link checker is a static source check; it does not prove that external services are healthy or that every interactive browser behavior works.

## Hosting boundary

The repository includes Vercel clean-URL configuration and the project uses Vercel previews for pull-request review. The production apex-domain hosting path must be confirmed from the active hosting configuration before deployment changes are made. Preview success is not proof of production provider ownership or routing.
