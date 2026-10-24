// Verifies that every route the site knows about was prerendered, has a unique <title> and
// meta description, and contains exactly one <h1>. Run after `npm run build`.
import { readFile, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const catalog = JSON.parse(await readFile(path.join(root, 'src/data/catalog.json'), 'utf8'))
const insights = JSON.parse(await readFile(path.join(root, 'src/data/insights/index.json'), 'utf8'))
const routes = new Set(['/', '/about-us/', '/contact/', '/contact/hire-talent/', '/join-our-network/', '/insights/', '/search/', '/sitemap/'])
for (const group of Object.values(catalog)) for (const e of Object.values(group)) routes.add(e.path)
for (const e of insights) routes.add(`/insights/${e.type}/${e.slug}/`)

const titles = new Map()
const problems = []
for (const r of routes) {
  const file = path.join(root, 'dist', r, 'index.html')
  try { await access(file) } catch { problems.push(`${r}: not prerendered`); continue }
  const html = await readFile(file, 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  const h1s = (html.match(/<h1[\s>]/g) || []).length
  if (!title) problems.push(`${r}: missing <title>`)
  if (!desc) problems.push(`${r}: missing meta description`)
  if (h1s !== 1) problems.push(`${r}: ${h1s} <h1> elements`)
  if (/oxford/i.test(html)) problems.push(`${r}: contains "Oxford"`)
  if (title) titles.set(title, [...(titles.get(title) || []), r])
}
for (const [t, rs] of titles) if (rs.length > 1 && !rs.every((x) => x.startsWith('/search'))) problems.push(`duplicate title "${t}" on ${rs.join(', ')}`)
console.log(`[routes] ${routes.size} routes checked`)
if (problems.length) { console.error(problems.map((p) => '  ' + p).join('\n')); process.exit(1) }
console.log('[routes] all routes prerendered with a unique title, description and one <h1>')
