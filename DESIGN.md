# Design System — Appmigo

<!-- impeccable:design-schema 1 -->

## Visual World

**Tactile Claymorphism** — Sculpted matte clay surfaces over a warm putty canvas (`#EAE4DA`) in light mode and obsidian-plum (`#14121D`) in dark mode, with cobalt (`#2E47FF` / `#637BFF`), coral (`#FF5A36` / `#FF7252`), and pastel-tinted clay tiles (`cobalt`, `coral`, `mint`, `amber`).

## Colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `--color-background` | `#EAE4DA` | `#14121D` | Primary clay canvas |
| `--color-foreground` | `#1B1926` | `#F7F4EF` | Primary ink & headings |
| `--color-card` | `#F8F5F0` | `#211E30` | Elevated clay card surface |
| `--color-muted` | `#DFD8CC` | `#1B1828` | Recessed section & well surface |
| `--color-muted-foreground` | `#544F63` | `#A7A1B8` | Supporting copy & mono labels |
| `--color-border` | `#D2C9BA` | `#322D45` | Subtle dividers |
| `--color-primary` | `#2E47FF` | `#637BFF` | Primary cobalt clay & CTA |
| `--color-secondary` | `#EAE5DD` | `#282438` | Neutral warm clay secondary button |
| `--color-accent` | `#FF5A36` | `#FF7252` | Coral clay highlight |

## Typography

- **Display / Headings (`--font-heading`):** Sora (`600`–`800`, tight tracking `-0.03em`)
- **Body (`--font-body`):** Inter (`400`–`600`, `1.7` line-height)
- **Specs / Metadata (`--font-mono`):** JetBrains Mono (`400`–`500`)

## Components

- **Clay Surfaces (`globals.css`):** `.clay-card`, `.clay-pill`, `.clay-btn-primary`, `.clay-btn-secondary`, and pastel surface tints (`.clay-tint-cobalt`, `.clay-tint-coral`, `.clay-tint-mint`, `.clay-tint-amber`) with dual inner light/shadow bevels.
- **Navigation & Footer (`header.tsx`, `footer.tsx`):** Floating claymorphic header bar and sculptural clay studio dock footer with Play Store CTA and game status tiles.
- **Game Showcases (`game-card.tsx`, `game-showcase-card.tsx`, `games/[slug]/page.tsx`):** `2:1` Google Play feature graphic banners, Play Store app icons, and full screenshot galleries.
