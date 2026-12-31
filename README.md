# Pluto

A soft editorial Design System built with React, TypeScript, Tailwind CSS v4, and Radix UI.

Designed for content-heavy web applications that need calm visual hierarchy, strong accessibility defaults, and full light/dark mode support.

## Highlights

- **CSS-first tokens (Tailwind v4):** Semantic HSL variables for surfaces, states, and identity accents (`sakura`, `lavender`, `rose-glow`, `deep-wine`, `warm-cream`, `star-gold`).
- **Light & dark themes:** Theme-aware tokens across every primitive and editorial layout pattern.
- **Accessible by default:** Built on Radix UI primitives with keyboard navigation and ARIA semantics.
- **Editorial layout kit:** Purpose-built detail surfaces for profiles, catalogs, articles, and media pages.
- **Minimal runtime overhead:** Self-hosted typography (`Outfit` and `Zen Maru Gothic`) and lightweight styling utilities.

## What's Available (v0.2.1)

- **Tokens (`src/tokens/`):** Color, typography, radius (`--radius` bound to `rounded-lg`), and animation CSS variables.
- **Utilities (`src/utils/`):** `cn` class-merging helper and URL sanitization (`isSafeExternalUrl`, `sanitizeExternalUrl`).
- **Primitives (`src/primitives/`):** 14 core components — `AspectRatio`, `Avatar`, `Badge`, `Button`, `Card`, `Dialog`, `Input`, `Label`, `Select`, `Separator`, `Sheet`, `Skeleton`, `Tabs`, and `Tooltip`.
- **Editorial (`src/editorial/`):** Fully decoupled detail-page kit with router-agnostic links (`href` / `onClick` / `asChild` / `renderLink`), optional `renderImage` slots, and English defaults:
  - Layout & headings: `DetailPageShell`, `DetailSurface`, `DetailHero`, `DetailSection`, `DetailTitle`, `DetailGroupHeading`, `detailEditorialTitleClassName`
  - Metadata & navigation: `DetailMetaGrid`, `DetailMetaItem`, `DetailInlineMeta`, `DetailChipList`, `DetailChip`, `DetailBackLink`, `DetailTabs`, `detailTabId`, `detailPanelId`
  - Media, links & states: `DetailPoster`, `DetailLogo`, `RelatedEntityGrid`, `RelatedEntityCard`, `DetailSocialLinks`, `getDetailSocialLinks`, `DetailLoadingState`, `DetailEmptyState`, `DetailErrorState`, `DetailSectionFallback`

## Getting Started

> Coming soon in v0.5.0 — installation instructions and live component showcase.

## Next Steps

1. **v0.3.0 — Secondary primitives:** Forms and inputs, overlays and menus, and navigation and feedback components.
2. **v0.4.0 — Heavy components:** `Chart`, `Calendar`, `Command`, `Carousel`, `Sidebar`, and `Table`.
3. **v0.5.0 — Showcase & landing page:** First version of the landing page and interactive component showcase.

## License

MIT
