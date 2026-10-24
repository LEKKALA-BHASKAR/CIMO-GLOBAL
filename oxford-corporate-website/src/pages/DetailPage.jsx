import { use } from 'react'
import { useParams } from 'react-router'
import PageHero from '../components/sections/PageHero.jsx'
import SectionRenderer, { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { breadcrumbJsonLd } from '../components/navigation/Breadcrumbs.jsx'
import Img from '../components/ui/Img.jsx'
import SmartLink from '../components/ui/SmartLink.jsx'
import { catalog, loadPage } from '../lib/content.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { solutionGroups } from '../data/taxonomy.js'
import { toArray } from '../lib/format.js'
import NotFound from './NotFound.jsx'

const KIND = {
  solutions: { label: 'Solutions', path: '/solutions/' },
  industries: { label: 'Industries', path: '/industries/' },
  services: { label: 'Services', path: '/services/' },
  partners: { label: 'Partners', path: '/partners/' },
}
const RELATED_LABEL = { solutions: 'Solutions', industries: 'Industries', services: 'Service models', partners: 'Technology partners' }

export default function DetailPage({ kind }) {
  const { slug } = useParams()
  const promise = loadPage(kind, slug)
  if (!promise || slug === '_index') return <NotFound />
  return <Detail kind={kind} page={use(promise)} />
}

function Detail({ kind, page }) {
  const k = KIND[kind]
  const path = `${k.path}${page.slug}/`
  const group = page.group && solutionGroups.find((g) => g.id === page.group)
  const crumbs = [{ label: 'Home', to: '/' }, { label: k.label, to: k.path }, { label: page.title }]

  useHead({
    title: page.seo?.title || page.title,
    description: page.seo?.description || page.summary,
    path,
    image: page.hero?.image,
    jsonLd: breadcrumbJsonLd(crumbs, SITE_URL),
  })

  // On-page navigation: titled sections that carry an anchor id
  const toc = page.sections.filter((s) => s.id && s.title && s.type !== 'cta')
  const sections = page.sections
  const ctaIndex = sections.findLastIndex((s) => s.type === 'cta')
  const body = ctaIndex >= 0 ? sections.slice(0, ctaIndex) : sections
  const tail = ctaIndex >= 0 ? sections.slice(ctaIndex) : []
  const related = Object.entries(page.related || {})
    .map(([rk, slugs]) => ({ kind: rk, items: (slugs || []).map((s) => catalog[rk]?.[s]).filter(Boolean) }))
    .filter((r) => r.items.length)

  return (
    <>
      <PageHero
        hero={{ ...page.hero, eyebrow: page.hero.eyebrow || group?.title || k.label }}
        breadcrumbs={crumbs}
        ctas={page.hero.ctas || [{ label: 'Get in Touch', to: '/contact/' }]}
      />

      <SectionFrame tone="light" type="intro" className="intro-band">
        <div className="intro-band__grid">
          <div className="intro-band__text">
            {toArray(page.hero.body).map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>
            ))}
            {page.region && (
              <p className="intro-band__note">
                This capability is presented on Oxford’s international site.{' '}
                <SmartLink to={page.sourceUrl}>View the original page</SmartLink>.
              </p>
            )}
          </div>
          <aside className="intro-band__aside" aria-label="Page overview">
            {page.logo && <Img src={page.logo} alt={page.logoAlt || `${page.title} partner badge`} className="intro-band__logo" />}
            {group && (
              <p className="intro-band__group">
                <span>Solution family</span>
                {group.title}
              </p>
            )}
            {toc.length > 2 && (
              <nav aria-label="On this page" className="toc">
                <p className="toc__title">On this page</p>
                <ul role="list">
                  {toc.map((s) => (
                    <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>
      </SectionFrame>

      <SectionRenderer sections={body} after="light" />

      {related.length > 0 && (
        <SectionFrame tone="muted" type="related" className="related-band">
          <h2 className="related-band__title">Related capabilities</h2>
          <div className="related-band__grid">
            {related.map((r) => (
              <div key={r.kind}>
                <h3 className="related-band__label">{RELATED_LABEL[r.kind]}</h3>
                <ul role="list" className="chip-list">
                  {r.items.map((it) => (
                    <li key={it.path}><SmartLink to={it.path} className="chip">{it.title}</SmartLink></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionFrame>
      )}

      <SectionRenderer sections={tail} />
    </>
  )
}
