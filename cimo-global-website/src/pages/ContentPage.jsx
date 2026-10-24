import { use } from 'react'
import PageHero from '../components/sections/PageHero.jsx'
import SectionRenderer, { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { breadcrumbJsonLd } from '../components/navigation/Breadcrumbs.jsx'
import { loadPage } from '../lib/content.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { toArray } from '../lib/format.js'

/**
 * Generic template for landing pages (src/content/<kind>/_index.js) and standalone pages
 * (src/content/pages/*.js): hero, optional intro paragraphs, then sections.
 */
export default function ContentPage({ kind, name, path, parent, heroVariant }) {
  const page = use(loadPage(kind, name))
  const crumbs = [{ label: 'Home', to: '/' }, ...(parent ? [parent] : []), { label: page.title }]
  const isLegal = page.sections.length === 1 && page.sections[0].type === 'prose'

  useHead({
    title: page.seo?.title || page.title,
    description: page.seo?.description || page.summary,
    path,
    image: page.hero?.image,
    jsonLd: breadcrumbJsonLd(crumbs, SITE_URL),
  })

  const body = toArray(page.hero?.body)
  const updated = page.updated && <p className="legal-meta">Last updated: {page.updated}{page.effective ? ` · Effective ${page.effective}` : ''}</p>

  return (
    <>
      <PageHero hero={page.hero} breadcrumbs={crumbs} variant={heroVariant || (isLegal ? 'plain' : undefined)} meta={updated} />
      {body.length > 0 && (
        <SectionFrame tone="light" type="intro" className="intro-band">
          <div className="intro-band__text intro-band__text--wide">
            {body.map((p, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
          </div>
        </SectionFrame>
      )}
      <SectionRenderer sections={page.sections} after={body.length ? 'light' : 'muted'} />
      {isLegal && page.sourceUrl && (
        <SectionFrame tone="muted" type="source" className="section--tight">
          <p className="source-note">
            This page reproduces the text published at{' '}
            <a href={page.sourceUrl} target="_blank" rel="noopener noreferrer">{page.sourceUrl.replace('https://', '')}<span className="visually-hidden"> (opens in a new tab)</span></a>. The published version is authoritative.
          </p>
        </SectionFrame>
      )}
    </>
  )
}
