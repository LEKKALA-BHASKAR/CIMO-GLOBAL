// Static link check over the prerendered build: every internal href/src in every page must resolve
// to a file in dist/. Run after `npm run build`.
import { readdir, readFile, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
const pages = []
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) await walk(p)
    else if (e.name.endsWith('.html')) pages.push(p)
  }
}
await walk(dist)

const exists = async (p) => access(p).then(() => true, () => false)
async function resolves(url) {
  const clean = decodeURIComponent(url.split(/[?#]/)[0])
  if (!clean) return true
  const target = path.join(dist, clean)
  if (clean.endsWith('/')) return exists(path.join(target, 'index.html'))
  return (await exists(target)) || exists(path.join(target, 'index.html'))
}

const broken = new Map()
const external = new Set()
let checked = 0
for (const file of pages) {
  const html = await readFile(file, 'utf8')
  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:)?\/\//.test(url)) { external.add(url); continue }
    if (/^(mailto:|tel:|#|data:)/.test(url)) continue
    checked++
    if (!(await resolves(url))) {
      const from = '/' + path.relative(dist, file)
      broken.set(`${url}`, [...(broken.get(url) || []), from])
    }
    void attr
  }
}
console.log(`[links] ${pages.length} pages, ${checked} internal links/assets checked, ${external.size} external URLs`)
if (external.size) console.log('[links] external:', [...external].sort().join(', '))
if (broken.size) {
  for (const [url, from] of broken) console.error(`  BROKEN ${url}  (on ${from.slice(0, 3).join(', ')}${from.length > 3 ? ', …' : ''})`)
  process.exit(1)
}
console.log('[links] no broken internal links')
