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

The latest branch contains these values in source. The remaining changes since the preview are metadata, accessibility semantics, performance hints and documentation; no additional page composition changes are represented by the older preview.

A fresh Vercel preview for the latest branch head remains outstanding because Vercel reports `build-rate-limit`. These captures are visual review evidence, not a substitute for final browser verification against the latest deployed commit.

JPEG captures are intentionally compact for pull-request review.
