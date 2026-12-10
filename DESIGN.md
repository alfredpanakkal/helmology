# Helmology design system

> Cross-product standard: [Helmology Unified Design Standard](docs/HELM-DESIGN-STANDARD.md). This file remains the implementation-specific design specification for the Helmology website.

**Status:** Phases 1–10 implemented; latest-head Vercel preview and Lighthouse/INP verification remain blocked by the team's free deployment quota
**Product category:** Maritime software for seafarers  
**Site kind:** Software  
**Source:** [Helmology](https://helmology.com) (live capture, 2 December 2026)  
**Reference rules:** [Taste Skill 2.5.1](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill) and the project's Karpathy guidelines.

## Design intent

A maritime editorial identity carried by a practical software interface. The design should feel calm, precise and operational rather than nautical-themed decoration or a generic SaaS template.

Keep the existing Moss identity. The live site and source agree on Inter, warm off-white, forest green and pale mint. Preserve the light/dark theme architecture and existing semantic colour names.

## Colour roles

| Role | Light | Dark |
|---|---|---|
| Page background | `#FAFAF7` | `#0E1210` |
| Main text | `#1D211E` | `#E9EDE9` |
| Raised surface | `#FFFFFF` | `#151A17` |
| Primary accent surface | `#DDEFE0` | `#1C2A22` |
| Accent text / links | `#2F6B4F` | `#B7E2C9` |
| Secondary surface | `#F0F2EE` | `#1B211E` |
| Muted text | `#5D665F` | `#9FA69F` |
| Hairline | `rgb(0 0 0 / 10%)` | `rgb(255 255 255 / 8%)` |
| Focus ring | `#2F6B4F` | `#8FCBA8` |

Colour remains restrained. Use neutral surfaces for most of the page and reserve green for actions, links, focus and meaningful status.

## Typography

- Typeface: Inter for headings and body; system monospace only for technical labels.
- Display: `clamp(2.5rem, 5vw, 4.5rem)`.
- H1: `clamp(2.25rem, 4vw, 3.5rem)`.
- H2: `clamp(1.75rem, 3vw, 2.5rem)`.
- H3: `1.375rem`.
- Lead: `1.125rem`.
- Body: `1rem`, line-height `1.65`.
- Small: `0.875rem`; labels: `0.8125rem`.
- Heading line-height: `1.12`; reading measure: `62ch`.

The existing `.label-mono` class is retained for compatibility during the staged redesign. New editorial labels should use `.eyebrow` (13px minimum).

## Layout and rhythm

- Main content maximum: `80rem`.
- Reading column maximum: `44rem`.
- Responsive page gutter: `clamp(1rem, 4vw, 2rem)`.
- Section spacing: `clamp(4rem, 8vw, 7.5rem)`.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px.
- Keep left and right content edges aligned across sections.
- Prefer open editorial layouts and deliberate whitespace over nested cards.

## Components and interaction

- One rounded-control family based on the existing 12px Moss radius.
- Buttons have a minimum 44px target height; icon controls are 44px square.
- One filled primary action per visual group; secondary actions remain outlined or text-led.
- Avoid decorative shadows. Use the existing semantic surface and border tokens.
- Keyboard focus remains visible through the existing ring treatment.
- Hover/press feedback is short and restrained; reduced-motion preferences disable non-essential movement.
- Product imagery is linked to the live application and uses a restrained 1.02 image zoom on fine-pointer hover.
- Buttons lift 1px on hover and press with a 0.985 scale; navigation uses a drawn underline and action arrows move 3px.

## Theme behaviour

- Preserve `.dark` semantic token overrides.
- Preserve the existing `ThemeProvider`, storage key and pre-hydration theme script.
- Do not derive theme from scroll position or add another theme system.

## Implementation notes

- Existing theme token values are preserved in `src/index.css`; no npm dependency was added. The official Taste Skill moment runtime is served as small static assets under `public/assets/moments/`.
- Shared button sizing and feedback are implemented in `src/components/ui/button.tsx`.
- Page-level adoption is implemented in the homepage, Apps, About and Disclaimer pages.
- The shared header uses a fixed, opaque surface with plain navigation links and an active underline; mobile navigation uses the existing Radix Sheet.
- No application, API, backend, data, routing or deployment behaviour is changed.

## Evidence and open items

- Live brand extraction confirmed Inter, `#FAFAF7`, `#2F6B4F`, `#DDEFE0`, a shadcn/Tailwind implementation and the existing compass mark.
- Source inspection confirmed the same Moss palette and a functioning semantic light/dark token system.
- The Taste Skill 2.5.1 system reference informs spacing, typography, restrained colour, consistent components, 44px controls and reduced-motion handling.
- The skill's executable dealer/checker/finish gate has not been run in this environment; no automated Taste Skill finish-gate pass is claimed.
- Key light/dark text and focus-ring colour pairs were calculated directly; all checked text pairs exceed 4.5:1. The CI contrast check passes 24/24 pairs.
- Browser axe-core review reported zero violations on the four Helmology marketing pages and open Info/Credits dialog after excluding the cross-origin Helm.Ports iframe. The iframe has separate application-level findings documented in the review README.

## Taste Skill 2.5.1 — creative layer

The implementation uses the software-site rules: the real product interface is the visual subject, with one restrained moment per page and no generic dashboard art.

| Page | Moment | Implementation |
|---|---|---|
| Home | `liquid-type` | Official pointer-reactive SVG distortion on the four-word statement “Software shaped by watchkeeping.”; static on touch and reduced motion |
| Apps | `word-highlight` | Official scroll-led statement highlight with one accent phrase |
| About | `word-highlight` | Official scroll-led statement about practical needs from life at sea |
| Disclaimer | `letters-assemble` | Official scroll-led assembly of the three-word statement “Official notices first”; static on phones and reduced motion |

- Hero copy enters with a short stagger; the hero product visual settles from 1.02 scale over 700ms.
- Official `moments.js`, `lib.js` and the three selected moment modules are copied verbatim from Taste Skill 2.5.1 under `public/assets/moments/`, with the MIT licence and moment metadata retained.
- The React shell appends the official loader after the first render, so React-created moment hosts exist before `mountAll(document)` runs.
- Picker logic was applied to the official catalogue with `page=software`, `fits=statement`, fixed seeds and the existing word-highlight uses recorded in `.taste-skill/history.json`. Home received `liquid-type`; Disclaimer received `letters-assemble` (proof-figure-only `counter-rolls` was excluded for that page).
- Word highlighting uses the official shared scroll helper, accessible host label and accent-word semantics. The other two moments use one SVG filter and transform/opacity only; neither uses WebGL.
- All three modules provide their official reduced-motion/touch static states. The operational warning remains static and readable.
- No shaders, 3D scenes, carousels, auto-rotating tabs, scroll-jacking or decorative loops were added.
- Product visuals have no visible captions; descriptive accessible names remain available to assistive technology.

The official moment assets are used verbatim and the selected moment IDs are recorded. The exact `moments.mjs` executable and `gate.mjs` finish gate still require the skill's local browser environment; they have not been run here, so no automated Taste Skill gate pass is claimed.

## Copy and route metadata

- Homepage H1 names the category and audience: maritime software for working seafarers.
- The first screen uses catalogue-backed facts: 21 NAVAREA regions and the current live-app count.
- Product descriptions and capabilities are sourced from `src/data/apps.ts`; no testimonials, customer counts or unsupported performance claims are added.
- About copy uses the existing developer biography and product-origin information.
- The original maritime disclaimer clauses are retained; the verification warning is emphasised without changing its meaning.
- Each Vite HTML entry point (`index.html`, `apps.html`, `about.html`, `disclaimer.html`) carries route-specific title, description, canonical URL and social metadata. Metadata is available before JavaScript runs.
- A manual copy review checked audience clarity, specific headings, action labels, repeated wording and factual claims. The Taste Skill copy-lint executable was not available, so no automated copy-lint pass is claimed.

## Responsive and accessibility verification

- Header and footer align to the same responsive `.site-container` gutter.
- The fixed 64px header is offset by the main-content top padding.
- Desktop navigation starts at the `lg` breakpoint; smaller widths use the existing Radix Sheet menu.
- The menu and information dialog expose `aria-haspopup`, `aria-expanded`, dialog titles and labelled close buttons. Focus returns to the opening control; `aria-controls` is omitted because Radix unmounts closed sheet content.
- A keyboard skip link targets the main landmark; root scroll padding keeps focused content clear of the fixed header.
- Icon-only controls have accessible names; decorative SVG icons are hidden from assistive technology.
- Images have descriptive alt text; embedded application previews have iframe titles and lazy loading.
- Interactive controls use 44px minimum targets; navigation rows are 56px and profile rows 64px.
- Key light/dark text, muted text, accent and focus-ring pairs were calculated and exceed WCAG AA's 4.5:1 text contrast threshold.
- The official word-highlight moment uses its catalogue-defined readable half-ink state (about 4:1) only within its statement; all static body text and checked semantic token pairs meet the automated contrast thresholds.
- Reduced-motion preferences disable entrance, hover, press, arrow and word-highlight movement.
- Browser viewport checks reported no horizontal overflow at 1440×900, 1024×768, 820×1180, 768×1024, 390×844 or 320×800.
- Mobile navigation opens and closes with Escape; the Info/Credits panel opens from the mobile menu; theme selection persists after reload; the skip link receives focus on the first Tab.
- Focus restoration for the mobile menu and Info/Credits dialog is implemented in the current source. It has not been re-tested on the latest branch preview because the available Vercel deployment predates that change.

## Performance budget and measurement

- `npm run check:bundle` enforces 150KB JavaScript gzip, 30KB CSS gzip and 150KB raw font budgets.
- Latest verified build: JavaScript 108.21KB gzip, CSS 9.46KB gzip, bundled fonts 0KB.
- No external font downloads are required; the existing Inter/Roboto/system font stack is used.
- Preconnect hints are limited to the NAVAREA image origin and Helm.Ports iframe origin on the homepage and Apps entry point.
- The hero image remains the verified remote PNG from the live Helm.Warning application; no local WebP/AVIF derivative was added.
- Unthrottled browser measurements on the last successful preview (commit `52f3d70`) recorded LCP below 350ms and CLS 0 on Home, Apps, About and Disclaimer. INP was not reported. These are preview observations, not Lighthouse scores or field Core Web Vitals.
- The Google PageSpeed Insights API quota was exhausted, so Lighthouse category scores were not obtained.
- The last successful Vercel preview is commit `52f3d70`, not the latest branch head. A manual preview creation attempt returned HTTP 402 `api-deployments-free-per-day` with a 24-hour retry window. No billing or deployment settings were changed.

## Phase 10 visual review

- Before/after captures for the homepage and after captures for all four pages are stored in `docs/review/phase10/`.
- Final title and column proportions: Home H1 16ch; Apps header 64rem; About 1fr/1fr columns with an 18ch H1; Disclaimer 0.9fr/1.1fr columns with a 16ch H1.
- Internal visual assessment: 9/10 for each page's marketing-site composition and mobile presentation. This is a design-review judgement, not an independent third-party score.
- Captures use the last successful preview with final typography/column values applied in-browser; the review README records this provenance and the preview limitation.
- The external Helm.Ports iframe remains an out-of-scope accessibility boundary: its tab semantics, unnamed control and contrast findings belong to that separate application.
