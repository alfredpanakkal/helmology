# Helmology homepage visual asset implementation progress

Last updated: 2026-12-17 (Asia/Kuala_Lumpur)

## Approved plan source

The user-provided attachment "Helmology homepage — visual asset implementation plan" is the authoritative plan. It has five implementation phases and must not be replaced by a broader redesign.

Objective: make the homepage feel like a professional maritime software platform through (1) locally hosted, individually licence-verified maritime photography and (2) genuine screenshots of the six live Helmology applications. Preserve the current minimal design system, React/TypeScript/Vite static multi-page architecture, existing app catalogue data source, accessibility and performance budgets.

### Plan phases and verification

1. **Brand and hero photography**
   - Select a strong maritime hero image; source 3–5 suitable maritime photographs for the image library.
   - Verify original source, photographer, commercial-use licence and restrictions.
   - Optimise and store local WebP/AVIF assets; add `docs/image-licences.md`.
   - Verify each asset's provenance, file type, dimensions, size and licence record.
2. **Real application screenshots**
   - Capture all six deployed applications using their real interfaces.
   - Use consistent aspect ratios and useful application states; remove browser chrome and personal data.
   - Store optimised local screenshots; use descriptive alt text.
   - Verify all six apps are represented by authentic screenshots and no temporary third-party screenshot URLs are used.
3. **Homepage product cards**
   - Replace icon-only cards with real product previews while retaining names, concise descriptions and open-app links.
   - Keep six-app catalogue and `src/data/apps.ts` as the single source of truth.
   - Verify responsive layout, consistent image dimensions, restrained hover effects, alt text and loading behavior.
4. **Supporting maritime imagery**
   - Add a small number of relevant images to About and product-story sections only where they improve the page.
   - Avoid filling every section with stock photography.
   - Verify visual restraint, licence documentation, accessibility and responsive behavior.
5. **Performance and quality verification**
   - Review desktop and mobile layouts.
   - Lazy-load below-the-fold imagery; prioritise the hero image.
   - Verify image dimensions, formats and file sizes.
   - Run `npm run lint`, `npm run check:contrast`, `npm run check:links`, `npm run build`, and `npm run check:bundle`.
   - Inspect a preview before merging; check keyboard, touch and responsive behavior.

Implementation constraints from the approved plan:
- Use locally hosted, individually licence-verified photography.
- Product imagery must be genuine screenshots of the actual applications.
- Use WebP/AVIF, one primary hero photograph, consistent product screenshot ratios and no new dependencies unless necessary.
- Do not change DNS, hosting or deployment configuration.
- Preserve the existing design and architecture; no speculative redesign.

## Step 0 — repository state and baseline

| Item | Status | Evidence |
|---|---|---|
| Repository / default branch | Done | `alfredpanakkal/helmology`; default branch `main`. |
| Approved plan | Done | Read the user-provided attachment; no repository `PLAN.md` exists. |
| Progress log | Done | This ledger is maintained on `build/integration`. |
| README / agent instructions | Done | Read `README.md` and `AGENTS.md`; `CLAUDE.md` is absent. |
| Git history / branches / open PRs | Done | Latest main commit `3bf11f7fa272dc160242ad1eeebace936fe5809a`. One open PR: #31. |
| Integration branch | Done | Live compare: `build/integration` is 17 commits ahead of `main`, 0 behind. |
| Existing asset branch | Done | `feat/homepage-visual-assets` contains no commits beyond those already incorporated into integration; no visual assets were added. |
| Existing live-preview branch | Reviewed | `feat/live-product-previews` is 32 commits behind main and is not safe to merge wholesale. |
| Dependency installation | Done in CI only | Main baseline run #182 and integration run #206 installed dependencies. No repository-backed shell/CLI is exposed for a local install. |
| Unit-test baseline | Not configured | `package.json` on main and integration has no `test` script. |
| TypeScript check | Done in CI | Main run #182 and integration run #206 passed `npm run lint` (the script runs `tsc --noEmit`). |
| Contrast check | Done in CI | Runs #182 and #206 passed. |
| Internal link check | Done in CI | Runs #182 and #206 passed. |
| Production build | Done in CI | Runs #182 and #206 passed. |
| Bundle-size check | Done in CI | Runs #182 and #206 passed. |
| CI on PRs into integration | Done | `.github/workflows/website-checks.yml` on integration includes `pull_request` and `push` filters for `build/integration`. |
| Local verification | Not run | No local checkout, terminal or package install is available in this session. Do not report local commands as run. |
| Browser / Playwright QA | Not run | Browser integration cannot provide an interactive browser session here; no Playwright tool is exposed. User supplied desktop screenshots of the homepage, but not the six deployed application screenshots or mobile QA captures. |
| Preview deployment | Blocked | Previous preview attempts failed: Vercel has no Git project linked to this repository; a Cloudflare Workers Build trigger was configured with a nonexistent `helmology.com` root directory. Correcting hosting/build settings is outside scope and requires explicit approval. |

