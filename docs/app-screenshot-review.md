# Phase 2 — application screenshot review

The Phase 2 workflow uses Playwright in a clean Chromium context to capture the six live Helmology applications. It does not log in, reuse browser storage, or inject personal data.

## Applications

| Product | Live URL |
| --- | --- |
| HELM.Warning | https://navarea.helmology.com/ |
| HELM.Ports | https://ports.helmology.com/ |
| HELM.Almanac | https://almanac.helmology.com/ |
| HELM.Seatime | https://seatime.helmology.com/ |
| HELM.Pomodoro | https://pomodoro.helmology.com/ |
| HELM.Tools | https://tools.helmology.com/ |

All six public URLs were reachable during the initial source check. Playwright records the final URL, HTTP status, page title, visible text sample, console errors and failed requests for each capture.

## Capture sizes

Each app is captured at four viewports:

- Desktop: 1440 × 810 (16:9; candidate product-card image).
- Tablet: 768 × 1024.
- Mobile: 390 × 844.
- Narrow mobile: 360 × 800.

The desktop captures are converted to WebP for review. Mobile and tablet PNGs are retained in the workflow artifact for responsive inspection.

The capture workflow is triggered by updates to the Phase 2 branch. It uploads a review artifact only; no screenshot binaries are committed until they have been inspected.

## Review checklist

1. Confirm all six app interfaces loaded successfully and the captures show the actual applications, not error pages or marketing-only fallbacks.
2. Check that the default state contains no personal or account-specific data.
3. Check that no browser chrome, cookie banner, debugging overlay or unintended modal obscures the interface.
4. Confirm desktop screenshots have consistent 16:9 dimensions and readable UI.
5. Review tablet and both mobile widths for clipping, overflow and obstructive controls.
6. Reject screenshots with incomplete map tiles, loading skeletons, blank panels or transient errors; fix capture waits or recapture as needed.
7. Commit only approved desktop WebP files to `public/images/apps/`. Keep the mobile/tablet captures as review evidence unless a later phase needs them.

## Scope

Playwright is installed only on the GitHub Actions runner with `--no-save --no-package-lock`. It does not become a website runtime dependency and does not modify `package.json` or the lockfile. The capture workflow does not deploy the site or change hosting configuration.
