# Helmology — Unified Design Standard

**Status:** Canonical cross-product design standard  
**Version:** 1.0  
**Owner:** Helmology  
**Scope:** Helm-branded public websites and applications  
**Last reviewed:** 10 December 2026

This document defines the shared visual language and interaction standards for the Helm product family. It is a design contract, not a mandate to rewrite every application or adopt one frontend framework.

## 1. Purpose and scope

Helm applications should feel like parts of one carefully maintained product family. A user moving between Helmology, Ports, ECDIS, Seatime, Almanac, Warning and the productivity tools should recognise the same design principles, even when the applications solve very different problems.

The shared system standardises:

- Brand expression, colour roles and typography.
- Theme behaviour and semantic design tokens.
- Layout rhythm, responsive behaviour and navigation principles.
- Common controls, surfaces, feedback and empty/error states.
- Accessibility, motion and content presentation.
- Design documentation and change governance.

It does **not** standardise application workflows, domain-specific data visualisations, routing, state management, framework choices or backend architecture.

### Product scope

| Repository | Product / surface | Design treatment |
|---|---|---|
| `helmology` | Helmology directory and brand website | Reference implementation and source of the shared brand foundation |
| `Helm.Ports` | Maritime ports explorer | Full application UI standard; preserve map and port-data conventions |
| `ecdis.helmology` | ECDIS / route tools | Full application UI standard; preserve technical and data-entry requirements |
| `Seatime.helmology` | Seatime and NRI calculator | Full application UI standard; preserve calculator and local-first workflows |
| `Helm-Almanac` | Nautical almanac | Full application UI standard; preserve instrument-panel and scientific-data presentation |
| `helm.navwarning` | Public warning map and console | Full application UI standard; preserve operational themes, map semantics and warning severity |
| `The-Helm---Productivity-app` | Productivity application | Full application UI standard; preserve its focused productivity workflows |
| `The-Helm-Fasting` | Fasting application | Full application UI standard; preserve health-specific meaning and calm presentation |
| `BOND-VAULT` | Vessel bond-store and crew ledger | Full application UI standard; preserve its low-light Cosmic Slate identity as a documented product exception |
| `helm.distance` / `helm.distanceopencode` | Maritime distance and voyage planner (web / desktop) | Full application UI standard; preserve map, routing and technical data requirements |
| `Helm.Nri-Archive` | Legacy Seafarer Calc application | Reference-only; use when reviewing migration or historical design decisions, not as a new implementation target |
| `Helm.Warning.Backend` | Warning data pipeline | No end-user UI standard; documentation and operational interfaces only |

Supporting repositories such as scrapers, NAVAREA source datasets, converters and calculation libraries inherit this standard only if they contain a user-facing Helm interface. The wider account inventory also includes a personal portfolio, Travel Sapien, Malayalam font conversion research, karaoke, vehicle mileage and other unrelated or experimental projects; those are outside the automatic Helm product scope.

This inventory is based on repositories accessible during the review. It is not a claim that every file or every screen in each repository has been audited.

## 2. Design principles

1. **Function before decoration.** The interface should make the user's next action and the important information obvious.
2. **Calm, precise and maritime-aware.** Avoid generic SaaS styling, ornamental nautical motifs and unnecessary visual effects.
3. **Data is the design.** Tables, charts, maps and calculations must remain legible and trustworthy.
4. **Consistent foundations, distinct products.** Shared components should look related; domain-specific workflows should not be forced into identical layouts.
5. **Progressive disclosure.** Keep frequent tasks visible and move secondary controls into clearly labelled, predictable locations.
6. **Accessible by default.** Contrast, keyboard access, touch targets and reduced motion are baseline requirements.
7. **Fast and dependable.** Avoid heavy visual effects, unnecessary dependencies and interaction patterns that delay useful content.

## 3. Brand foundation

### 3.1 Core visual identity

The default Helm brand foundation is the established Moss palette:

