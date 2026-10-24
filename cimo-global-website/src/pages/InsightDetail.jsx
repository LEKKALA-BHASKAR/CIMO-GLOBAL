import { use, Suspense } from 'react'
import { useParams, Link } from 'react-router'
import { ArrowLeft, Clock, CalendarDays, ExternalLink } from 'lucide-react'
import Breadcrumbs, { breadcrumbJsonLd } from '../components/navigation/Breadcrumbs.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { Prose, CtaBand } from '../components/sections/ContentSections.jsx'
import { RelatedInsights } from '../components/sections/SharedSections.jsx'
import Img from '../components/ui/Img.jsx'
import { loadInsight } from '../lib/content.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { formatDate } from '../lib/format.js'
import { typeLabel } from '../components/cards/InsightCard.jsx'
import { company } from '../data/site.js'
import NotFound from './NotFound.jsx'

// Closing band used on every insight on oxfordcorp.com ("Quality. Commitment. Trust.")
const POST_CTA = {
  title: 'Quality. Commitment. Trust.',
  body: [
    'Whether you want to advance your business or your career, Oxford is here to help. With 40 years’ experience, we know that a great partnership is key to success. Start a conversation today.',
  ],
  primary: { label: 'I’m looking for talent', to: '/contact/hire-talent/' },
  secondary: { label: 'I am talent', to: '/careers/consultant-careers/' },
}

export default function InsightDetail() {
  const { type, slug } = useParams()
  const promise = loadInsight(slug)
  if (!promise) return <NotFound />
  return <Article post={use(promise)} type={type} />
}

function Article({ post, type }) {
  const path = `/insights/${post.type}/${post.slug}/`
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Insights', to: '/insights/' },
    { label: typeLabel(post.type), to: `/insights/?type=${post.type}` },
    { label: post.title },
  ]
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': post.type === 'news-events' ? 'NewsArticle' : 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: company.name },
    publisher: { '@type': 'Organization', name: company.name },
    ...(SITE_URL && post.image ? { image: SITE_URL + post.image, mainEntityOfPage: SITE_URL + path } : {}),
  }
  useHead({
    title: `${post.title} | Oxford`,
    description: post.excerpt,
    path,
    image: post.image,
    type: 'article',
    jsonLd: SITE_URL ? [articleLd, breadcrumbJsonLd(crumbs, SITE_URL)] : articleLd,
  })
  if (type !== post.type) return <NotFound />

  const facts = Object.entries(post.facts || {})

  return (
    <>
      <header className="article-hero">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="article-hero__grid">
            <div className="article-hero__text">
              <p className="article-hero__type"><span className="tag tag--yellow">{typeLabel(post.type)}</span></p>
              <h1>{post.title}</h1>
              {post.excerpt && <p className="article-hero__dek">{post.excerpt}</p>}
              <p className="article-hero__meta">
                <span><CalendarDays aria-hidden="true" /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
                <span><Clock aria-hidden="true" /> {post.readMins} min read</span>
              </p>
              {post.tags.length > 0 && (
                <ul className="chip-list" role="list" aria-label="Topics">
                  {post.tags.map((t) => (
                    <li key={t}><Link className="chip" to={`/insights/?topic=${encodeURIComponent(t)}`}>{t}</Link></li>
                  ))}
                </ul>
              )}
            </div>
            {post.image && (
              <div className="article-hero__media">
                <Img src={post.image} alt={post.imageAlt || ''} priority className="notch notch-lg" />
              </div>
            )}
          </div>
        </div>
      </header>

      <SectionFrame tone="light" type="article">
        <div className={`article-layout${facts.length ? '' : ' article-layout--single'}`}>
          {facts.length > 0 && (
            <aside className="article-facts" aria-label="Engagement details">
              <dl>
                {facts.map(([k, vals]) => (
                  <div key={k} className="article-facts__row">
                    <dt>{k}</dt>
                    <dd>
                      <ul role="list">{vals.map((v) => <li key={v}>{v}</li>)}</ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
          <div className="article-body">
            <Prose s={{ blocks: post.blocks }} />
            <div className="article-source">
              <p>
                Originally published by {company.name} on{' '}
                <time dateTime={post.date}>{formatDate(post.date)}</time>.
              </p>
              <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                <span>View on oxfordcorp.com</span>
                <ExternalLink aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
            <Link to={`/insights/?type=${post.type}`} className="back-link">
              <ArrowLeft aria-hidden="true" /> More {typeLabel(post.type).toLowerCase()} articles
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame tone="muted" type="related-insights">
        <Suspense fallback={<div className="skeleton-row" />}>
          <RelatedInsights s={{ title: 'Related Insights', eyebrow: 'Keep reading', tags: post.tags.length ? post.tags : undefined }} exclude={post.slug} />
        </Suspense>
      </SectionFrame>

      <section className="section section--cta" aria-label="Next steps">
        <div className="container"><CtaBand s={POST_CTA} /></div>
      </section>
    </>
  )
}
