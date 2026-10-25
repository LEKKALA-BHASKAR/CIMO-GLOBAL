# CIMO Global website

Static, multi-page corporate website for **CIMO Global**, a professional services and talent
solutions company. Built with React 19, Vite 8 and React Router 7, and prerendered to plain HTML for
fast, SEO-friendly static hosting.

## Requirements

Node.js 20.19 or newer (tested on Node 25) and npm.

## Commands

```bash
npm install          # install dependencies
npm run dev          # local dev server at http://localhost:5173
npm run build        # production build → dist/ (catalog → client → SSR → prerender all routes)
npm run preview      # serve dist/ at http://localhost:4173
npm test             # after a build: internal link check + route/SEO check
```

To generate canonical URLs, Open Graph URLs and `sitemap.xml`, build with the public domain:

```bash
SITE_URL=https://www.example.com npm run build
```

On Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) and Netlify (`URL`) the domain is picked up automatically.

## Deploying

The build output is a folder of static files: `dist/`.

- **Vercel:** set the project root to `cimo-global-website`. `vercel.json` sets the build command,
  output directory and trailing-slash URLs.
- **Netlify:** base directory `cimo-global-website`, build command `npm run build`, publish
  directory `dist`. `public/_redirects` serves the 404 page for unknown paths.
- **Any static host (S3/CloudFront, GitHub Pages, Nginx):** upload `dist/`. Each route is
  `dist/<route>/index.html`; configure `404.html` as the error document.

## Editing the site

| What | Where |
|---|---|
| Company contact details, legal name, social links | `src/data/site.js` (empty values are hidden site-wide) |
| Page copy | `src/content/**` (format: `src/content/SCHEMA.md`, voice: `src/content/REWRITE-BRIEF.md`) |
| Menus and footer | `src/data/navigation.js`, `src/data/taxonomy.js` |
| Articles | `src/data/insights/` |
| Banner photos | `public/images/cimo/<key>.webp` (keys in `research/page-inventory.md`); missing banners show animated brand artwork |
| Colors, type, spacing | `src/styles/tokens.css` (see `research/design-system.md`) |
| Logo | `src/components/brand/Logo.jsx`, `public/images/brand/` |

`npm run catalog` lists any referenced banner image that hasn't been added yet.

## Forms

The contact, hire-talent and talent-network forms validate in the browser and show a clear
demonstration message; **they do not send data**. Before launch, connect them to a form service or
CRM in `src/components/forms/Forms.jsx` (`useDemoForm` → `onSubmit`) and update the privacy policy.

## Documentation

See `research/`: website audit, page and content inventories, design system, implementation plan
and the completion report.
