import Breadcrumbs from '../navigation/Breadcrumbs.jsx'
import Button from '../ui/Button.jsx'
import Img from '../ui/Img.jsx'
import { toArray } from '../../lib/format.js'

/**
 * Page hero. variant 'image' = full-bleed photo with a dark scrim; 'plain' = light band for
 * utility/legal pages. `ctas` default to a single "Get in Touch" for detail pages.
 */
export default function PageHero({ hero = {}, breadcrumbs, variant, ctas, meta, children }) {
  const v = variant || (hero.image ? 'image' : 'plain')
  const actions = ctas ?? hero.ctas ?? []
  return (
    <section className={`page-hero page-hero--${v}${v === 'image' ? ' on-dark' : ''}`}>
      {v === 'image' && (
        <div className="page-hero__bg" aria-hidden="true">
          <Img src={hero.image} alt="" priority />
        </div>
      )}
      <div className="container page-hero__inner">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-hero__content">
          {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
          <h1 className="page-hero__title">{hero.title}</h1>
          {hero.headline && <p className="page-hero__headline">{hero.headline}</p>}
          {toArray(hero.lead).map((p, i) => <p key={i} className="page-hero__lead">{p}</p>)}
          {meta && <div className="page-hero__meta">{meta}</div>}
          {actions.length > 0 && (
            <div className="btn-row page-hero__actions">
              {actions.map((a, i) => (
                <Button key={a.label} to={a.to} variant={i === 0 ? 'primary' : 'outline'}>{a.label}</Button>
              ))}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