Baseline CI evidence:
- Main baseline: GitHub Actions run #182, ID `50004493773`, commit `3bf11f7fa272dc160242ad1eeebace936fe5809a`; dependency install, TypeScript, contrast, internal links, production build and bundle budget passed.
- Integration baseline: GitHub Actions run #206, ID `50030317982`, commit `37ceb81370158b2e418dda3579d75ba940d5677a`; dependency install, TypeScript, contrast, internal links, production build and bundle budget passed.
- These are CI results, not local command results.

## Phase status

| Phase | Status | Evidence / remaining work |
|---|---|---|
| 1. Brand and hero photography | Done | Five individually licensed photographs are committed under `public/images/` as WebP; visual review, source register, output dimensions, byte sizes and SHA-256 checksums are recorded. PR #32 remains draft pending final integration/preview gate. |
| 2. Real application screenshots | Partial | A previous progress record reports 12 desktop/mobile captures across six applications, but no screenshot binaries are in the repository or accessible as local assets in this session. Need recover the actual captures or recapture all six live apps; verify no browser chrome/personal data. |
| 3. Homepage product cards | Not started | Current `src/pages/Home.tsx` still renders icon-only product cards. No screenshot cards are implemented. |
| 4. Supporting maritime imagery | Not started | Five approved local maritime photographs are ready; none have yet been integrated into About/product-story sections. |
| 5. Performance and quality verification | Partial | Existing CI baseline is green. Image-specific performance, mobile/browser inspection, keyboard/touch QA and a successful PR preview remain unverified. |

## Existing unrelated work — preserve separately

