# Code review findings

Review scope: repository source/configuration and the theme-resilience review PR. This is the first documented review pass; the final integration review will re-check the entire repository after the remaining homepage asset phases.

Reviewer mode: author self-review. No subagent/fresh-session reviewer is available in this workspace.

| ID | Severity | File and line | Problem | Fix | Status |
|---|---|---|---|---|---|
| F-001 | Major | `src/components/theme-provider.tsx:35-37,60-62` | Direct localStorage reads/writes could throw in restricted browser contexts, preventing the site from rendering or the theme toggle from working. | Added guarded read/write helpers with a safe default and kept the in-memory theme change independent of storage availability. Added regression tests for blocked storage and valid/invalid stored values. | Fixed |
| F-002 | Major | `src/components/theme-provider.tsx:40-58` | The system theme was read only when the React theme state changed; an operating-system appearance change while the page remained open was not observed. | Subscribe to the `prefers-color-scheme` MediaQueryList change event while system mode is selected, and remove the listener on cleanup. Added regression tests for updates, cleanup and explicit-theme behavior. | Fixed |
| F-003 | Minor | `src/components/InfoSheet.tsx:85-89`; `src/pages/About.tsx:71` | The shared About copy omitted two live products, Helm.Almanac and Helm.Tools, making the product summary incomplete. | Updated both summaries to cover all six live applications. | Fixed |
| F-004 | Minor | `src/pages/About.tsx:72` | The WordHighlight accent string did not occur in its text, so the intended emphasis was never rendered. | Changed the accent phrase to the exact `NGA World Port Index` wording present in the text. | Fixed |
| F-005 | Minor | `README.md:96-107`; `docs/architecture.md:57-65` | Documentation still described the repository as having no test command and CI as running only against main. | Documented the Node built-in test suite and the integration-branch CI filters. | Fixed |
| F-006 | Minor | `public/404.html` (`.action.primary` dark theme) | The dark-theme 404 primary button used white text on `#8FCBA8`, only 1.86:1 contrast, below WCAG AA. | Added theme-specific `--accent-ink` foreground tokens and a regression test that checks both themes. | Fixed |
| F-007 | Minor | `src/components/ProductPreview.tsx:30-36` | Embedded product applications had no iframe sandbox, allowing an embedded origin to attempt top-level navigation. | Added a minimal sandbox preserving scripts, same-origin app storage and forms while withholding top-level navigation permission; added a regression test. | Fixed |

## Review notes

- No database, authentication, production environment, secret, DNS or hosting changes were made.
- No third-party dependencies were added; regression tests use Node's built-in test runner.
- The repository's static multi-page architecture and existing visual tokens were preserved.
- The full homepage visual-assets plan remains incomplete because image binaries cannot currently be transferred from the exhausted Firecrawl account. This pass does not mark those phases complete.
- Preview deployment is not yet available for this PR; Vercel currently returns no deployment for the feature branch. The phase PR must remain unmerged until preview availability is resolved or explicitly waived.


## Final integration review checkpoint — 2026-12-22

### Scope and evidence

- Reviewed the integration diff against `main` (95 commits ahead, 0 behind before this review record update), including the homepage, app catalogue, shared shell, theme provider, embedded product preview, About page, static HTML entry points, CI workflow, tests, package scripts and photography/licence records.
- Re-read the repository's `AGENTS.md` constraints: preserve the static multi-page architecture, shared app catalogue, maritime disclaimer and noindex behavior; do not alter hosting, DNS, secrets or production data.
- Confirmed existing findings F-001 through F-007 remain recorded as fixed, with regression coverage for the theme, contrast and iframe-sandbox changes.
- Phase 4 homepage photo integration is limited to `src/pages/Home.tsx` plus its documentation. Its latest commit passed GitHub Actions run #253 and deployed successfully to the Cloudflare preview. The rendered preview content was fetched and checked for the hero, six app cards, five supporting photo captions and existing lower sections.

### Remaining review gates (not code defects)

| ID | Severity | File and line | Problem | Required action | Status |
|---|---|---|---|---|---|
| RV-001 | Minor | `src/pages/Home.tsx:38-48,96-125` | The final preview was content-fetched, but an actual visual inspection at 390, 430, 768, 1024 and 1440 px and keyboard-focus walkthrough could not be run because no browser-control context was available. | Inspect the deployed preview at the listed widths and check keyboard focus, image crops and horizontal overflow. | Open — manual QA |
| RV-002 | Major | Repository-wide | The available session has no fresh-context reviewer/subagent and no `/code-review` or `/security-review` command. The author cannot represent a self-review as independent review. | Obtain a reviewer who did not author the changes; request security review before merging the final PR to `main`. | Open — independent review unavailable |

### Findings disposition

- No new Critical or Major code defect was confirmed during the available source/diff review.
- F-001 to F-007 are marked fixed in the earlier review table; their fixes remain present in the integration tree.
- No production deployment, database migration, security-policy change, secret, DNS or hosting configuration was changed.
- The PR to `main` is a review vehicle only. Do not merge it while RV-001 and RV-002 remain open.
- The session did not run local shell commands. GitHub Actions run #253 is the fresh automated verification evidence for the homepage feature commit; it is not a substitute for independent code review or visual browser QA.