| Role | Light | Dark |
|---|---|---|
| Canvas | `#FAFAF7` | `#0E1210` |
| Main surface | `#FFFFFF` | `#151A17` |
| Secondary surface | `#F0F2EE` | `#1B211E` |
| Primary text | `#1D211E` | `#E9EDE9` |
| Secondary text | `#5D665F` | `#9FA69F` |
| Brand accent | `#2F6B4F` | `#8FCBA8` |
| Accent surface | `#DDEFE0` | `#1C2A22` |
| Hairline | `rgb(0 0 0 / 10%)` | `rgb(255 255 255 / 8%)` |

Use neutral surfaces for most of the interface. Reserve the brand accent for primary actions, active navigation, links, focus and selected states. Do not turn every card, icon or heading green.

These values are the shared default, not permission to replace domain semantics. An existing product accent may remain where it is essential to the product's identity, data interpretation or established workflow. Any exception must be documented, tokenised and contrast-tested. Do not introduce a second accent merely for decoration.

### 3.2 Semantic colours

Semantic colours communicate meaning, never brand decoration.

- Success: green family, paired with a label or icon.
- Warning: amber family, paired with a label or icon.
- Error / critical: red family, paired with a label or icon.
- Information: blue family, paired with a label or icon.
- Neutral: theme-aware neutral text and surfaces.

Map and warning severity palettes may be domain-specific. Preserve their established meaning and do not recolour them to match the brand accent. Never communicate severity, status or validation through colour alone.

### 3.3 Typography

- **Default family:** Inter, with a system sans-serif fallback.
- **Technical and tabular values:** system monospace where alignment or precision benefits from it.
- Avoid adding display fonts to ordinary application screens.
- Product-specific font choices may remain only where they serve a documented editorial or functional purpose.

Recommended scale:

| Role | Size | Guidance |
|---|---:|---|
| Display | 40–56px | Marketing and landing pages only |
| Page title | 28–36px | Responsive; avoid oversized app headings |
| Section title | 18–24px | Clear hierarchy |
| Component title | 14–16px | Cards, panels and dialogs |
| Body | 14–16px | Prefer 16px for long-form reading |
| Supporting text | 12–14px | Secondary information |
| Dense metadata | 11–12px | Non-essential labels only |

Use sentence case. Avoid excessive uppercase labels, bold-heavy interfaces and low-contrast microcopy. Numeric output should use tabular figures where supported.

### 3.4 Logo and product identity

Use the approved Helm mark and the relevant product wordmark. Do not redraw, stretch, recolour or add effects to the logo. Maintain adequate clear space and contrast. Product names may be visually distinct, but the shared Helm mark should remain recognisable.

## 4. Themes

### 4.1 Required behaviour

All applications should support:

- **System** — follows the operating system preference.
- **Light** — explicit light appearance.
- **Dark** — explicit dark appearance.

System is the default for new implementations. Existing stored user choices must be respected. Theme preference should persist using the application's established storage mechanism.

Apply the theme before first paint where practical to prevent a flash of the wrong theme. Set the document `color-scheme` to match the active theme so native controls render correctly.

### 4.2 Operational night themes

A dedicated night-watch theme is optional and must be justified by the application's real operational context. Helm.Warning may retain its specialised red night-watch palette because preserving night vision is a domain requirement. It is not the default dark theme and must not be copied into unrelated apps.

Do not use bright red as a generic dark theme. Dark mode should use restrained, low-glare neutral surfaces and accessible text.

### 4.3 Theme implementation

- Use semantic CSS variables / design tokens, not raw colour literals in component styles.
- Keep theme names and stored values backward-compatible unless a reviewed migration is provided.
- Keep CSS and JavaScript token definitions synchronised when both exist.
- Charts, maps, SVGs and canvas-based visuals must respond to the active application theme.
- Test every supported theme, including dialogs, menus, charts, map controls and native form elements.

## 5. Layout and responsive behaviour

Use a mobile-first layout. Breakpoints are guidance, not permission to optimise only for a device category.

| Range | Layout expectation |
|---|---|
| 320–430px | Single-column priority, compact chrome, touch-friendly controls |
| 431–767px | Flexible mobile layout; avoid premature multi-column panels |
| 768–1023px | Tablet layout; two columns only where content remains readable |
| 1024px+ | Desktop navigation and multi-column workspace where useful |

