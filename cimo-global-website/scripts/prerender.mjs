// Prerenders every route into dist/<route>/index.html so each page ships real HTML with unique
// <title>/<meta> tags (SEO, social previews, no-JS readers) and deep links work on any static host.
// Also writes 404.html, robots.txt and (when the deployment URL is known) sitemap.xml.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

// Deployment URL: explicit SITE_URL, else what Netlify / Vercel expose at build time.
const siteUrl = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const { render, catalog, loadInsightsIndex } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const staticRoutes = [
  '/', '/about-us/', '/contact/', '/contact/hire-talent/', '/join-our-network/', '/contact-i-am-talent/',
  '/insights/', '/global/', '/search/', '/sitemap/',
]
const routes = new Set(staticRoutes)
for (const kind of ['industries', 'solutions', 'services', 'partners', 'pages', 'indexes']) {
  for (const e of Object.values(catalog[kind])) routes.add(e.path)
}
const insights = await loadInsightsIndex()
for (const e of insights) routes.add(`/insights/${e.type}/${e.slug}/`)

const fill = (head, html) => template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)

let ok = 0
const failures = []
const started = Date.now()
for (const route of routes) {
  try {
    const { html, head } = await render(route)
    const file = path.join(dist, route, 'index.html')
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, fill(head, html))
    ok++
  } catch (err) {
    failures.push(`${route}: ${err.message}`)
  }
}

// 404 page served by static hosts for unknown URLs
{
  const { html, head } = await render('/__not-found__/')
  await writeFile(path.join(dist, '404.html'), fill(head, html))
}

// Search engines: the /search/ results page and the duplicate legacy talent URL are not indexed
const noIndex = new Set(['/search/', '/contact-i-am-talent/'])
const sitemapRoutes = [...routes].filter((r) => !noIndex.has(r))
const robots = ['User-agent: *', 'Allow: /', 'Disallow: /search/']
if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  const insightDate = Object.fromEntries(insights.map((e) => [`/insights/${e.type}/${e.slug}/`, e.date]))
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapRoutes.map((r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${insightDate[r] || today}</lastmod></url>`),
    '</urlset>',
  ].join('\n')
  await writeFile(path.join(dist, 'sitemap.xml'), xml)
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
} else {
  console.warn('[prerender] SITE_URL not set — skipped sitemap.xml and canonical URLs. Set SITE_URL=https://your-domain to generate them.')
}
await writeFile(path.join(dist, 'robots.txt'), robots.join('\n') + '\n')
await rm(ssrDir, { recursive: true, force: true })

console.log(`[prerender] ${ok}/${routes.size} routes rendered in ${((Date.now() - started) / 1000).toFixed(1)}s${siteUrl ? `; sitemap for ${siteUrl}` : ''}`)
if (failures.length) {
  console.error(`[prerender] ${failures.length} failure(s):\n  ` + failures.join('\n  '))
  process.exit(1)
}
