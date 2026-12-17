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