Rules:

- No page-level horizontal overflow at 320px.
- Keep primary tasks visible without excessive scrolling.
- Use a consistent content gutter and align major content edges.
- Constrain long-form reading widths; allow data workspaces and maps to use available width.
- Use sticky headers or bottom navigation only when they improve task continuity and do not obscure content.
- Account for mobile safe areas and virtual keyboards.
- Preserve a logical reading and focus order when columns collapse.
- Avoid fixed-height layouts that clip content or controls when text size increases.

Recommended layout values:

- Spacing base: 4px.
- Common spacing: 4, 8, 12, 16, 24, 32, 48, 64px.
- Standard content width: 1180–1280px for marketing and reading pages.
- Application workspaces may be fluid or wider when data density requires it.
- Standard header height: approximately 56px, subject to the product's navigation needs.

## 6. Shape, borders and elevation

Use a restrained radius hierarchy:

| Element | Recommended radius |
|---|---:|
| Small buttons | 6–8px |
| Inputs and controls | 8–12px |
| Cards and panels | 12–16px |
| Large dialogs / sheets | 16–20px |
| Chips and status pills | Full pill |

Use 1px borders to define surfaces. Default cards should not need a shadow. Reserve elevation for real layering, such as popovers, menus and modal dialogs. Avoid glassmorphism, neumorphism, excessive blur and decorative glow.

Do not change existing product radii solely to match a number in this table if doing so would create inconsistent or cramped controls. The hierarchy and restrained appearance matter more than pixel-level uniformity.

## 7. Shared component standards

### Buttons

- One visually dominant primary action per workflow or action group.
- Secondary actions use quiet neutral, outlined or text treatments.
- Destructive actions must be clearly labelled and visually distinct.
- Disabled controls must look disabled and must not show active hover feedback.
- Minimum interactive height: 44px; icon-only controls should have a 44px hit area.
- Provide visible hover, pressed, focus and disabled states.

### Inputs and forms

- Every field has a persistent visible label or accessible name.
- Place validation feedback beside the relevant field.
- Explain how to correct invalid input; do not rely on colour alone.
- Preserve entered values when validation fails.
- Use suitable input types, autocomplete and input modes.
- Avoid placeholder-only labels.

### Cards and panels

- Use cards to group meaningful content, not to wrap every element.
- Avoid cards nested inside cards without a clear structural reason.
- Keep panel padding and heading alignment consistent.
- Use a recessed surface for grouped controls only when it improves hierarchy.

### Navigation

- Keep primary navigation small and predictable.
- Clearly indicate the active location using more than colour alone.
- Use the same navigation pattern within a product.
- Mobile navigation may use a drawer or bottom bar depending on task frequency; do not force one pattern across all products.

### Tables and data

- Keep column labels clear and sortable state accessible.
- Align numeric values consistently; use tabular figures.
- Preserve units and precision.
- Show empty, loading and error states in the table region.
- On small screens, use deliberate responsive tables, horizontal scrolling within a labelled region, or a list alternative. Never cause the whole page to overflow.

### Dialogs, drawers and menus

- Use dialogs for focused decisions, not as a substitute for navigation.
- Use drawers when users need to retain context, such as editing a map feature.
- Trap focus appropriately, support Escape where safe, restore focus on close and label the dialog.
- Do not place critical actions outside the visible or reachable dialog area.

### Notifications and status

- Use concise, actionable messages.
- Distinguish success, warning, error and informational states semantically.
- Do not use transient toasts as the only record of a critical failure.
- Avoid repeated notifications for the same underlying event.

## 8. Product states

Every user-facing application must deliberately design these states:

1. **Loading:** Explain what is loading when the wait is meaningful; avoid indefinite blank screens.
2. **Empty:** Explain why there is no content and provide a useful next action where possible.
3. **Error:** Use a branded, helpful error view with plain language, a recovery action and a safe route back. Avoid exposing stack traces, secrets or internal implementation details.
4. **Offline / unavailable:** Distinguish local functionality from network-dependent functionality. Do not imply that stale data is current.
5. **Success:** Confirm important completed actions without unnecessary celebration.
6. **Disabled / restricted:** Explain the reason when the user could reasonably expect the control to work.

