# Pluto

A soft editorial Design System built with React, TypeScript, Tailwind CSS v4, and Radix UI.

Designed for content-heavy web applications that need calm visual hierarchy, strong accessibility defaults, and full light/dark mode support.

## Highlights

- **CSS-first tokens (Tailwind v4):** Semantic HSL variables for surfaces, states, and identity accents (`sakura`, `lavender`, `rose-glow`, `deep-wine`, `warm-cream`, `star-gold`).
- **Light & dark themes:** Theme-aware tokens across every primitive and editorial layout pattern.
- **Accessible by default:** Built on Radix UI primitives with keyboard navigation and ARIA semantics.
- **Editorial layout kit:** Purpose-built detail surfaces for profiles, catalogs, articles, and media pages.
- **Minimal runtime overhead:** Self-hosted typography (`Outfit` and `Zen Maru Gothic`) and lightweight styling utilities.

## Architecture

- `tokens/` — Color, typography, radius, and animation tokens (CSS variables).
- `primitives/` — Core UI components (`Button`, `Badge`, `Dialog`, `Tabs`, `Select`, `Input`, `Sheet`, `Tooltip`, etc.).
- `editorial/` — Composable page patterns:
  - `DetailPageShell` & `DetailSurface`
  - `DetailHero`
  - `DetailTabs`
  - `DetailSection`
  - `DetailMetaGrid` & `DetailInlineMeta`
  - `DetailChipList`
  - `DetailSocialLinks`
  - `DetailStates` (skeleton, error, and empty states)

## Getting Started

> Coming soon in v1.0.0 — installation instructions and live component showcase.

## Roadmap (v1.0)

- [ ] Decouple navigation links (`href` / `onClick` / `asChild`)
- [ ] Replace app-specific i18n calls with optional text props and English defaults
- [ ] Accept generic image URLs across media components
- [ ] Add interactive showcase with fictional sample data
- [ ] Publish documentation site

## License

MIT
