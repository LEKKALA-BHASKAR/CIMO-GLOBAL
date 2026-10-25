# CIMO Global design system: editorial corporate

Chosen by the owner after the first CIMO version (navy/teal, glowing network art) was rejected as
"generic AI". Direction: editorial corporate, closest in spirit to Robert Half. Bright white
pages, large light headlines, one deep brand color, real photography, thin rules instead of boxes,
very few icons, generous whitespace. Implemented in `src/styles/` (`tokens.css`, `base.css`,
`brand.css`, `layout.css`, `sections.css`, `pages.css`).

## Brand

- **Logo:** a ruby rounded-square monogram containing a white "C" drawn as an open arc, with a node
  at its opening (one firm reaching around the client), beside the wordmark **CIMO** (Manrope 800)
  **Global** (Manrope 400, warm grey). Files: `src/components/brand/Logo.jsx`,
  `public/images/brand/cimo-global-mark.svg`, `public/favicon.svg`, PNG icons, `og-default.png`.
- **Logo animation:** the tile settles in (scale and rotate), the C draws, the node pops, and the
  wordmark slides up from behind a mask (about 1.4s total). On hover the C turns once. All of it is
  disabled under `prefers-reduced-motion`.
- **No decorative generated art.** Pages without a photo use a text-led hero; nothing fakes imagery.

## Color

| Token | Value | Use |
|---|---|---|
| `--c-brand` | `#9b1b30` ruby | Primary buttons, links, logo, numerals, active states (white text 8.3:1) |
| `--c-brand-700` | `#7a1426` | Hover, CTA panel |
| `--c-brand-50` / `-100` | `#f7ebed` / `#efd5da` | Secondary (soft) buttons, highlights |
| `--c-ink` | `#1a1a1a` | Headings |
| `--c-text` / `--c-text-muted` | `#2d2b29` / `#5f5a54` | Body / secondary (6.6:1) |
| `--c-bg` / `--c-bg-warm` / `--c-bg-warm-2` | `#fff` / `#f5f3f0` / `#ece8e3` | Page / soft panels |
| `--c-line` / `--c-line-strong` | `#e7e3dd` / `#cfc8bf` | Rules |
| `--c-dark` | `#1d1b1a` | Footer |

## Typography

Manrope Variable, self-hosted. Display and h1/h2 use **weight 300** with tight tracking (−0.025 to
−0.035em). Bold emphasis inside headlines (e.g. "**Talent and Delivery** for the Work That Matters
Most"). h3/h4 use 650. Scale: display `clamp(2.75rem…5rem)`, h1 `clamp(2.5rem…4rem)`, h2
`clamp(2rem…3.1rem)`, body 17px, line-height 1.65.

## Layout and shape

- Container 1240px; gutter `clamp(16px…40px)`; section padding `clamp(4rem…7.25rem)`.
- "Muted" sections are **soft rounded panels** (warm grey, 32px radius) set inside the page rather
  than full-bleed bands, which gives a calm, editorial rhythm.
- Cards are **editorial columns**: a thin top rule, an optional small ruby line icon, a title and
  text. No boxes, shadows or icon tiles. Hovering turns the rule and title ruby.
- Photos: 20–32px radius. Buttons: pill. Shadows only on floating elements (audience cards).
- Section eyebrows are hidden; headlines carry each section. Heroes keep a small ruby eyebrow.

## Key components

Home: full-bleed photo hero with left scrim, overlapping audience cards (organizations /
professionals), "Why CIMO Global" numbered list, **industry tab panel** (keyboard-accessible tabs
showing each industry's headline, summary and focus areas or photo), engagement models, five-column
solution index, platform list with oversized names, insights, ruby CTA panel.
Inner pages: split hero (text + rounded photo, or text-only), intro band with on-page TOC, numbered
features list, steps with light numerals, capability lists with ruby dash bullets, FAQ, responsibility
matrix with Client / Shared / CIMO Global pills, related-capability chips.

## Interaction and accessibility

Pill nav items with warm hover; active section in ruby with a dot. Mega menus (click/keyboard/
hover-intent; Escape and outside click close; focus returns). Mobile drawer with focus trap and scroll
lock. Focus ring 2px ruby (white on dark). Motion 150–260ms; reduced-motion respected.

## Motion

Implemented in `src/styles/motion.css` and `src/lib/reveal.js`. Easing `cubic-bezier(0.16, 1, 0.3, 1)`.

| Where | What happens |
|---|---|
| Logo | Tile settles, the C draws, node pops, wordmark reveals; C turns once on hover |
| Home hero | Photo eases out of a slow zoom (2.8s); headline, intro and buttons rise in sequence; audience cards slide up last |
| Inner page hero | Eyebrow, title, headline and buttons rise in sequence; the photo unmasks from a rounded inset |
| Scroll reveal | Section headings, cards, list items, steps, FAQ rows, panels fade and rise as they enter the viewport, staggered 80ms between siblings; images unmask |
| Scroll-linked | Section photos drift subtly while scrolling (browsers with scroll-driven animations) |
| Capabilities marquee | Slow infinite band of solution names on the homepage; pauses on hover |
| Header | Compacts from 80px to 66px with a soft shadow after scrolling |
| Navigation | Each page reached by client navigation fades in; mega-menu items cascade; mobile menu items slide in |
| Industry tabs | Active underline draws in; panel and focus areas rise in on change |
| Micro-interactions | Button press scale and hover glow, arrow nudges, card lift, list indents, image zoom on hover |

Safeguards: content visible on first paint is never hidden (no flicker); the hidden reveal state only
applies after JavaScript runs, so no-JS visitors and crawlers see everything; reveal state uses data
attributes React doesn't manage, so re-renders never re-hide content; every animation is disabled
under `prefers-reduced-motion` (the marquee becomes a static wrapped list).
