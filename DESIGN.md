# Helmology design system

**Status:** Phase 1 foundation for the premium website redesign  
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

## Theme behaviour

- Preserve `.dark` semantic token overrides.
- Preserve the existing `ThemeProvider`, storage key and pre-hydration theme script.
- Do not derive theme from scroll position or add another theme system.

## Implementation notes

- Token values are implemented in `src/index.css`; no new runtime dependency or component abstraction is introduced.
- Shared button sizing and feedback are implemented in `src/components/ui/button.tsx`.
- Existing page markup and current label styles are intentionally left unchanged in this phase; page-level adoption happens in later redesign phases.
- No application, API, backend, data, routing or deployment behaviour is changed.

## Evidence and open items

- Live brand extraction confirmed Inter, `#FAFAF7`, `#2F6B4F`, `#DDEFE0`, a shadcn/Tailwind implementation and the existing compass mark.
- Source inspection confirmed the same Moss palette and a functioning semantic light/dark token system.
- The Taste Skill 2.5.1 system reference informs spacing, typography, restrained colour, consistent components, 44px controls and reduced-motion handling.
- The skill's executable dealer/checker/gate has not been run in this environment; do not report a Taste Skill gate pass until it is run against a browser build.
- Contrast assertions exist in the repository's design history, but the referenced test path was not present on the current `main` tree; run the actual project test/build pipeline in the verification phase.