For navigation failures and unknown routes, provide a product-specific not-found page rather than a raw browser/server error.

## 9. Motion and interaction

- Keep common transitions around 100–200ms.
- Motion should clarify state changes, not decorate the interface.
- Respect `prefers-reduced-motion`.
- Avoid auto-rotating content, scroll-jacking, unnecessary parallax and large animated backgrounds.
- Never delay access to important data or actions for an animation.
- Touch devices must receive equivalent feedback without hover.
- Avoid hover lift or scaling as a universal rule; use the product's established interaction pattern.

## 10. Accessibility baseline

Target WCAG 2.2 AA for all user-facing applications.

- Normal text contrast: at least 4.5:1.
- Large text contrast: at least 3:1.
- Meaningful non-text controls and boundaries: at least 3:1 where required.
- Keyboard access for all interactive functionality.
- Visible focus indicators that are not obscured.
- Correct headings, landmarks, labels and accessible names.
- Status changes announced to assistive technology where appropriate.
- Minimum 44px touch targets as the Helm default.
- No colour-only communication.
- Support browser zoom and increased text size.
- Respect reduced-motion preferences.

Run automated accessibility checks, but also manually test keyboard navigation, focus order, screen-reader names and small-screen behaviour. Automated checks alone do not establish conformance.

## 11. Content and microcopy

Write as a knowledgeable product team speaking clearly to its users.

- Use short, specific labels.
- Prefer concrete instructions over marketing language.
- Use maritime terminology accurately where relevant.
- Explain units, assumptions, data freshness and limitations.
- Avoid generic filler, repetitive introductions and exaggerated claims.
- Do not label a feature as live unless it is available in the deployed product.
- Keep errors actionable and avoid blaming the user.
- Use consistent date, time, number and unit formatting within each product.

## 12. Design token contract

Every application should expose semantic equivalents of these roles, even if its existing variable names differ:

```css
:root {
  /* Theme surfaces */
  --helm-canvas: #FAFAF7;
  --helm-surface: #FFFFFF;
  --helm-surface-subtle: #F0F2EE;

  /* Text */
  --helm-text: #1D211E;
  --helm-text-secondary: #5D665F;

  /* Brand and interaction */
  --helm-accent: #2F6B4F;
  --helm-accent-surface: #DDEFE0;
  --helm-focus: #2F6B4F;

  /* Structure */
  --helm-border: rgb(0 0 0 / 10%);
  --helm-radius-control: 8px;
  --helm-radius-panel: 12px;
  --helm-touch-min: 44px;

  /* Typography and rhythm */
  --helm-font-sans: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --helm-font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
  --helm-space-1: 4px;
  --helm-space-2: 8px;
  --helm-space-3: 12px;
  --helm-space-4: 16px;
  --helm-space-6: 24px;
  --helm-space-8: 32px;
}
```

This is a role contract, not a requirement to rename every existing variable. Map existing variables to these roles where possible. Dark and optional operational themes must override the same semantic roles. Do not paste this example as a second competing token system into an application that already has a well-maintained source of truth.

## 13. Product-specific exceptions

Exceptions are acceptable when they solve a real product problem and are documented.

Examples:

- Helm.Warning may retain a dedicated red night-watch theme and specialised severity colours.
- Helm.Almanac may retain technical monospace presentation for coordinates, bearings, times and calculated values.
- Helm.Ports may retain map-specific size and depth encodings.
- ECDIS may use denser technical layouts where required for route and file operations.
- Seatime may retain calculator-specific numeric emphasis and font scaling.
- Productivity and fasting tools may use task-specific mobile navigation and progress indicators.

An exception must not weaken accessibility, obscure important information or create a conflicting global brand palette. Document the reason, affected components and verification.

## 14. Implementation and governance

### Before changing a UI

