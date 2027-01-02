# Pluto

A soft editorial Design System built with React, TypeScript, Tailwind CSS v4, and Radix UI.

Designed for content-heavy web applications that need calm visual hierarchy, strong accessibility defaults, and full light/dark mode support.

**Live showcase:** [https://rian-io.github.io/pluto-ui/](https://rian-io.github.io/pluto-ui/)

## Highlights

- **CSS-first tokens (Tailwind v4):** Semantic HSL variables for surfaces, states, and identity accents (`sakura`, `lavender`, `rose-glow`, `deep-wine`, `warm-cream`, `star-gold`).
- **Light & dark themes:** Theme-aware tokens across every primitive and editorial layout pattern.
- **Accessible by default:** Built on Radix UI primitives with keyboard navigation and ARIA semantics.
- **Editorial layout kit:** Purpose-built detail surfaces for profiles, catalogs, articles, and media pages.
- **Minimal runtime overhead:** Self-hosted typography (`Outfit` and `Zen Maru Gothic`) and lightweight styling utilities.

## What's Available (v0.5.0)

- **Showcase (`site/`):** Public landing page and interactive component showcase deployed to GitHub Pages with live light/dark switching, token swatches, primitive demos, and a decoupled editorial example.
- **Tokens (`src/tokens/`):** Color (including the `chart-1` to `chart-5` palette and the `sidebar-*` surfaces), typography, radius (`--radius` bound to `rounded-lg`), and animation CSS variables (including `accordion-down`, `accordion-up`, `fade-in`, and `caret-blink`).
- **Utilities (`src/utils/`):** `cn` class-merging helper and URL sanitization (`isSafeExternalUrl`, `sanitizeExternalUrl`), exported from the package root.
- **Primitives (`src/primitives/`):** 45 components re-exported from the package root:
  - Core (14): `AspectRatio`, `Avatar`, `Badge`, `Button`, `Card`, `Dialog`, `Input`, `Label`, `Select`, `Separator`, `Sheet`, `Skeleton`, `Tabs`, and `Tooltip`.
  - Forms & inputs (9): `Checkbox`, `Form`, `InputOTP`, `RadioGroup`, `Slider`, `Switch`, `Textarea`, `Toggle`, and `ToggleGroup`.
  - Overlays & menus (6): `AlertDialog`, `ContextMenu`, `Drawer`, `DropdownMenu`, `HoverCard`, and `Popover`.
  - Navigation, layout & feedback (10): `Accordion`, `Alert`, `Breadcrumb`, `Collapsible`, `Menubar`, `NavigationMenu`, `Pagination`, `Progress`, `ScrollArea`, and `Sonner`.
  - Heavy components (6): `Calendar`, `Carousel`, `Chart`, `Command`, `Sidebar`, and `Table`. Also available as [separate entry points](#importing-heavy-components).
- **Editorial (`src/editorial/`):** Fully decoupled detail-page kit with router-agnostic links (`href` / `onClick` / `asChild` / `renderLink`), optional `renderImage` slots, and English defaults:
  - Layout & headings: `DetailPageShell`, `DetailSurface`, `DetailHero`, `DetailSection`, `DetailTitle`, `DetailGroupHeading`, `detailEditorialTitleClassName`
  - Metadata & navigation: `DetailMetaGrid`, `DetailMetaItem`, `DetailInlineMeta`, `DetailChipList`, `DetailChip`, `DetailBackLink`, `DetailTabs`, `detailTabId`, `detailPanelId`
  - Media, links & states: `DetailPoster`, `DetailLogo`, `RelatedEntityGrid`, `RelatedEntityCard`, `DetailSocialLinks`, `getDetailSocialLinks`, `DetailLoadingState`, `DetailEmptyState`, `DetailErrorState`, `DetailSectionFallback`

## Getting Started

1. Install the package alongside its peer dependencies:

```bash
bun add github:rian-io/pluto-ui#v0.5.0
```

2. Import the token stylesheet in your Tailwind CSS v4 entry file:

```css
@import "tailwindcss";
@import "@rian-io/pluto-ui/tokens";
```

3. Import primitives, editorial components, or utilities from the package root (or use a heavy subpath entry point):

```tsx
import {
  Button,
  Card,
  DetailHero,
  sanitizeExternalUrl,
} from "@rian-io/pluto-ui";
```

Explore every token and component live at [https://rian-io.github.io/pluto-ui/](https://rian-io.github.io/pluto-ui/).

## Importing Heavy Components

Every component can be imported from the package root. The root import is tree-shakeable in production builds. The six heavy components also have their own entry points, useful for lazy loading and for keeping development servers and tests light:

```tsx
import { Button, Card } from "@rian-io/pluto-ui";
import { Calendar } from "@rian-io/pluto-ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@rian-io/pluto-ui/carousel";
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@rian-io/pluto-ui/chart";
import { Command, CommandInput, CommandList } from "@rian-io/pluto-ui/command";
import {
  Sidebar,
  SidebarProvider,
  useSidebar,
} from "@rian-io/pluto-ui/sidebar";
import { Table, TableBody, TableRow } from "@rian-io/pluto-ui/table";
```

- **Chart** wraps [Recharts](https://recharts.org): import chart shapes such as `BarChart` and `Bar` from `recharts`, and add it to your app's own dependencies.
- **Sidebar** saves its open state in a `sidebar_state` cookie when the user toggles it. To restore it on load, read the cookie and pass the value to `SidebarProvider` as `defaultOpen`.

## Peer Dependencies

| Package              | Version   | Used by           |
| -------------------- | --------- | ----------------- |
| `react`, `react-dom` | `^19.0.0` | Everything        |
| `tailwindcss`        | `^4.0.0`  | Tokens and styles |
| `react-hook-form`    | `^7.94.0` | `Form`            |
| `next-themes`        | `^0.4.6`  | `Sonner`          |

## Local Showcase Development

```bash
cd site
bun install
bun run dev
```

## Next Steps

1. **v0.6.0 — Full-page examples:** Real-world page compositions showcasing heavy components (`Calendar`, `Carousel`, `Chart`, `Command`, `Sidebar`, `Table`).
2. **v0.7.0 — Theme variants:** Green, blue, red, and yellow palettes in light and dark modes, with a theme switcher.
3. **v1.0.0 — Stabilization:** Final API review and production-ready release.

## License

MIT
