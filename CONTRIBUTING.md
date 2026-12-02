# Contributing

Thanks for helping improve Helmology. Keep contributions focused on the site's purpose: a clear, accessible directory for the Helm series.

## Workflow

1. Start from the latest relevant base branch.
2. Create a focused branch for one logical change.
3. Inspect the existing implementation and conventions before editing.
4. Make the smallest change that fully addresses the requirement.
5. Run the validation commands below.
6. Open a pull request with a concise summary, rationale and test results.

## Local setup

Requirements: Node.js 22 or newer and npm.

```sh
npm install
npm run dev
```

## Checks before opening a pull request

```sh
npm run lint
npm run check:links
npm run build
```

For UI changes, also verify the affected pages in a browser at mobile and desktop widths. For routing or deployment changes, inspect the Vercel preview and test both known routes and an unknown route.

## Content and catalogue changes

- Update the shared catalogue in `src/data/apps.ts` rather than hardcoding project details in page components.
- Only mark an app as live and add its URL after checking the intended public deployment.
- Keep upcoming projects clearly distinguished from live applications.
- Do not add Mudhra Converter to the Helmology series catalogue; it is a separate utility.
- Keep claims about app functionality and technology accurate and supported by the relevant project.

## Design and accessibility

- Follow the existing moss palette and shared design tokens in `src/index.css`.
- Maintain semantic headings, labelled navigation, keyboard-visible focus and descriptive link text.
- Keep interactive touch targets at least 44px where practical.
- Avoid introducing a new design system or UI dependency for a small isolated change.

## Pull request expectations

Include:
- What changed and why.
- Which pages or behavior are affected.
- Commands actually run and their results.
- Preview URL for visual or routing changes, when a Vercel preview is available.
- Any known limitation or follow-up.

Do not merge or deploy production as part of the contribution unless the maintainer explicitly authorizes it.
