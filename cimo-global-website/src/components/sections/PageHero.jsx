import Breadcrumbs from '../navigation/Breadcrumbs.jsx'
import Button from '../ui/Button.jsx'
import Img from '../ui/Img.jsx'
import BrandArt from '../brand/BrandArt.jsx'
import { hasImage } from '../../lib/images.js'
import { toArray } from '../../lib/format.js'

/**
 * Page hero.
 *  - 'image': full-bleed photo with a navy scrim and orbit accent
 *  - 'brand': navy field with the animated CIMO Global orbit artwork (also the fallback when a photo is missing)
 *  - 'plain': light band for legal/utility pages
 */
export default function PageHero({ hero = {}, breadcrumbs, variant, ctas, meta, children }) {
  let v = variant || (hero.image ? 'image' : 'plain')
  if (v === 'image' && !hasImage(hero.image)) v = 'brand'
  const dark = v === 'image' || v === 'brand'
  const actions = ctas ?? hero.ctas ?? []
  return (
    <section className={`page-hero page-hero--${v}${dark ? ' page-hero--dark on-dark' : ''}`}>
      {v === 'image' && (
        <div className="page-hero__bg" aria-hidden="true">
          <Img src={hero.image} alt="" priority />
        </div>
      )}
      {v === 'brand' && (
        <div className="hero-brand-bg" aria-hidden="true">
          <BrandArt />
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
