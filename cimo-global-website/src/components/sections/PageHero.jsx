import Breadcrumbs from '../navigation/Breadcrumbs.jsx'
import Button from '../ui/Button.jsx'
import Img from '../ui/Img.jsx'
import { hasImage } from '../../lib/images.js'
import { toArray } from '../../lib/format.js'

/**
 * Page hero (editorial). With a photo: text left, rounded photo right on a warm band.
 * Without one (or variant 'plain'): a text-led hero. 'brand' is kept as an alias of the text hero.
 */
export default function PageHero({ hero = {}, breadcrumbs, variant, ctas, meta, children }) {
  const bg = variant !== 'plain' && hasImage(hero.bgImage)
  const photo = !bg && variant !== 'plain' && hasImage(hero.image)
  const actions = ctas ?? hero.ctas ?? []
  return (
    <section className={`page-hero${photo ? ' page-hero--photo' : ' page-hero--text'}${variant === 'plain' ? ' page-hero--plain' : ''}${bg ? ' page-hero--bg' : ''}`}>
      {bg && (
        <div className="page-hero__bg" aria-hidden="true">
          <Img src={hero.bgImage} alt="" priority />
        </div>
      )}
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-hero__grid">
          <div className="page-hero__content">
            {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
            <h1 className="page-hero__title">{hero.title}</h1>
            {hero.headline && <p className="page-hero__headline">{hero.headline}</p>}
            {toArray(hero.lead).map((p, i) => <p key={i} className="page-hero__lead">{p}</p>)}
            {meta && <div className="page-hero__meta">{meta}</div>}
            {actions.length > 0 && (
              <div className="btn-row page-hero__actions">
                {actions.map((a, i) => (
                  <Button key={a.label} to={a.to} variant={i === 0 ? 'primary' : 'soft'}>{a.label}</Button>
                ))}
              </div>
            )}
            {children}
          </div>
          {photo && (
            <div className="page-hero__media">
              <Img src={hero.image} alt={hero.imageAlt || ''} priority />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
