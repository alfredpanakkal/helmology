# Phase 1 — photography review record

Review date: 2026-12-17

## Final selection

The first hero candidate was rejected because the vessel appeared too small and distant. The final hero is the Pexels photograph by Doğan Alpaslan Demir, showing a general cargo vessel underway on open water. Its 2400 × 1379 WebP derivative retains a clear vessel silhouette and open sea/sky for a wide layout.

Four supporting photographs were retained:

- Quang Nguyen Vinh — cargo ship underway with open-water context.
- K (Pexels profile) — aerial container-vessel view.
- Alf van Beem — Sea Shannon approaching the Port of Rotterdam (CC0 1.0).
- Alf van Beem — general cargo ship Vantage outbound to sea (CC0 1.0).

## Visual checks

- All five final derivatives were opened and inspected.
- No watermarks were visible.
- The hero vessel remains identifiable in a wide crop.
- Supporting images provide distinct open-water, aerial, port-approach and general-cargo contexts.
- The complete image payload is 1,054,516 bytes (approximately 1.01 MiB).
- The largest supporting image is 453,132 bytes; lazy-load it when integrated below the fold.

## Final local files

- `public/images/hero-cargo-ship.webp`
- `public/images/support-open-ocean-cargo-ship.webp`
- `public/images/support-aerial-cargo-ship.webp`
- `public/images/support-sea-shannon-rotterdam.webp`
- `public/images/support-vantage-outbound.webp`

## Generation and verification

The preparation workflow completed successfully on run #17 and committed the five local WebP files. A concurrent duplicate PR-triggered run failed its push because the successful run had already advanced the branch; it did not overwrite or remove the successful commit.

The committed Git blob hashes for all five files were compared with the downloaded run #17 artifact (artifact ID `17133184468`, retained through 2026-12-31) and matched exactly. The licence register records the source pages, creators, output dimensions, byte sizes and SHA-256 checksums.

The one-off preparation workflow was removed after asset generation to avoid retaining unnecessary automation. No site runtime dependency, homepage component, deployment or hosting setting was changed.

This completes Phase 1 asset preparation only. The images are not yet wired into the homepage; that work belongs to the later product-card and supporting-imagery phases.


## Additional user-selected supporting set — 2026-12-17

Five further Pexels photographs selected by the user were added under `public/images/supporting/`. The images were visually checked against the supplied selection and the corresponding Pexels source pages. Their creators, licence source pages, output dimensions and byte sizes are recorded in `docs/image-licences.md`.

- Container port and cranes — Andrea Musto.
- Nautical chart and plotting tools — Lea Guerette.
- Ship radar at sunset — Michael Wright.
- Ship bridge interior/view — Mert Kayalı.
- Container ship underway — Siegfried Poepperl.

GitHub Actions preparation run #1 completed the download, WebP conversion and commit successfully. The five derivatives are 1800 px on the long edge and total 1,397,780 bytes (approximately 1.33 MiB). They are asset-library additions only; no homepage references were added in this phase.


## Homepage integration — 2026-12-22

The selected local photography is now integrated into the homepage implementation on the feature branch:

- Hero: `/images/hero-cargo-ship.webp` by Doğan Alpaslan Demir / Pexels. It replaces the previous Helm.Warning mobile screenshot in the hero only; the Helm.Warning screenshot remains in its application card.
- Supporting gallery: the five user-selected images under `public/images/supporting/` are displayed after the application cards.
- The gallery uses a single-column mobile layout and a two-column tablet/desktop layout, with the underway container ship spanning two rows at wider widths.
- All images have descriptive alternative text, explicit intrinsic dimensions and asynchronous decoding. The hero is high-priority; below-fold gallery images are lazy-loaded.
- Creator credits are displayed with the corresponding photographs. Licence provenance remains in `docs/image-licences.md`.
- No new dependencies, global styles, product catalogue data, routes, hosting configuration or unrelated pages were changed.

Verification still required before merge: current PR CI, production build/bundle checks, preview deployment and responsive browser inspection at 390, 430, 768, 1024 and 1440 CSS-pixel widths. No browser preview is claimed by this record.
