import { use, useState, Suspense } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import home from '../content/home.js'
import Button, { ArrowLink } from '../components/ui/Button.jsx'
import Img from '../components/ui/Img.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { IndustryGrid, SolutionGroups, ServiceModels } from '../components/sections/SharedSections.jsx'
import InsightCard from '../components/cards/InsightCard.jsx'
import { catalog, loadInsightsIndex } from '../lib/content.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { company, companyStats } from '../data/site.js'
import { partnerOrder, industryTag, industryOrder } from '../data/taxonomy.js'

const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  legalName: company.legalName,
  ...(SITE_URL ? { url: SITE_URL + '/', logo: SITE_URL + '/images/brand/oxford-logo.svg' } : {}),
  description: company.description,
  foundingDate: String(company.foundingYear),
  telephone: company.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.headquarters.street,
    addressLocality: company.headquarters.city,
    addressRegion: company.headquarters.region,
    postalCode: company.headquarters.postalCode,
    addressCountry: 'US',
  },
  sameAs: company.social.map((s) => s.href),
})

export default function Home() {
  useHead({ title: home.seo.title, description: home.seo.description, path: '/', image: home.hero.image, jsonLd: orgJsonLd() })

  return (
    <>
      <section className="home-hero on-dark">
        <div className="home-hero__bg" aria-hidden="true">
          <Img src={home.hero.image} alt="" priority />
        </div>
        <div className="container home-hero__inner">
          <div className="home-hero__content">
            <p className="eyebrow">Oxford Global Resources</p>
            <h1 className="home-hero__title">{home.hero.title}</h1>
            {home.hero.body.map((p, i) => <p key={i} className={i === 0 ? 'home-hero__lead' : 'home-hero__text'}>{p}</p>)}
            <div className="btn-row">
              {home.hero.ctas.map((c, i) => (
                <Button key={c.to} to={c.to} variant={i === 0 ? 'primary' : 'outline'}>{c.label}</Button>
              ))}
            </div>
          </div>
        </div>
        <div className="home-proof">
          <div className="container">
            <dl className="home-proof__list">
              {companyStats.slice(0, 4).map((s) => (
                <div key={s.label} className="home-proof__item">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <SectionFrame tone="muted" type="industries">
        <IndustryGrid s={{ eyebrow: 'Industries', title: home.industries.title, intro: home.industries.intro }} />
      </SectionFrame>

      <SectionFrame tone="dark" type="solutions" className="home-solutions">
        <SolutionGroups s={{ eyebrow: 'Solutions', title: home.solutions.title }} />
        <div className="home-solutions__foot">
          <ArrowLink to="/solutions/">Explore all solutions</ArrowLink>
        </div>
      </SectionFrame>

      <SectionFrame tone="light" type="models">
        <ServiceModels />
      </SectionFrame>

      <section className="home-results">
        <div className="home-results__bg" aria-hidden="true">
          <Img src={home.results.image} alt="" />
        </div>
        <div className="container">
          <div className="home-results__panel">
            <p className="eyebrow">Case studies</p>
            <h2>{home.results.title}</h2>
            <p>{home.results.body}</p>
            <Suspense fallback={null}>
              <FeaturedCaseStudies />
            </Suspense>
            <Button to="/insights/?type=case-study" variant="dark">View case studies</Button>
          </div>
        </div>
      </section>

      <SectionFrame tone="dark" type="partners" className="home-partners">
        <SectionHeader eyebrow="Partners" title={home.partners.title} intro={home.partners.intro} align="center" />
        <ul className="partner-row" role="list">
          {partnerOrder.map((slug) => {
            const p = catalog.partners[slug]
            if (!p) return null
            return (
              <li key={slug}>
                <Link to={p.path} className="partner-tile">
                  <Img src={p.logo} alt={p.logoAlt || `${p.title} partner badge`} />
                  <span>{p.title} <ArrowRight aria-hidden="true" /></span>
                </Link>
              </li>
            )
          })}
        </ul>
      </SectionFrame>

      <SectionFrame tone="muted" type="insights">
        <Suspense fallback={<div className="skeleton-row" />}>
          <HomeInsights />
        </Suspense>
      </SectionFrame>

      <SectionFrame tone="light" type="people" className="home-people">
        <SectionHeader eyebrow="Join us" title={home.people.title} />
        <div className="people-grid">
          <Link to="/careers/consultant-careers/" className="people-card">
            <Img src="/images/site/2026-04-consultant-careers-6.webp" alt="" />
            <span className="people-card__body">
              <span className="people-card__kicker">For consultants</span>
              <span className="people-card__title">The Right Opportunity. Right Now.</span>
              <span className="people-card__text">{home.people.consultant}</span>
              <span className="link-arrow">Explore consultant careers <ArrowRight aria-hidden="true" /></span>
            </span>
          </Link>
          <Link to="/careers/careers/" className="people-card">
            <Img src="/images/site/2026-04-internal-careers-2.webp" alt="" />
            <span className="people-card__body">
              <span className="people-card__kicker">Work at Oxford</span>
              <span className="people-card__title">Join Our Winning Team Today.</span>
              <span className="people-card__text">{home.people.internal}</span>
              <span className="link-arrow">Explore internal careers <ArrowRight aria-hidden="true" /></span>
            </span>
          </Link>
        </div>
      </SectionFrame>

      <section className="home-cta">
        <div className="home-cta__bg" aria-hidden="true">
          <Img src="/images/site/2023-07-untitled-design.webp" alt="" />
        </div>
        <div className="container">
          <div className="home-cta__panel">
            <h2>{home.cta.title}</h2>
            <p>{home.cta.body}</p>
            <Button to="/contact/">{home.cta.label}</Button>
          </div>
        </div>
      </section>
    </>
  )
}

function FeaturedCaseStudies() {
  const index = use(loadInsightsIndex())
  const list = index.filter((e) => e.type === 'case-study').slice(0, 3)
  return (
    <ul className="results-list" role="list">
      {list.map((e) => (
        <li key={e.slug}>
          <Link to={`/insights/${e.type}/${e.slug}/`}>
            <span>{e.title}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

const TOPICS = ['All', ...industryOrder.map((s) => industryTag[s])]

function HomeInsights() {
  const index = use(loadInsightsIndex())
  const [topic, setTopic] = useState('All')
  const list = index.filter((e) => topic === 'All' || e.tags.includes(topic)).slice(0, 3)
  const label = (t) => (t === 'Technologies' ? 'Technology' : t)
  return (
    <>
      <SectionHeader eyebrow="Insights" title={home.insights.title} intro={home.insights.intro}>
        <ArrowLink to={topic === 'All' ? '/insights/' : `/insights/?topic=${encodeURIComponent(topic)}`}>View all insights</ArrowLink>
      </SectionHeader>
      <div className="filter-chips" role="group" aria-label="Filter insights by industry">
        {TOPICS.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {label(t)}
          </button>
        ))}
      </div>
      <ul className="insight-grid" role="list" aria-live="polite">
        {list.map((e) => (
          <li key={e.slug}><InsightCard entry={e} /></li>
        ))}
      </ul>
    </>
  )
}
