import { useState, useId } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import home from '../content/home.js'
import Button from '../components/ui/Button.jsx'
import Img from '../components/ui/Img.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { ServiceModels } from '../components/sections/SharedSections.jsx'
import { catalog } from '../lib/content.js'
import { hasImage } from '../lib/images.js'
import { useHead, SITE_URL } from '../lib/head.jsx'
import { company } from '../data/site.js'
import { homeIndustryOrder as industryOrder, solutionGroups } from '../data/taxonomy.js'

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

// Redesign copy (original to CIMO Global)
const WHY = [
  { title: 'People matched to the problem', text: 'We look past job titles to the experience a piece of work actually needs, then put that expertise in place quickly.' },
  { title: 'A model that fits your situation', text: 'Add one specialist, share delivery with your team, or hand us the whole program. You choose how much control to keep.' },
  { title: 'Oversight you can see', text: 'Clear scope, an agreed reporting rhythm, and senior attention throughout, so progress and issues are never a surprise.' },
]

export default function Home() {
  useHead({ title: home.seo.title, description: home.seo.description, path: '/', image: home.hero.image, jsonLd: orgJsonLd() })

  return (
    <>
      <section className={`home-hero${hasImage(home.hero.image) ? ' home-hero--photo' : ''}`}>
        {hasImage(home.hero.image) && (
          <div className="home-hero__bg" aria-hidden="true">
            <Img src={home.hero.image} alt="" priority />
          </div>
        )}
        <div className="container home-hero__inner">
          <div className="home-hero__content">
            <h1 className="home-hero__title">
              <strong>{home.hero.title}</strong>
            </h1>
            <p className="home-hero__headline">{home.hero.headline}</p>
            <p className="home-hero__lead">{home.hero.body[0]}</p>
            <div className="btn-row">
              <Button to="/contact/hire-talent/">Hire talent</Button>
              <Button to="/join-our-network/" variant="outline">Find your next role</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="audience" aria-label="How we can help">
        <div className="container audience__grid">
          <Link to="/services/" className="audience__card">
            <span className="audience__kicker">For organizations</span>
            <span className="audience__title">Specialists, shared delivery teams, or complete programs.</span>
            <span className="link-arrow">Explore engagement models <ArrowRight aria-hidden="true" /></span>
          </Link>
          <Link to="/careers/consultant-careers/" className="audience__card">
            <span className="audience__kicker">For professionals</span>
            <span className="audience__title">Consulting assignments that put your expertise to work.</span>
            <span className="link-arrow">Explore consultant careers <ArrowRight aria-hidden="true" /></span>
          </Link>
        </div>
      </section>

      <SectionFrame tone="light" type="why" className="why">
        <div className="why__grid">
          <h2 className="why__title">Why <strong>CIMO Global</strong></h2>
          <ol className="why__list">
            {WHY.map((w, i) => (
              <li key={w.title}>
                <span className="why__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SectionFrame>

      <Marquee />

      <SectionFrame tone="muted" type="industries">
        <IndustryTabs />
      </SectionFrame>

      <SectionFrame tone="light" type="models">
        <ServiceModels s={{ title: 'Three Flexible Ways to Work With Us' }} />
      </SectionFrame>

      <section className="section section--cta" aria-label="Next steps">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__text">
              <h2>{home.cta.title}</h2>
              <p>{home.cta.body}</p>
            </div>
            <div className="cta-band__actions btn-row">
              <Button to="/contact/">{home.cta.label}</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Decorative scrolling band of capability names (every item is also linked elsewhere on the page)
function Marquee() {
  const items = solutionGroups.flatMap((g) => g.slugs).filter((s) => catalog.solutions[s]).map((s) => catalog.solutions[s].title)
  const group = (hidden) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((t) => <span key={t} className="marquee__item">{t}</span>)}
    </div>
  )
  return (
    <div className="marquee">
      <p className="visually-hidden">CIMO Global capabilities include {items.slice(0, -1).join(', ')} and {items.at(-1)}.</p>
      <div className="marquee__track" aria-hidden="true">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

function IndustryTabs() {
  const [active, setActive] = useState(industryOrder[0])
  const base = useId().replace(/[^a-zA-Z0-9]/g, '')
  const list = industryOrder.map((s) => catalog.industries[s]).filter(Boolean)
  const cur = catalog.industries[active]
  const tab = home.industries.tabs?.[active]
  const onKey = (e) => {
    const i = industryOrder.indexOf(active)
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = industryOrder[(i + 1) % industryOrder.length]
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = industryOrder[(i - 1 + industryOrder.length) % industryOrder.length]
    if (next) {
      e.preventDefault()
      setActive(next)
      document.getElementById(`${base}-tab-${next}`)?.focus()
    }
  }
  return (
    <div className="ind-tabs">
      <h2 className="ind-tabs__title">{home.industries.title}</h2>
      <p className="section-head__intro">{home.industries.intro}</p>
      <div className="ind-tabs__list" role="tablist" aria-label="Industries" onKeyDown={onKey}>
        {list.map((ind) => (
          <button
            key={ind.slug}
            id={`${base}-tab-${ind.slug}`}
            role="tab"
            type="button"
            aria-selected={active === ind.slug}
            aria-controls={`${base}-panel`}
            tabIndex={active === ind.slug ? 0 : -1}
            className="ind-tabs__tab"
            onClick={() => setActive(ind.slug)}
          >
            {ind.title}
          </button>
        ))}
      </div>
      {cur && (
        <div key={cur.slug} id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${cur.slug}`} className={`ind-tabs__panel${tab?.focus || hasImage(cur.heroImage) || cur.highlights?.length ? ' ind-tabs__panel--photo' : ''}`}>
          <div className="ind-tabs__text">
            {(tab?.headline || cur.headline) && <p className="ind-tabs__headline">{tab?.headline || cur.headline}</p>}
            {(tab?.body || [cur.summary]).map((p) => <p key={p}>{p}</p>)}
          </div>
          {tab?.focus ? (
            <div className="ind-tabs__focus">
              <p className="ind-tabs__focus-title">Areas of focus</p>
              <ul role="list">
                {tab.focus.map((f) => <li key={f.title}>{f.title}</li>)}
              </ul>
            </div>
          ) : hasImage(cur.heroImage) ? (
            <div className="ind-tabs__media"><Img src={cur.heroImage} alt="" /></div>
          ) : (
            cur.highlights?.length > 0 && (
              <div className="ind-tabs__focus">
                <p className="ind-tabs__focus-title">Areas of focus</p>
                <ul role="list">
                  {cur.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            )
          )}
        </div>
      )}
    </div>
  )
}
