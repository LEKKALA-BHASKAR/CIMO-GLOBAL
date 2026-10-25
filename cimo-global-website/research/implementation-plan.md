# Implementation plan and architecture

## Phases (as executed)

1. **Research:** crawled oxfordcorp.com's sitemaps (316 pages, 432 posts), captured navigation,
   templates, forms and imagery; reviewed Robert Half and Quess with headless Chrome (desktop and
   mobile captures, navigation inventories).
2. **Architecture:** React 19 + Vite 8 + React Router 7, content-driven templates, build-time
   prerendering to static HTML.
3. **First build:** an Oxford-faithful draft (all templates, 488 routes) validated the architecture.
4. **Pivot to CIMO Global:** owner clarified the site is for CIMO Global with Oxford as structure
   only. Rebranded everything: new logo and animation, palette, motifs; all copy rewritten as original
   CIMO text by parallel authors against `src/content/REWRITE-BRIEF.md`; Oxford people, figures,
   testimonials, partner badges, offices, regional sites, legal texts, images and 432 posts removed;
   9 original articles written.
5. **Validation:** build, static link and route checks, full-route browser crawl, interaction suite.

## Technology decisions

| Decision | Why |
|---|---|
| React + Vite | Prompt preference; fast builds; small config. |
| React Router 7 (data router) | Nested routes, `createStaticHandler` for prerendering. |
| Build-time prerender (`react-dom/static`) | Every route ships real HTML with unique title/meta/OG tags; deep links work on any static host; content readable without JS. |
| Hydration only when the HTML matches the URL | Query-driven views and host fallbacks render fresh, so there are no hydration mismatches. |
| Content as JS modules + JSON | Source-controlled, reviewable, typed by convention (`SCHEMA.md`); no CMS or backend. |
| Generated catalog (`scripts/build-catalog.mjs`) | Navigation and index pages use lightweight metadata; full page bodies are code-split per page. Also validates cross-links and builds the image manifest. |
| `use()` + Suspense for content | One data path for client, hydration and prerender. |
| Plain CSS with tokens | No framework weight; design tokens map 1:1 to the design system. |
| Lucide icons by name | Consistent icon language; only listed icons are bundled. |
| Self-hosted Inter | No third-party requests at runtime. |
| Missing-image fallback | Banner slots can be filled incrementally without broken images. |

## Directory structure

```
cimo-global-website/
├── public/                 favicon, icons, manifest, _redirects, images/brand, images/cimo (banners)
├── research/               audit, inventories, design system, plan, completion report, source URL lists
├── scripts/
│   ├── build-catalog.mjs   content metadata + validation + image manifest (runs before dev/build)
│   ├── prerender.mjs       renders every route to dist/<route>/index.html, 404.html, robots, sitemap
│   ├── check-links.mjs     static internal-link check over dist
│   └── check-routes.mjs    route/title/description/h1 check over dist
├── src/
│   ├── components/
│   │   ├── brand/          Logo (animated), BrandArt (animated orbit network)
│   │   ├── layout/         Header, MegaPanel, MobileNav, Footer, Layout
│   │   ├── navigation/     Breadcrumbs
│   │   ├── sections/       PageHero, SectionRenderer, ContentSections, SharedSections
│   │   ├── cards/          InsightCard
│   │   ├── forms/          InquiryForm, TalentForm
│   │   └── ui/             Button, SmartLink, Img, Icon, SectionHeader
│   ├── content/            page modules (industries, solutions, services, platforms, pages, home)
│   ├── data/               site.js (company settings), taxonomy, navigation, insights, generated catalog
│   ├── lib/                content loader, head/SEO, image manifest, formatting
│   ├── pages/              Home, DetailPage, ContentPage, Insights, Contact, Search, Sitemap, NotFound
│   ├── styles/             tokens, base, brand, layout, sections, pages
│   ├── routes.jsx, main.jsx (client), entry-server.jsx (prerender)
├── index.html, vite.config.js, vercel.json, package.json
```

## Adding content

- New solution: add `src/content/solutions/<slug>.js` (see `SCHEMA.md`), add the slug to its
  family in `src/data/taxonomy.js`, add a banner `public/images/cimo/solution-<slug>.webp`, then
  `npm run build`. The page, menus, sitemap, search and cross-link validation update automatically.
- New article: add `src/data/insights/posts/<slug>.json` and its entry in `index.json`.
