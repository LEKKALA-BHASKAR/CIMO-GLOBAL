// Compiles lightweight metadata (titles, summaries, card fields) from every content module into
// src/data/catalog.json, so navigation and index pages don't have to bundle full page content.
// Also validates cross-links and image paths. Runs automatically before `dev` and `build`.
import { readdir, writeFile, access, stat } from 'node:fs/promises'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = path.join(root, 'src/content')
const kinds = {
  solutions: '/solutions/',
  industries: '/industries/',
  services: '/services/',
  platforms: '/platforms/',
}
// standalone pages: module name → route
export const pageRoutes = {
  'about-us': '/about-us/',
  'consultant-careers': '/careers/consultant-careers/',
  'internal-careers': '/careers/careers/',
  'terms-of-use': '/terms-of-use/',
  'privacy-policy': '/privacy-policy/',
  'applicant-cybersecurity': '/hiring-notice-cybersecurity-tips-for-consultants/',
  jobs: '/all-jobs/',
}

const pick = (m, keys) => Object.fromEntries(keys.filter((k) => m[k] !== undefined).map((k) => [k, m[k]]))
const problems = []
const images = new Set()
const collectImages = (obj) => {
  if (!obj || typeof obj !== 'object') return
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string' && v.startsWith('/images/')) images.add(v)
    else if (typeof v === 'object') collectImages(v)
    if (typeof v === 'string' && /oxfordcorp\.com|\/images\/site\//.test(v)) problems.push(`legacy reference: ${v}`)
    void k
  }
}

async function load(file) {
  const url = pathToFileURL(file).href + `?t=${Date.now()}`
  return (await import(url)).default
}

const catalog = { solutions: {}, industries: {}, services: {}, platforms: {}, pages: {}, indexes: {} }

for (const [kind, base] of Object.entries(kinds)) {
  const dir = path.join(contentDir, kind)
  let files = []
  try { files = (await readdir(dir)).filter((f) => f.endsWith('.js')) } catch { continue }
  for (const f of files) {
    const m = await load(path.join(dir, f))
    collectImages(m)
    if (f === '_index.js') {
      catalog.indexes[kind] = { path: base, ...pick(m, ['title', 'seo', 'summary']), heroImage: m.hero?.image }
      continue
    }
    const slug = f.replace(/\.js$/, '')
    if (m.slug !== slug) problems.push(`${kind}/${f}: slug "${m.slug}" does not match filename`)
    catalog[kind][slug] = {
      path: `${base}${slug}/`,
      ...pick(m, ['slug', 'title', 'summary', 'group', 'iconName', 'cardText', 'cardImage', 'cardBody', 'seo', 'insightTags']),
      heroImage: m.hero?.image,
      headline: m.hero?.headline,
      // first capability/focus card titles, used for previews (e.g. homepage industry tabs)
      highlights: (m.sections || []).find((s) => s.type === 'cards')?.items?.slice(0, 6).map((i) => i.title),
    }
  }
}

for (const [name, route] of Object.entries(pageRoutes)) {
  const file = path.join(contentDir, 'pages', `${name}.js`)
  try { await access(file) } catch { problems.push(`missing page module: pages/${name}.js`); continue }
  const m = await load(file)
  collectImages(m)
  catalog.pages[name] = { path: route, ...pick(m, ['title', 'summary', 'seo', 'updated']), heroImage: m.hero?.image }
}

// Validate related slugs
for (const kind of Object.keys(kinds)) {
  const dir = path.join(contentDir, kind)
  let files = []
  try { files = (await readdir(dir)).filter((f) => f.endsWith('.js') && f !== '_index.js') } catch { continue }
  for (const f of files) {
    const m = await load(path.join(dir, f))
    for (const [rk, slugs] of Object.entries(m.related || {})) {
      for (const s of slugs || []) if (!catalog[rk]?.[s]) problems.push(`${kind}/${f}: related.${rk} → unknown slug "${s}"`)
    }
  }
}

// Image manifest: which referenced images exist. Missing ones render brand artwork instead.
const present = []
const missing = []
for (const img of images) {
  try { await access(path.join(root, 'public', img)); present.push(img) } catch { missing.push(img) }
}
try {
  for (const f of await readdir(path.join(root, 'public/images/cimo'))) if (f.endsWith('.webp')) present.push(`/images/cimo/${f}`)
} catch { /* folder may not exist yet */ }
await writeFile(path.join(root, 'src/data/images.json'), JSON.stringify([...new Set(present)].sort()))
if (missing.length) console.warn(`[catalog] ${missing.length} referenced image(s) not supplied yet (brand artwork shown instead):\n  - ` + missing.sort().join('\n  - '))
void stat

await writeFile(path.join(root, 'src/data/catalog.json'), JSON.stringify(catalog, null, 1))
const counts = Object.entries(catalog).map(([k, v]) => `${k}: ${Object.keys(v).length}`).join(', ')
console.log(`[catalog] ${counts}; ${images.size} images referenced`)
if (problems.length) {
  console.warn(`[catalog] ${problems.length} problem(s):\n  - ` + problems.join('\n  - '))
  if (process.env.STRICT_CONTENT) process.exit(1)
}
