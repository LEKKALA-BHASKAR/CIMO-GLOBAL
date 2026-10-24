import { use } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader.jsx'
import { ArrowLink } from '../ui/Button.jsx'
import Img from '../ui/Img.jsx'
import Icon from '../ui/Icon.jsx'
import InsightCard from '../cards/InsightCard.jsx'
import { catalog, loadInsightsIndex } from '../../lib/content.js'
import { industryOrder, serviceOrder, solutionGroups, offMenuSolutions } from '../../data/taxonomy.js'
import { serviceModelsIntro } from '../../data/site.js'
import { hasImage } from '../../lib/images.js'
import BrandArt from '../brand/BrandArt.jsx'

export function ServiceModels({ s = {} }) {
  return (
    <>
      <SectionHeader
        eyebrow={s.eyebrow || 'How we engage'}
        title={s.title || 'Three Ways to Work With Us'}
        intro={s.intro || serviceModelsIntro}
      />
      <ul className="model-grid" role="list">
        {serviceOrder.map((slug, i) => {
          const m = catalog.services[slug]
          if (!m) return null
          return (
            <li key={slug} className="model-card">
              <div className="model-card__media">
                {hasImage(m.cardImage) ? <Img src={m.cardImage} alt="" /> : <div className="model-card__art"><BrandArt /></div>}
                <span className="model-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="model-card__body">
                <h3><Link to={m.path} className="stretched-link">{m.title}</Link></h3>
                {(m.cardBody || [m.summary]).map((p, j) => <p key={j}>{p}</p>)}
                <span className="card__more" aria-hidden="true">Explore {m.title} <ArrowRight /></span>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function SolutionGroups({ s = {} }) {
  const groups = solutionGroups.filter((g) => !s.groups || s.groups.includes(g.id))
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow || 'Solutions'} title={s.title || 'Solutions Across Technology, Science, and Operations'} intro={s.intro} />
      <div className={`sol-groups sol-groups--${groups.length}`}>
        {groups.map((g) => (
          <div key={g.id} className="sol-group">
            <div className="sol-group__head">
              <h3>{g.title}</h3>
              <p>{g.description}</p>
            </div>
            <ul className="sol-group__list" role="list">
              {g.slugs
                .filter((slug) => catalog.solutions[slug] && (s.showAll || !offMenuSolutions.includes(slug)))
                .map((slug) => (
                  <li key={slug}>
                    <Link to={catalog.solutions[slug].path}>
                      <span>{catalog.solutions[slug].title}</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}

export function IndustryGrid({ s = {} }) {
  return (
    <>
      <SectionHeader
        eyebrow={s.eyebrow || 'Industries'}
        title={s.title || 'Industries We Serve'}
        intro={s.intro}
        align={s.align}
      />
      <ul className="industry-grid" role="list">
        {industryOrder.map((slug) => {
          const ind = catalog.industries[slug]
          if (!ind) return null
          return (
            <li key={slug} className="industry-card">
              {ind.iconName && <span className="industry-card__icon"><Icon name={ind.iconName} /></span>}
              <h3 className="industry-card__title">
                <Link to={ind.path} className="stretched-link">{ind.title}</Link>
              </h3>
              <p className="industry-card__text">{ind.cardText || ind.summary}</p>
              <span className="industry-card__more" aria-hidden="true">Explore <ArrowRight /></span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function RelatedInsights({ s = {}, exclude }) {
  const index = use(loadInsightsIndex())
  const tags = s.tags || []
  const limit = s.limit || 3
  let list = index.filter((e) => e.slug !== exclude && (!tags.length || e.tags.some((t) => tags.includes(t))))
  if (s.types) list = list.filter((e) => s.types.includes(e.type))
  list = list.slice(0, limit)
  if (!list.length) return null
  const query = tags.length === 1 ? `?topic=${encodeURIComponent(tags[0])}` : ''
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow || 'Insights'} title={s.title || 'Latest Insights'} intro={s.intro}>
        <ArrowLink to={`/insights/${query}`}>View all insights</ArrowLink>
      </SectionHeader>
      <ul className="insight-grid" role="list">
        {list.map((e) => (
          <li key={e.slug}><InsightCard entry={e} /></li>
        ))}
      </ul>
    </>
  )
}

/** Solutions landing: every solution family with per-solution descriptions and quick-jump tabs. */
export function SolutionCatalog({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <nav className="family-jump" aria-label="Solution families">
        <ul role="list">
          {s.groups.map((g) => {
            const meta = solutionGroups.find((x) => x.id === g.id)
            return <li key={g.id}><a href={`#family-${g.id}`}>{meta?.title}</a></li>
          })}
        </ul>
      </nav>
      <div className="families">
        {s.groups.map((g) => {
          const meta = solutionGroups.find((x) => x.id === g.id)
          return (
            <section key={g.id} id={`family-${g.id}`} className="family" aria-labelledby={`family-${g.id}-title`}>
              <div className="family__head">
                <h3 id={`family-${g.id}-title`}>{meta?.title}</h3>
                <p>{g.description}</p>
              </div>
              <ul className="family__list" role="list">
                {g.items.map((it) => {
                  const sol = catalog.solutions[it.slug]
                  if (!sol) return null
                  return (
                    <li key={it.slug} className="family-card">
                      <h4><Link to={sol.path} className="stretched-link">{sol.title}</Link></h4>
                      <p>{it.text || sol.summary}</p>
                      {sol.region && <span className="tag">{sol.region}</span>}
                      <span className="card__more" aria-hidden="true">Learn more <ArrowRight /></span>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