1. Read the repository's current design document, theme tokens and shared components.
2. Identify which parts already comply and which are genuine deviations.
3. Reuse existing components and token names where practical.
4. Make the smallest complete change; do not rewrite working screens just to match implementation details.
5. Update the repository's design documentation when the shipped visual system changes.

### Required checks for UI changes

- Build and type checks relevant to the repository.
- Existing unit and component tests.
- Contrast checks for all supported themes.
- Responsive checks at 320px, 390px, 768px, 1024px and a wide desktop viewport.
- Keyboard and visible-focus review.
- Reduced-motion review.
- Loading, empty, error and offline state review where relevant.
- Screenshot or browser review of affected screens.

Do not claim a check passed unless it was actually run.

### Documentation hierarchy

1. This document defines the cross-product Helm standard.
2. Each repository's `design.md` or `DESIGN.md` documents its actual implementation and any approved exceptions.
3. The repository's CSS / TypeScript theme tokens are the implementation source of truth.
4. Agent instructions explain the repository-specific workflow and verification commands.

If implementation and documentation disagree, inspect the shipped code, report the discrepancy and update the relevant source and documentation together. Do not silently treat an aspirational document as proof of implementation.

### Change policy

Changes to shared brand colours, typography, theme behaviour, accessibility baselines or common component rules should update this document first. Product-specific changes should update the local design document and identify whether they are an exception or a proposed improvement to the shared standard.

The standard should evolve from tested improvements, not from periodic wholesale redesigns.

## 15. Audit summary and adoption priorities

The repository review found several established systems that should be reconciled rather than replaced:

| Repository | Existing foundation | Main alignment work |
|---|---|---|
| Helmology | Moss brand, Inter, light/dark tokens, responsive marketing UI | Publish this cross-product contract and keep its own design guide aligned |
| Helm.Ports | Moss palette, semantic tokens, map/table UI, system theme | Confirm theme and component roles match this standard |
| ECDIS | Existing UI guidance and technical workflow constraints | Map current tokens to shared roles; retain technical density where needed |
| Seatime | Ports-inspired light palette, adapted dark theme, mobile-first controls | Reconcile blue accent and theme preference naming without breaking stored preferences |
| Almanac | Geist, blue accent, instrument panels, technical values | Preserve useful instrument patterns; document the blue accent as a product exception or migrate deliberately |
| NAVWARN frontend | Moss tokens, Inter, light/dark/night, strict minimalism | Preserve severity and night-watch semantics; keep public and console token sources synchronised |
| Productivity | Existing theme utility and product-specific styling | Align shared foundations without removing working product-specific themes |
| Fasting | Green health palette, multiple theme/font options, mobile-first layout | Reduce unnecessary theme fragmentation and align common controls while preserving health-specific UX |
| Warning backend / NAVAREA datasets / HydroBharat scraper | Data ingestion, parsing and regional source projects | No shared end-user UI migration; keep operational documentation clear and accurate |
| BOND-VAULT | Cosmic Slate dark maritime ledger interface | Retain its low-light identity; align controls, accessibility, spacing and states |
| Helm Distance (web / desktop) | Dark technical map workspace with Plus Jakarta Sans and IBM Plex Mono | Align semantic roles and interaction patterns; retain map/routing-specific density |
| Legacy NRI archive | Historical Seafarer Calc interface | Reference-only; avoid applying new standards to archived code without an explicit maintenance task |

### Recommended adoption order

1. Use Helmology as the documented brand reference.
2. Align Helm.Ports and ECDIS shared primitives where they already use the Moss foundation.
3. Review Seatime and Almanac accent differences as explicit product decisions; do not perform blind colour replacement.
4. Preserve Helm.Warning's domain-specific night and severity systems while checking shared controls and accessibility.
5. Align Productivity and Fasting at the component and interaction level, not by forcing their workflows into a desktop-style shell.
6. Add a lightweight compliance checklist to future UI pull requests.

**Definition of done:** A Helm application follows the shared brand foundation, uses semantic and accessible theme tokens, behaves consistently across devices, has deliberate product states, and documents any justified product-specific exceptions. Compliance does not require identical layouts or identical frontend technology.
