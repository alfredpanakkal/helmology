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
