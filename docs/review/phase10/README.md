# Phase 10 visual review captures

Captured on 2026-12-02.

## Before

`home-desktop-before.jpg` and `home-mobile-before.jpg` show the live production homepage before this redesign.

## After

The after captures use the last successful Vercel preview deployment:

- Preview URL: https://helmology-pzete2llv-helm-alpha.vercel.app/
- Preview commit: `52f3d7096df07e81cb2c60a4f87ee9abcfd8c1e6`
- Desktop viewport: 1440 × 900
- Mobile viewport: 390 × 844

The preview predates the final source commit. To review the final typography and column proportions, the browser applied the same CSS values now present in this branch before capturing:

- Home: H1 max-width 16ch
- Apps: page heading max-width 64rem
- About: equal desktop columns and H1 max-width 18ch
- Disclaimer: 0.9/1.1 desktop columns and H1 max-width 16ch

The latest branch contains these headline and column values in source. The chart-grid opacity was also slightly increased after the preview and is not represented in these captures. Remaining differences include metadata, accessibility semantics, moment-loader preloads, performance hints and documentation.

A fresh Vercel preview for the latest branch head remains outstanding: the Vercel API returned HTTP 402 `api-deployments-free-per-day` with a 24-hour retry window. These captures are visual review evidence, not a substitute for final browser verification against the latest deployed commit.

JPEG captures are intentionally compact for pull-request review.

## Browser verification observations

The browser review was run against the preview deployment above, with the final headline and column values applied in-browser where noted.

- No horizontal overflow at 1440×900, 1024×768, 820×1180, 768×1024, 390×844 or 320×800.
- Mobile navigation opens and closes with Escape.
- The mobile Info/Credits panel opens from the menu.
- Theme selection persists after reload.
- The keyboard skip link receives focus on the first Tab.
- Focus restoration for the mobile menu and Info/Credits dialog is implemented in the latest source, but was not browser-tested because the available preview predates that change.
- Axe-core reported zero violations on Home, Apps, About, Disclaimer and the open Info/Credits dialog after excluding the cross-origin Helm.Ports iframe and applying the current branch's removal of invalid `aria-controls` references.
- Axe reported incomplete contrast checks for the homepage chart-grid gradient and Radix modal focus guards, not confirmed violations. Token contrast is separately checked by CI.
- The external Helm.Ports iframe has its own internal accessibility findings (tab ARIA relationships, an unnamed control and a contrast warning). It is a separate application and is intentionally not modified in this website-only PR.
- The Vercel toolbar button visible in preview captures is injected by the preview environment, not part of Helmology.

### Unthrottled preview vitals

| Page / viewport | FCP | LCP | CLS | TTFB |
|---|---:|---:|---:|---:|
| Home desktop | 236ms | 344ms | 0 | 48ms |
| Home mobile | 260ms | 284ms | 0 | 9ms |
| Apps desktop | 224ms | 224ms | 0 | 5ms |
| Apps mobile | 208ms | 208ms | 0 | 6ms |
| About desktop | 188ms | 188ms | 0 | 5ms |
| Disclaimer desktop | 216ms | 216ms | 0 | 5ms |

INP was not reported by the browser measurement. These are unthrottled preview observations, not Lighthouse scores or field Core Web Vitals. A fresh latest-head preview and throttled Lighthouse run remain outstanding.