- PR [#31](https://github.com/alfredpanakkal/helmology/pull/31) is open, unmerged and targets `build/integration`. It changes theme preference handling, preview iframe security, 404 contrast, About/info content, docs and adds 9 Node regression tests. It is not the homepage visual-assets implementation.
- PR #31 CI run #199 passed its 9 tests, TypeScript, contrast, links, build and bundle-size checks. No submitted review or inline review threads exist. It has no successful preview and is 4 commits behind integration. Do not merge it as part of this visual-refresh task.
- The latest integration CI run #206 passed all configured checks, but the integration branch itself does not yet include the PR #31 test suite.

## Decisions, risks and blockers

- Preserve the existing homepage design system and static multi-page architecture. No redesign.
- Ship only local, verified images. Never embed temporary Firecrawl screenshot URLs or stock/reference images as product screenshots.
- Product screenshots must come from the actual six live apps, not competitors or visual references.
- Mobile captures are QA evidence unless a concrete implementation need justifies shipping them.
- Firecrawl balance checked 2026-12-17: 0 of 1000 credits remain; billing period ends 2026-12-28 05:55:42 UTC. Do not retry paid/credit-consuming capture operations while the balance is zero.
- No local shell is available; rely on CI evidence and clearly disclose the limitation.
- Vercel has no linked Git project for this repository. Cloudflare preview failure was previously traced to the configured root directory `helmology.com` not existing in the repository. Do not change hosting/build settings, DNS, domains, environment variables or production configuration without explicit approval.
- **Workflow contradiction requiring user decision before opening implementation PRs:** the approved visual-assets plan says one focused PR for the complete visual refresh, with asset sourcing and screenshot capture as preparation tasks. The current execution instructions say one branch and one PR per phase. Both cannot be followed simultaneously for phases 1–4. No implementation branch/PR strategy will be chosen until this conflict is resolved.
- No unmerged work has been deleted, closed or rewritten.

## Work log

- 2026-12-17: Re-read repository metadata, recent main history, branches, README, AGENTS, package scripts, homepage, product-preview component and application catalogue.
- 2026-12-17: Confirmed `build/integration` is 12 commits ahead of main and 0 behind; CI run #206 is green.
- 2026-12-17: Confirmed open PR #31 is unrelated to the approved visual-assets plan; its CI is green but it has no independent review or successful preview.
- 2026-12-17: Reconciled phase statuses against the attached five-phase plan. Corrected the earlier four-phase reconstructed ledger.
- 2026-12-17: Checked Firecrawl balance: 0 credits remain until 2026-12-28 05:55:42 UTC.
- 2026-12-17: No production, DNS, hosting, environment, secret or database changes made.


## Reconciliation update — 2026-12-17 (latest repository verification)

This section supersedes older point-in-time counts and resolves the workflow conflict using the user's current execution instructions.

### Independently rechecked repository state

- `build/integration` was **13 commits ahead of main and 0 behind** at the time of inspection (`e88cd559f3f68fa7f7c87a742ba1b2b755a03f53`). Two subsequent progress-ledger-only commits were added during this reconciliation; use the live GitHub compare as the authoritative current count. The net compare to main currently shows only `.github/workflows/website-checks.yml` and `PROGRESS.md`; no homepage imagery or product-card implementation has landed.
- PR [#31](https://github.com/alfredpanakkal/helmology/pull/31) remains open and targets `build/integration`. Its head is `c7525ed84321af398808c58936e2b50547ba18c7`; current compare reports **28 commits ahead and 9 behind** integration. The PR description's earlier "4 commits behind" note is stale. Do not close, delete, or rewrite this work.
- The current integration-head Cloudflare check `Workers Builds: helmology` (check run `154246618092`) completed with **failure** at `2026-12-17T10:54:39Z`. GitHub Actions website verification run #206 remains green. This means the deployment/preview gate is not satisfied; it is not merely an old historical blocker.
- The existing `feat/homepage-visual-assets` branch has no commits unique to the current integration branch (5 commits behind, 0 ahead). `feat/live-product-previews` is 32 commits behind main with no unique commits. Neither should be merged.
- Existing CI on integration PRs is already configured. Do not add duplicate triggers.

### Workflow decisions

- **One PR per phase** is the controlling instruction. This resolves the older one-PR-versus-per-phase ambiguity; the ambiguity is no longer open.
- A Playwright capture workflow is a proposed *preparation aid*, not a new plan phase. If implemented, keep it within the relevant screenshot phase branch/PR, capture the six real public applications at the required viewports, and upload artifacts. It must not add a runtime dependency to the website or alter hosting settings.
- The capture workflow alone does not complete Phase 2: the authentic screenshots still need to be reviewed, transferred into the repository as optimised local assets, and checked for private/personal data.
- The Cloudflare failure remains report-only with respect to configuration: do not change its root directory, hosting, DNS, environment or deployment settings without explicit approval. Until a preview or another explicitly approved equivalent is available, preview verification remains an open gate. Do not silently redefine the approved definition of done.
- PR #31 remains separate from the visual work. Re-evaluate its ordering and component overlap during independent review; its current 9-commit drift must be reconciled without rewriting history before any merge decision.

### Current execution limitations

The current assistant session can inspect and update GitHub text files, but does not expose a repository-backed Node.js/Playwright browser session or binary asset upload/download workflow. Therefore it cannot honestly claim local npm checks, live screenshot capture, image optimisation, or interactive browser QA. GitHub Actions CI is usable as verification evidence, but artifact generation is not equivalent to having reviewed and committed the image binaries.

### Updated phase status

| Phase | Status | Current gate |
|---|---|---|
| 1. Brand and hero photography | Done | Five licensed, visually reviewed WebP assets and a complete provenance/metadata register are committed in PR #32. |
| 2. Real application screenshots | Partial | Capture and review six real app screenshots; make approved local optimised assets available to the repo. |
| 3. Homepage product cards | Not started | Depends on Phase 2 screenshots. |
| 4. Supporting maritime imagery | Not started | Approved local image library is ready; add only where it improves About/product-story sections. |
| 5. Performance and quality | Partial | GitHub Actions baseline passes; Cloudflare integration-head check fails; preview and browser QA remain open. |

No implementation assets, app code, hosting settings, production configuration, or unmerged work were changed in this reconciliation. The only repository mutation was this progress-ledger update. A workflow run for the ledger-only commit was not yet visible when checked; do not treat it as CI-verified.

---

## Phase 0 verification - 2026-12-17 (phased homepage execution plan)

Independent live recheck in a fresh session against the seven-phase homepage execution plan (Phase 0 preparation, Phases 1-5 implementation, Phases 6-7 review and production delivery). All findings re-verified from the GitHub API, not from session notes:

- Branches verified: main @ 3bf11f7f, build/integration @ 846f2254. The integration branch contains main's tip, so it is 0 commits behind and roughly 17 commits ahead (CI workflow wiring plus progress-ledger documentation only). No merge from main is required and no history was rewritten.
- Branch and PR inventory rechecked: 33 branches, exactly one open PR, PR #31 (head phase/review-theme-hardening @ c7525ed, base build/integration). The integration tip has moved past the PR base 4dddb17 by about 12 ledger-only commits, so PR #31 is behind integration; it remains separate from the homepage visual work and must be reconciled before the final integration review.
- PR #31 checks: GitHub Actions verify check is green; the Cloudflare Workers Builds: helmology check fails. This is the same pre-existing deployment blocker documented earlier and stays report-only: no hosting configuration changes without explicit approval.
- CI triggers confirmed from .github/workflows/website-checks.yml: runs on pull_request and push for both main and build/integration; steps are npm install, npm run lint (tsc --noEmit), check:contrast, check:links, npm run build, check:bundle.
- Current integration baseline: Actions run #210 (commit 846f2254) completed successfully, so TypeScript, contrast, internal-link, production-build and bundle-budget checks pass on the integration head. There is no test script in package.json; unit tests are not configured on the site repo.
- One-PR-per-phase workflow decision: confirmed above as the controlling instruction. Phase branches will follow the execution-plan table (feat/homepage-phase-1-photography, -2-screenshots, -3-product-cards, -4-supporting-imagery, -5-quality), each merging into build/integration via its own PR.
- Session limitations unchanged: no local Node/git runtime and no browser capture capability in this environment; verification relies on GitHub Actions evidence and is disclosed as such.

Phase 0 status: Done. The only repository mutation in this recheck is this ledger update; no code, assets, hosting settings or unmerged work were touched.

## Phase 1 completion — 2026-12-17

- Completed on the existing branch `feat/homepage-phase-1-photography`; reused draft PR [#32](https://github.com/alfredpanakkal/helmology/pull/32), targeting `build/integration`. No duplicate branch or PR was created.
- Added five final local WebP files under `public/images/`: one hero and four supporting maritime photographs. The final hero replaced the initial distant-vessel candidate after visual review.
- Pexels and Wikimedia Commons source pages, creators, licences and original download URLs are recorded in `docs/image-licences.md`. The Commons supporting photos are CC0 1.0.
- The final image artifact was generated and visually inspected. Successful preparation workflow run #17 committed the five assets. The committed Git blob hashes were compared against the downloaded artifact and matched exactly.
- Final payload: 1,054,516 bytes (approximately 1.01 MiB). Output dimensions, file sizes and SHA-256 checksums are recorded in the licence register. Lazy-load supporting imagery when integrated below the fold.
- `docs/homepage-photography-review.md` records the final selection and review. The one-off image preparation workflow was removed after successful generation; no runtime dependency was added.
- Website checks run #223 and #226 passed on earlier PR heads. A later duplicate PR-triggered asset run (#18) failed its push because the successful push-triggered run (#17) had already advanced the branch; this did not alter or lose the successful asset commit. The latest documentation-only head still needs its own CI confirmation.
- No homepage component, product card, app catalogue, deployment, DNS, hosting or production setting was changed. `main` remains untouched.
- Latest baseline compare before this ledger update: `build/integration` is 17 commits ahead of `main`, 0 behind. PR #32 remains open and draft; do not merge until the preview/integration gate is explicitly resolved.

### Phase 1 status: Done

### Next phase: Phase 2 — authentic application screenshots

Capture genuine desktop and mobile screenshots for HELM.Warning, HELM.Ports, HELM.Almanac, HELM.Seatime, HELM.Pomodoro and HELM.Tools. Use a clean browser context, no personal data, consistent 16:9 desktop card captures, and a separate mobile review set. Store only approved optimised local screenshots; no generated mockups or competitor images.


## Additional user-selected photography — 2026-12-17

- Added five more Pexels supporting photographs under `public/images/supporting/`: container port, nautical chart/tools, ship radar at sunset, bridge view and container ship underway.
- Source pages, photographer credits and licence references were verified and recorded in `docs/image-licences.md`.
- GitHub Actions preparation workflow run #1 downloaded the Pexels originals, generated 1800 px WebP derivatives and committed the five assets. All five were committed successfully; total additional payload is 1,397,780 bytes (approximately 1.33 MiB).
- The one-off workflow is temporary and will be removed after its output is verified. No homepage code, product cards, DNS, hosting or deployment settings changed.
- Phase 1 asset library is expanded. Phase 4 still owns placement of selected supporting photos into homepage sections; no image references have been added yet.
