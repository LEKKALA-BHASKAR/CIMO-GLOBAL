import { use, useState, Suspense } from 'react'
import { Link } from 'react-router'
import { ArrowRight, UserCheck, Users, Workflow, Boxes, Cloud, Server } from 'lucide-react'
import home from '../content/home.js'
import Button, { ArrowLink } from '../components/ui/Button.jsx'
import Img from '../components/ui/Img.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import BrandArt from '../components/brand/BrandArt.jsx'
import { LogoMark } from '../components/brand/Logo.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { IndustryGrid, SolutionGroups, ServiceModels } from '../components/sections/SharedSections.jsx'
import InsightCard from '../components/cards/InsightCard.jsx'
import { catalog, loadInsightsIndex } from '../lib/content.js'
import { hasImage } from '../lib/images.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { company } from '../data/site.js'
import { platformOrder } from '../data/taxonomy.js'

const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  ...(SITE_URL ? { url: SITE_URL + '/', logo: SITE_URL + '/images/brand/cimo-global-mark.svg' } : {}),
  description: company.description,
  ...(company.phone ? { telephone: company.phone } : {}),
  ...(company.email ? { email: company.email } : {}),
  ...(company.social.length ? { sameAs: company.social.map((s) => s.href) } : {}),
})

const MODELS = [
  { icon: UserCheck, title: 'Specialist talent', text: 'Vetted professionals who join your team and contribute quickly.', to: '/services/staffing-services/' },
  { icon: Users, title: 'Co-managed delivery', text: 'Shared execution with your team, with our oversight built in.', to: '/services/co-managed-services/' },
  { icon: Workflow, title: 'Fully managed programs', text: 'We own delivery end to end, so you can focus on outcomes.', to: '/services/fully-managed-services/' },
]
const PLATFORM_ICON = { sap: Boxes, salesforce: Cloud, workday: Users, aws: Server }
const APPROACH = [
  { title: 'Define', text: 'Agree on scope, outcomes, and who owns what before work begins.' },
  { title: 'Match', text: 'Assemble people whose experience fits the problem, not just the job title.' },
  { title: 'Deliver', text: 'Run to a shared reporting rhythm with senior oversight throughout.' },
]

export default function Home() {
  useHead({ title: home.seo.title, description: home.seo.description, path: '/', image: home.hero.image, jsonLd: orgJsonLd() })
  const heroPhoto = hasImage(home.hero.image)

  return (
    <>
      <section className={`home-hero on-dark${heroPhoto ? ' home-hero--photo' : ''}`}>
        <div className="home-hero__bg" aria-hidden="true">
          {heroPhoto && <Img src={home.hero.image} alt="" priority />}
          <BrandArt className="home-hero__art" />
        </div>
        <div className="container home-hero__inner">
          <div className="home-hero__content">
            <p className="eyebrow">CIMO Global</p>
            <h1 className="home-hero__title">{home.hero.title}</h1>
            {home.hero.body.map((p, i) => <p key={i} className={i === 0 ? 'home-hero__lead' : 'home-hero__text'}>{p}</p>)}
            <div className="btn-row">
              {home.hero.ctas.map((c, i) => (
                <Button key={c.to} to={c.to} variant={i === 0 ? 'primary' : 'outline'}>{c.label}</Button>
              ))}
            </div>
          </div>
          {!heroPhoto && (
            <div className="home-hero__emblem" aria-hidden="true">
              <LogoMark size={320} />
            </div>
          )}
        </div>
        <div className="home-proof">
          <div className="container">
            <ul className="home-proof__list" role="list">
              {MODELS.map((m) => (
                <li key={m.title} className="home-proof__item">
                  <m.icon aria-hidden="true" />
                  <span>
                    <Link to={m.to} className="stretched-link">{m.title}</Link>
                    <span className="home-proof__text">{m.text}</span>
                  </span>
                </li>
              ))}
            </ul>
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
          {hasImage(home.results.image) ? <Img src={home.results.image} alt="" /> : <div className="hero-brand-bg"><BrandArt /></div>}
        </div>
        <div className="container">
          <div className="home-results__panel">
            <p className="eyebrow">How we work</p>
            <h2>{home.results.title}</h2>
            <p>{home.results.body}</p>
            <ol className="approach-list">
              {APPROACH.map((a, i) => (
                <li key={a.title}>
                  <span className="approach-list__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span><strong>{a.title}.</strong> {a.text}</span>
                </li>
              ))}
            </ol>
            <Button to="/services/" variant="dark">Compare engagement models</Button>
          </div>
        </div>
      </section>

      <SectionFrame tone="dark" type="platforms" className="home-partners">
        <SectionHeader eyebrow="Platforms" title={home.platforms.title} intro={home.platforms.intro} align="center" />
        <ul className="partner-row" role="list">
          {platformOrder.map((slug) => {
            const p = catalog.platforms[slug]
            if (!p) return null
            const PIcon = PLATFORM_ICON[slug] || Boxes
            return (
              <li key={slug}>
                <Link to={p.path} className="partner-tile">
                  <span className="partner-tile__icon"><PIcon aria-hidden="true" /></span>
                  <span className="partner-tile__name">{p.title.replace(/ Expertise$/, '')}</span>
                  <span className="partner-tile__more">Our expertise <ArrowRight aria-hidden="true" /></span>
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
          <PeopleCard to="/careers/consultant-careers/" image="/images/cimo/page-consultant-careers.webp" kicker="For consultants" title="Consulting assignments that fit" text={home.people.consultant} link="Explore consultant careers" />
          <PeopleCard to="/careers/careers/" image="/images/cimo/page-internal-careers.webp" kicker="Work at CIMO Global" title="Build your career with us" text={home.people.internal} link="Explore careers at CIMO Global" />
        </div>
      </SectionFrame>

      <section className="home-cta on-dark">
        <div className="hero-brand-bg" aria-hidden="true"><BrandArt /></div>
        <div className="container home-cta__inner">
          <div>
            <h2>{home.cta.title}</h2>
            <p>{home.cta.body}</p>
          </div>
          <div className="btn-row">
            <Button to="/contact/">{home.cta.label}</Button>
            <Button to="/contact/hire-talent/" variant="outline">Hire talent</Button>
          </div>
        </div>
      </section>
    </>
  )
}

function PeopleCard({ to, image, kicker, title, text, link }) {
  return (
    <Link to={to} className="people-card">
      {hasImage(image) ? <Img src={image} alt="" /> : <span className="people-card__art" aria-hidden="true"><BrandArt /></span>}
      <span className="people-card__body">
        <span className="people-card__kicker">{kicker}</span>
        <span className="people-card__title">{title}</span>
        <span className="people-card__text">{text}</span>
        <span className="link-arrow">{link} <ArrowRight aria-hidden="true" /></span>
      </span>
    </Link>
  )
}

function HomeInsights() {
  const index = use(loadInsightsIndex())
  const topics = ['All', ...Array.from(new Set(index.flatMap((e) => e.tags))).sort()]
  const [topic, setTopic] = useState('All')
  const list = index.filter((e) => topic === 'All' || e.tags.includes(topic)).slice(0, 3)
  return (
    <>
      <SectionHeader eyebrow="Insights" title={home.insights.title} intro={home.insights.intro}>
        <ArrowLink to={topic === 'All' ? '/insights/' : `/insights/?topic=${encodeURIComponent(topic)}`}>View all insights</ArrowLink>
      </SectionHeader>
      <div className="filter-chips" role="group" aria-label="Filter insights by topic">
        {topics.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t}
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
