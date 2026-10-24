# CIMO Global design system

Implemented in `src/styles/` (`tokens.css`, `base.css`, `brand.css`, `layout.css`, `sections.css`,
`pages.css`) and brand components in `src/components/brand/`.

## Brand

- **Logo:** an orbit "C" (270° gradient arc) around a globe core, with a satellite node closing the
  gap: a global network that reaches around the client. Wordmark: **CIMO** (Inter 800, +0.06em) over
  **GLOBAL** (Inter 600, +0.42em). Files: `public/images/brand/cimo-global-mark.svg`,
  `public/favicon.svg`, PNG icons, `og-default.png`.
- **Logo animation (`brand.css`):** on load the arc draws (1.1s), the core pops in, the satellite
  travels one full orbit into place, then the wordmark rises in. On hover the satellite takes another
  lap. Everything is static under `prefers-reduced-motion`.
- **Brand artwork (`BrandArt.jsx`):** animated orbit rings, a rotating satellite and a pulsing node
  network on deep navy, masked away from text. It forms the home hero and serves as the fallback for
  any banner photo that hasn't been supplied.
- **Motifs:** rings, nodes and arcs (replacing the reference site's triangles and clipped corners).

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--c-primary` | `#1f4fe0` | Primary buttons, links, focus ring (white text 5.9:1) |
| `--c-primary-700` | `#173bb0` | Hover |
| `--c-accent` | `#12c9a8` | Rules, markers, highlights, primary button on dark (navy text 8.9:1) |
| `--c-accent-600` / `-50` | `#0ea58a` / `#e7fbf7` | Marker strokes / icon tiles |
| `--c-ink` | `#0b1d3a` | Headings, dark cards |
| `--c-text` / `--c-text-muted` | `#22304a` / `#4f5d75` | Body / secondary (6.4:1) |
| `--c-bg` / `--c-bg-muted` / `--c-bg-sunken` | `#fff` / `#f3f6fa` / `#e6ebf3` | Surfaces |
| `--c-dark` / `-2` / `-3` | `#08162e` / `#0f2140` / `#1a2f55` | Dark bands, footer |
| `--c-on-dark` / `-muted` | `#eef3fb` / `#b3c0d6` | Text on dark (9:1) |
| `--grad-brand` | blue → teal | Icon tiles, logo, accents |

## Typography

Inter Variable, self-hosted via `@fontsource-variable/inter` (no third-party font requests).
Fluid scale: display `clamp(2.5rem…4.25rem)`, h1 `clamp(2.25rem…3.5rem)`, h2 `clamp(1.75rem…2.625rem)`,
h3 `clamp(1.19rem…1.44rem)`, lead `clamp(1.06rem…1.25rem)`, body 17px, small 15px, xs 13px.
Headings 700, tight tracking (−0.022em), `text-wrap: balance`.

## Spacing, layout, shape, elevation

- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding `clamp(4rem…7.5rem)`.
- Container 1240px + fluid gutter `clamp(16px…32px)`; narrow container 800px for prose.
- Grids: 2/3/4-column card grids with orphan-avoiding column selection; collapse to 2 at ≤1023px and 1 at ≤639px.
- Breakpoints: 479, 539, 639, 767, 899, 1023, 1199px.
- Radii: 4 / 8 / 14 / 18–24px (cards 14px, bands 20–24px, buttons fully rounded).
- Shadows: `--sh-1` (hairline), `--sh-2` (hover lift), `--sh-3` (floating panels).

## Components

Buttons (primary blue pill; teal on dark; outline; dark; small), arrow links with accent underline,
tags/chips (filter chips use `aria-pressed`), icon cards (Lucide icons in tinted tiles), image cards,
industry cards (gradient icon, animated underline), service-model cards, solution-family panels,
steps (ring markers), capability lists, features list (ring markers), FAQ accordion (`<details>`),
responsibility matrix (sticky header/first column, horizontal scroll region), CTA band (navy with
orbit ring), insight cards, article layout with facts sidebar, forms with error summary.

## Navigation behavior

Sticky header; utility bar scrolls away. Desktop mega menus open on click/Enter, or on mouse
hover with intent delay; Escape or an outside click closes them and focus returns to the toggle.
Active section underline in accent. Below 1024px a slide-in dialog drawer with focus trap, body
scroll lock, accordion sections and Escape to close. Breadcrumbs on all inner pages; "On this page"
table of contents on detail pages; back-to-top button after 1200px of scroll.

## Interaction states

Hover: lift and shadow on cards; arrow nudge on links; underline grow. Focus: 3px `--c-primary`
outline (accent on dark), 3px offset. Motion: 140–220ms with ease `cubic-bezier(.2,.7,.2,1)`; all
animation disabled under reduced motion.
