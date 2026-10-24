// Content access layer. Page bodies are code-split per page via import.meta.glob and read with
// React's use() inside <Suspense>; the same code path works for client rendering, hydration and
// build-time prerendering (react-dom/static waits for suspended data).
import catalog from '../data/catalog.json'

const modules = {
  solutions: import.meta.glob('../content/solutions/*.js'),
  industries: import.meta.glob('../content/industries/*.js'),
  services: import.meta.glob('../content/services/*.js'),
  platforms: import.meta.glob('../content/platforms/*.js'),
  pages: import.meta.glob('../content/pages/*.js'),
}
const insightBodies = import.meta.glob('../data/insights/posts/*.json', { import: 'default' })

const cache = new Map()
function cached(key, loader) {
  if (!cache.has(key)) {
    const p = loader()
    // expose status so use() can read already-resolved promises synchronously on later renders
    p.then(
      (v) => Object.assign(p, { status: 'fulfilled', value: v }),
      (e) => Object.assign(p, { status: 'rejected', reason: e })
    )
    cache.set(key, p)
  }
  return cache.get(key)
}

export function hasPage(kind, slug) {
  return Boolean(modules[kind]?.[`../content/${kind}/${slug}.js`])
}

export function loadPage(kind, slug) {
  const loader = modules[kind]?.[`../content/${kind}/${slug}.js`]
  if (!loader) return null
  return cached(`${kind}/${slug}`, () => loader().then((m) => m.default))
}

export function loadInsightsIndex() {
  return cached('insights/index', () => import('../data/insights/index.json').then((m) => m.default))
}

export function hasInsight(slug) {
  return Boolean(insightBodies[`../data/insights/posts/${slug}.json`])
}

export function loadInsight(slug) {
  const loader = insightBodies[`../data/insights/posts/${slug}.json`]
  if (!loader) return null
  return cached(`insight/${slug}`, loader)
}

/** Preload everything a URL needs before hydrating, so hydration never suspends. */
export function preloadForPath(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  const jobs = []
  const [a, b, c] = parts
  if (['solutions', 'industries', 'services', 'platforms'].includes(a)) jobs.push(loadPage(a, b || '_index'))
  if (a === 'insights' && c) jobs.push(loadInsight(c))
  const pageEntry = Object.entries(catalog.pages).find(([, v]) => v.path === `/${parts.join('/')}/`)
  if (pageEntry) jobs.push(loadPage('pages', pageEntry[0]))
  // insight listings appear on most templates (home, detail pages, insights)
  jobs.push(loadInsightsIndex())
  return Promise.all(jobs.filter(Boolean))
}

export { catalog }
