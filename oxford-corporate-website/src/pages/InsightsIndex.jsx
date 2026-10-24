import { use, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { Search, X } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import InsightCard from '../components/cards/InsightCard.jsx'
import { loadInsightsIndex } from '../lib/content.js'
import { useHead } from '../lib/head.jsx'
import { insightTypes, insightTopics } from '../data/taxonomy.js'

const PER_PAGE = 12

export function matchesQuery(e, q) {
  if (!q) return true
  const hay = `${e.title} ${e.excerpt} ${e.tags.join(' ')}`.toLowerCase()
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))
}

export default function InsightsIndex() {
  const index = use(loadInsightsIndex())
  const [params, setParams] = useSearchParams()
  const type = params.get('type') || ''
  const topic = params.get('topic') || ''
  const q = params.get('q') || ''
  const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1)
  const resultsRef = useRef(null)

  const typeLabel = insightTypes.find((t) => t.id === type)?.label
  useHead({
    title: typeLabel ? `${typeLabel} | Insights | Oxford` : 'Insights: Case Studies, Blogs & News | Oxford',
    description:
      'Explore practical insights and real-world case studies drawn from hands-on delivery experience across industries.',
    path: '/insights/',
    image: '/images/site/2023-07-latest-insights3.webp',
  })

  const counts = useMemo(() => {
    const c = {}
    for (const e of index) c[e.type] = (c[e.type] || 0) + 1
    return c
  }, [index])

  const filtered = useMemo(
    () => index.filter((e) => (!type || e.type === type) && (!topic || e.tags.includes(topic)) && matchesQuery(e, q)),
    [index, type, topic, q]
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, pages)
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const update = (patch, { scroll = false } = {}) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) (v ? next.set(k, v) : next.delete(k))
    if (!('page' in patch)) next.delete('page')
    setParams(next, { preventScrollReset: true, replace: !scroll })
    if (scroll) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Insights',
          title: 'Latest Insights',
          headline: 'Practical insights and real-world case studies drawn from hands-on delivery experience across industries.',
          image: '/images/site/2023-07-latest-insights3.webp',
        }}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
      />

      <SectionFrame tone="light" type="insights-browse">
        <form className="insight-filters" role="search" aria-label="Filter insights" onSubmit={(e) => { e.preventDefault(); update({ q: new FormData(e.currentTarget).get('q').trim() }) }}>
          <div className="field field--search">
            <label htmlFor="insight-q">Search insights</label>
            <div className="input-icon">
              <Search aria-hidden="true" />
              <input id="insight-q" name="q" type="search" defaultValue={q} key={q} placeholder="e.g. SAP, validation, Epic" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="insight-topic">Industry or partner</label>
            <select id="insight-topic" value={topic} onChange={(e) => update({ topic: e.target.value })}>
              <option value="">All topics</option>
              {insightTopics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn--dark">Search</button>
        </form>

        <div className="type-tabs" role="group" aria-label="Filter by content type">
          <button type="button" className="chip" aria-pressed={!type} onClick={() => update({ type: '' })}>
            All <span className="chip__count">{index.length}</span>
          </button>
          {insightTypes.filter((t) => counts[t.id]).map((t) => (
            <button key={t.id} type="button" className="chip" aria-pressed={type === t.id} onClick={() => update({ type: t.id })}>
              {t.label} <span className="chip__count">{counts[t.id]}</span>
            </button>
          ))}
        </div>

        <div ref={resultsRef} className="results-bar" aria-live="polite">
          <p>
            <strong>{filtered.length}</strong> {filtered.length === 1 ? 'result' : 'results'}
            {q && <> for “{q}”</>}
            {topic && <> in {topic}</>}
          </p>
          {(type || topic || q) && (
            <button type="button" className="btn btn--sm btn--outline" onClick={() => setParams(new URLSearchParams(), { preventScrollReset: true })}>
              <X aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>

        {shown.length ? (
          <ul className="insight-grid insight-grid--browse" role="list">
            {shown.map((e, i) => (
              <li key={e.slug}><InsightCard entry={e} headingLevel={2} priority={i < 3} /></li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <h2>No insights match those filters</h2>
            <p>Try a broader search term or clear the filters to see all {index.length} insights.</p>
          </div>
        )}

        {pages > 1 && (
          <nav className="pagination" aria-label="Insights pages">
            <button type="button" className="btn btn--sm btn--outline" disabled={current === 1} onClick={() => update({ page: String(current - 1) }, { scroll: true })}>
              Previous
            </button>
            <ol>
              {pageList(current, pages).map((p, i) =>
                p === '…' ? (
                  <li key={`gap${i}`} aria-hidden="true" className="pagination__gap">…</li>
                ) : (
                  <li key={p}>
                    <button type="button" className="pagination__page" aria-current={p === current ? 'page' : undefined} aria-label={`Page ${p}`} onClick={() => update({ page: String(p) }, { scroll: true })}>
                      {p}
                    </button>
                  </li>
                )
              )}
            </ol>
            <button type="button" className="btn btn--sm btn--outline" disabled={current === pages} onClick={() => update({ page: String(current + 1) }, { scroll: true })}>
              Next
            </button>
          </nav>
        )}
      </SectionFrame>
    </>
  )
}

function pageList(cur, total) {
  const set = new Set([1, total, cur - 1, cur, cur + 1].filter((p) => p >= 1 && p <= total))
  const arr = [...set].sort((a, b) => a - b)
  const out = []
  arr.forEach((p, i) => {
    if (i && p - arr[i - 1] > 1) out.push('…')
    out.push(p)
  })
  return out
}
