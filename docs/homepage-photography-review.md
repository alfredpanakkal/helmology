# Phase 1 — photography asset review

This manually dispatched workflow is a preparation aid. It does not deploy the site and adds no website runtime dependency.

1. Open **Actions → Prepare homepage photography → Run workflow**.
2. Download the `homepage-photography-review` artifact.
3. Inspect all four images at desktop and mobile crop ratios.
4. Confirm that the hero has sufficient composition and negative space for the homepage content.
5. Only after visual approval, add the reviewed WebP files under `public/images/` on this Phase 1 branch.
6. Keep `docs/image-licences.md` aligned with the exact files committed.

The workflow downloads four originals from their Pexels image pages and creates resized WebP derivatives. It reports file types and sizes before uploading the artifact.
