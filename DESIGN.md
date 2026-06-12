# Design

## Theme
**Los Santos After Dark** — vice-neon, dark-only (committed, not a toggle). Near-black charcoal surfaces, off-white ink, electric cyan as the brand identity, a hot-magenta→sunset accent that supplies the "Los Santos at night" voice. CRT/scanline texture and selective neon glow on the moments that matter (hero, the live terminal). The site reads like a builder's tool seen at 2am.

## Color (OKLCH; dark-only)
| Role | Value | Use |
|---|---|---|
| `--background` | `oklch(0.16 0.015 264)` | page base (near-black charcoal, faint blue) |
| `--surface` / `--card` | `oklch(0.20 0.018 264)` | raised panels |
| `--surface-2` | `oklch(0.24 0.02 264)` | inputs, hover |
| `--foreground` (ink) | `oklch(0.97 0.01 250)` | body + headings (≥4.5:1) |
| `--muted-foreground` | `oklch(0.72 0.02 250)` | secondary text (still ≥4.5:1 on bg) |
| `--primary` (cyan) | `oklch(0.78 0.15 195)` | brand, links, primary CTA, terminal cursor |
| `--accent-magenta` | `oklch(0.65 0.26 6)` (~#ff2d7e) | the Los Santos accent |
| `--accent-sunset` | `oklch(0.74 0.18 55)` (~#ff8a3d) | gradient partner (glows/borders only) |
| `--border` | `oklch(0.30 0.02 264)` | hairlines |

Accent gradient = magenta→sunset, used in **glows, borders, underlines, the cursor** — never `background-clip:text` (banned). Cyan carries identity; magenta is the spark.

## Typography
- **Display:** `Anton` — ultra-condensed black billboard caps. Hero + section headers only. letter-spacing ≥ -0.02em, `text-wrap: balance`.
- **Body:** `Geist` (variable). All prose, UI, buttons.
- **Mono:** `Geist Mono` — terminal, code, file trees, eyebrow labels (mono labels are register-true here, not costume).
- Scale: fluid `clamp()`, ratio ≥1.25. Hero display ≤ ~6rem. Light-on-dark gets +0.05 line-height.

## Motion
- One orchestrated hero load: staggered reveal + a typing terminal that "writes" a resource (respects reduced-motion → shows final state instantly).
- Neon glow pulse only on the hero mark and terminal cursor. Hover lifts on interactive cards.
- Ease-out-expo curves. Every animation has a `prefers-reduced-motion` fallback (crossfade/instant). Reveals enhance already-visible content.

## Components / Layout
- Kill identical card grids: features become an asymmetric editorial-tech layout; ox modules a horizontal "stack bar"; pricing a committed table with one drenched featured tier.
- Backgrounds carry atmosphere: a faint dot/scanline grid + a radial neon dusk behind the hero (not a flat color).
- shadcn primitives retained (button/card/badge/input/accordion) but re-skinned via tokens; buttons gain a cyan glow on the primary variant.
- z-index scale: dropdown → sticky → modal → toast → tooltip.

## Imagery
Product-as-imagery: the **live terminal** writing a resource is the hero visual (canvas/DOM, not a stock photo). File-tree output, neon code. No stock photography needed for a dev tool; the machine working is the image.
