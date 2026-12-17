# Phase 1 — photography asset review

The phase branch runs the **Prepare homepage photography** workflow automatically when the licence register or workflow changes. It downloads the individually checked source files, converts them to WebP, prints file types, dimensions and sizes, and uploads a review artifact.

## Review procedure

1. Open the latest **Prepare homepage photography** run on this branch.
2. Download the `homepage-photography-review` artifact.
3. Inspect all five images at desktop and mobile crop ratios.
4. Confirm that the hero has sufficient negative space for the existing homepage copy and that the supporting images are visually distinct.
5. Check that no image contains a visible watermark or misleading implied endorsement.
6. Only after review, commit the approved WebP files under `public/images/`.
7. Update `docs/image-licences.md` with the final dimensions, byte sizes and SHA-256 checksums.

## Expected outputs

- `public/images/hero-cargo-ship.webp`
- `public/images/support-open-ocean-cargo-ship.webp`
- `public/images/support-aerial-cargo-ship.webp`
- `public/images/support-port-container-ship.webp`
- `public/images/support-vizhinjam-msc-irina.webp`

The workflow is preparation tooling only. It adds no website runtime dependency, does not deploy the site, and does not change hosting configuration. The source register is verified; the images remain candidates until the artifact has been visually inspected and the final binaries are committed.
