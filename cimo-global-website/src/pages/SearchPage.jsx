import { use, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Search } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import InsightCard from '../components/cards/InsightCard.jsx'
import { catalog, loadInsightsIndex } from '../lib/content.js'
import { useHead } from '../lib/head.jsx'
import { matchesQuery } from './InsightsIndex.jsx'

const SECTION_LABEL = { solutions: 'Solution', industries: 'Industry', services: 'Service', partners: 'Partner', pages: 'Page', indexes: 'Overview' }
const EXTRA = [
  { title: 'Contact', path: '/contact/', summary: 'Get in touch with Oxford, find office locations across the United States and Europe.', kind: 'pages' },
  { title: 'Hire Talent', path: '/contact/hire-talent/', summary: 'Tell us about your project — from an individual specialist to a full project solutions team.', kind: 'pages' },
  { title: 'Join Our Network', path: '/join-our-network/', summary: 'Connect with an Oxford recruiter about consulting opportunities that match your goals.', kind: 'pages' },
  { title: 'Global Locations', path: '/global/', summary: 'Regional Oxford websites and offices across North America and Europe.', kind: 'pages' },
  { title: 'Insights', path: '/insights/', summary: 'Case studies, blogs, news and industry commentary.', kind: 'indexes' },
]

function pageEntries() {
  const out = []
  for (const kind of ['industries', 'solutions', 'services', 'partners', 'pages', 'indexes']) {
    for (const e of Object.values(catalog[kind])) out.push({ kind, title: e.title, path: e.path, summary: e.summary || e.seo?.description || '', headline: e.headline || '' })
  }
  return [...out, ...EXTRA]
}

function score(e, words) {
  const t = e.title.toLowerCase()
  const body = `${e.summary} ${e.headline}`.toLowerCase()
  let s = 0
  for (const w of words) {
    if (t.includes(w)) s += 5
    else if (body.includes(w)) s += 1
    else return 0
  }
  return s
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = (params.get('q') || '').trim()
  const index = use(loadInsightsIndex())
  useHead({ title: q ? `Search: ${q} | Oxford` : 'Search | Oxford', description: 'Search Oxford Global Resources pages and insights.', path: '/search/', noindex: true })

  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const pages = useMemo(() => {
    if (!words.length) return []
    return pageEntries()
      .map((e) => ({ e, s: score(e, words) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.e)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])
  const insights = useMemo(() => (words.length ? index.filter((e) => matchesQuery(e, q)) : []), [index, q])

  return (
    <>
      <PageHero hero={{ eyebrow: 'Search', title: 'Search Oxford' }} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Search' }]} variant="plain">
        <form
          role="search"
          className="site-search"
          onSubmit={(e) => {
            e.preventDefault()
            const v = new FormData(e.currentTarget).get('q').trim()
            setParams(v ? { q: v } : {})
          }}
        >
          <label htmlFor="site-q" className="visually-hidden">Search pages and insights</label>
          <div className="input-icon input-icon--lg">
            <Search aria-hidden="true" />
            <input id="site-q" name="q" type="search" defaultValue={q} key={q} placeholder="Search solutions, industries, insights…" autoFocus />
          </div>
          <button type="submit" className="btn">Search</button>
        </form>
      </PageHero>

      <SectionFrame tone="light" type="search-results">
        <div aria-live="polite">
          {!q ? (
            <div className="search-suggest">
              <p className="muted">Popular searches:</p>
              <ul className="chip-list" role="list">
                {['SAP', 'Cybersecurity', 'Clinical', 'Validation', 'Epic', 'Energy', 'Workday', 'Change management'].map((s) => (
                  <li key={s}><Link className="chip" to={`/search/?q=${encodeURIComponent(s)}`}>{s}</Link></li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <p className="results-bar"><strong>{pages.length + insights.length}</strong>&nbsp;results for “{q}”</p>
              {pages.length > 0 && (
                <section aria-labelledby="res-pages" className="search-group">
                  <h2 id="res-pages" className="search-group__title">Pages <span className="chip__count">{pages.length}</span></h2>
                  <ul className="search-results" role="list">
                    {pages.map((e) => (
                      <li key={e.path} className="search-result">
                        <span className="tag">{SECTION_LABEL[e.kind]}</span>
                        <h3><Link to={e.path}>{e.title}</Link></h3>
                        {e.summary && <p>{e.summary}</p>}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {insights.length > 0 && (
                <section aria-labelledby="res-insights" className="search-group">
                  <h2 id="res-insights" className="search-group__title">Insights <span className="chip__count">{insights.length}</span></h2>
                  <ul className="insight-grid" role="list">
                    {insights.slice(0, 12).map((e) => <li key={e.slug}><InsightCard entry={e} /></li>)}
                  </ul>
                  {insights.length > 12 && (
                    <p className="search-more"><Link className="link-arrow" to={`/insights/?q=${encodeURIComponent(q)}`}>See all {insights.length} matching insights</Link></p>
                  )}
                </section>
              )}
              {!pages.length && !insights.length && (
                <div className="empty-state">
                  <h2>No results for “{q}”</h2>
                  <p>Check the spelling or try a broader term. You can also <Link to="/contact/">contact our team</Link>.</p>
                </div>
              )}
            </>
          )}
        </div>
      </SectionFrame>
    </>
  )
}
