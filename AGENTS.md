# Agent instructions

These instructions apply to automated agents and contributors working in this repository.

## Project intent

Helmology is a small static directory for the Helm series of maritime-first applications. Preserve the existing multi-page architecture and visual system. The goal is to maintain a fast, accessible and dependable website—not to turn it into a larger platform.

## Before changing code

1. Read the relevant page, shared component, data source and configuration before editing.
2. Reproduce a reported defect or identify the exact requirement that needs the change.
3. Check whether the existing architecture already supports the requirement.
4. State assumptions when repository evidence is incomplete.
5. Keep the change limited to the files required by the task.

## Engineering principles

- Prefer the smallest complete solution. Avoid speculative features, unnecessary dependencies, new abstractions and configuration with no current use.
- Do not refactor unrelated code or reformat untouched files.
- Reuse existing React components, Tailwind tokens, utilities and patterns.
- Keep application content in `src/data/apps.ts`; page components should render the shared catalogue rather than maintain duplicate project lists.
- Do not invent application URLs, availability, technical capabilities, contact details or deployment status.
- Treat external application URLs as publishable only after verifying that the intended public deployment is available.
- Preserve the maritime safety disclaimer and its `noindex` behavior unless the task explicitly requests a reviewed change.
- Do not add analytics, tracking, secrets, credentials or personal contact details without an explicit requirement.
- Do not change DNS, production domains, hosting settings, secrets or production data as part of code work.

## Architecture constraints

- The site uses React, TypeScript, Vite and Tailwind CSS v4.
- It is a static multi-page Vite application with root-level HTML entry points: `index.html`, `apps.html`, `about.html` and `disclaimer.html`.
- `src/main.tsx` reads the page identifier from the root element's `data-page` attribute. `src/App.tsx` renders the shared shell and selected page.
- Do not introduce a client-side router or SPA fallback without a demonstrated need.
- Keep route behavior consistent with `vercel.json` clean-URL settings.
- Static assets and SEO files that must be copied into the production build belong in `public/`. The root-level `favicon.svg` and `manifest.webmanifest` are current exceptions: they are referenced by the HTML entry points but are not copied to `dist/` by Vite. Issue #15 tracks moving them into `public/` and updating those references; do not treat their current location as the desired convention.

## Required verification

Run these commands after a relevant code change:

```sh
npm run lint
npm run check:contrast
npm run check:links
npm run build
npm run check:bundle
```

For navigation, routing, responsive layout or interactive UI changes, also inspect affected pages in a browser or Vercel preview at desktop and mobile widths. Check keyboard focus and touch usability where relevant.

Do not claim a check passed unless it was actually run. There is no separate unit-test framework configured at present.

## Pull request and release discipline

- Use a focused branch and pull request.
- Explain the reason for the change, scope and verification performed.
- Keep unrelated work out of the pull request.
- Do not merge a pull request or deploy production without explicit maintainer approval.
- Use the Vercel integration for preview inspection. Do not use the Cloudflare connection for preview checks.
- If the production hosting path is unclear, report the uncertainty instead of changing provider configuration.
