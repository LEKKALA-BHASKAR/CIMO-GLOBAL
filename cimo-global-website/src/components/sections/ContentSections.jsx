import { Fragment, useId } from 'react'
import { Plus, Quote as QuoteIcon } from 'lucide-react'
import SmartLink from '../ui/SmartLink.jsx'
import Button, { ArrowLink } from '../ui/Button.jsx'
import Img from '../ui/Img.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import Icon from '../ui/Icon.jsx'
import { toArray, slugify } from '../../lib/format.js'

/** Replace occurrences of link texts inside a string with links. */
export function RichText({ text, links }) {
  if (!links?.length) return text
  const parts = []
  let rest = text
  let key = 0
  while (rest) {
    let best = null
    for (const l of links) {
      const i = rest.indexOf(l.text)
      if (i >= 0 && (!best || i < best.i)) best = { i, l }
    }
    if (!best) { parts.push(rest); break }
    if (best.i) parts.push(rest.slice(0, best.i))
    parts.push(<SmartLink key={key++} to={best.l.to}>{best.l.text}</SmartLink>)
    rest = rest.slice(best.i + best.l.text.length)
  }
  return parts
}

const Paras = ({ items, className }) => toArray(items).map((p, i) => <p key={i} className={className}>{p}</p>)

export function Split({ s }) {
  const side = s.imageSide || 'right'
  return (
    <div className={`split split--image-${side}${s.image ? '' : ' split--text-only'}`}>
      <div className="split__text">
        {s.eyebrow && <p className="eyebrow">{s.eyebrow}</p>}
        {s.title && <h2>{s.title}</h2>}
        <div className="split__body">
          <Paras items={s.intro} className="lead" />
          <Paras items={s.body} />
        </div>
        {s.bullets && (
          <ul className="check-list split__bullets">
            {s.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
        {s.cta && (
          <div className="split__cta">
            <Button to={s.cta.to} variant={s.cta.variant || 'outline'}>{s.cta.label}</Button>
          </div>
        )}
      </div>
      {s.image && (
        <div className={`split__media${s.imageFit === 'contain' ? ' split__media--contain' : ''}`}>
          <Img src={s.image} alt={s.imageAlt || ''} className="notch notch-lg" />
        </div>
      )}
      {s.gallery?.length > 0 && (
        <ul className="gallery" role="list" aria-label={`${s.title || 'Photo'} gallery`}>
          {s.gallery.map((g) => (
            <li key={g}><Img src={g} alt="" /></li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Column count that avoids a single orphaned card on the last row. */
function pickColumns(n, preferred, variant) {
  let cols = preferred || (n % 4 === 0 && variant !== 'image' ? 4 : n === 2 ? 2 : 3)
  if (n > cols && n % cols === 1) {
    if (cols < 4 && n % (cols + 1) !== 1) cols += 1
    else if (cols > 2 && n % (cols - 1) !== 1) cols -= 1
  }
  return Math.min(cols, Math.max(n, 1))
}

export function Cards({ s }) {
  const variant = s.variant || 'plain'
  const cols = pickColumns(s.items.length, s.columns, variant)
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <ul className={`card-grid card-grid--${cols} cards--${variant}`} role="list">
        {s.items.map((it, i) => (
          <li key={it.title || i} className={`card card--${variant}${it.to ? ' card--link' : ''}`}>
            {variant === 'image' && it.image && (
              <div className="card__media"><Img src={it.image} alt={it.imageAlt || ''} /></div>
            )}
            <div className="card__body">
              {it.icon && <span className="card__icon-wrap"><Icon name={it.icon} /></span>}
              {!it.icon && variant === 'icon' && it.image && <Img src={it.image} alt="" className="card__icon" width="56" height="56" />}
              {variant === 'plain' && s.numbered && <span className="card__index">{String(i + 1).padStart(2, '0')}</span>}
              {it.title && (
                <h3 className="card__title">
                  {it.to ? <SmartLink to={it.to} className="stretched-link">{it.title}</SmartLink> : it.title}
                </h3>
              )}
              {it.text && <p className="card__text">{it.text}</p>}
              <Paras items={it.body} className="card__text" />
              {it.list && (
                <ul className="check-list card__list">
                  {it.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
              {it.to && <span className="card__more" aria-hidden="true">Learn more →</span>}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Steps({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <ol className={`steps steps--${Math.min(s.items.length, 5)}`}>
        {s.items.map((it, i) => (
          <li key={it.title} className="step">
            <span className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="step__title">{it.title.replace(/^\d+\.\s*/, '')}</h3>
            {it.text && <p className="step__text">{it.text}</p>}
          </li>
        ))}
      </ol>
    </>
  )
}

export function Lists({ s }) {
  const cols = s.columns || Math.min(3, s.groups.length)
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <div className={`list-groups list-groups--${cols}`}>
        {s.groups.map((g) => (
          <div key={g.title} className="list-group">
            <h3 className="list-group__title">{g.title}</h3>
            <ul className="check-list">
              {g.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}

export function Stats({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <dl className={`stats stats--${s.items.length}`}>
        {s.items.map((it) => (
          <div key={it.label} className="stat">
            <dt className="stat__label">{it.label}</dt>
            <dd className="stat__value">{it.value}</dd>
          </div>
        ))}
      </dl>
      {s.note && <p className="stats__note">{s.note}</p>}
    </>
  )
}

export function Features({ s }) {
  return (
    <div className={`features${s.image ? '' : ' features--no-media'}`}>
      <div className="features__head">
        <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
        {s.image && <Img src={s.image} alt={s.imageAlt || ''} className="features__img notch notch-lg" />}
      </div>
      <ul className="features__list" role="list">
        {s.items.map((it) => (
          <li key={it.title} className="feature">
            <h3 className="feature__title">{it.title}</h3>
            {it.text && <p>{it.text}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Quotes({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow || 'In their words'} title={s.title} intro={s.intro} />
      <ul className="quotes" role="list">
        {s.items.map((q, i) => (
          <li key={i} className="quote-card">
            <figure>
              <QuoteIcon aria-hidden="true" className="quote-card__mark" />
              <blockquote><p>{q.quote.replace(/^[“"]\s*|\s*[”"]$/g, '')}</p></blockquote>
              <figcaption>{q.attribution}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Faq({ s }) {
  return (
    <div className="faq-layout">
      <SectionHeader eyebrow={s.eyebrow || 'FAQ'} title={s.title || 'Frequently Asked Questions'} intro={s.intro} />
      <div className="faq">
        {s.items.map((it) => (
          <details key={it.q} className="faq__item">
            <summary>
              <span>{it.q}</span>
              <Plus aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <Paras items={it.a} />
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export function Prose({ s }) {
  return (
    <div className="prose container--narrow-inner">
      {s.title && <h2>{s.title}</h2>}
      {s.blocks.map((b, i) => {
        if (b.t === 'h') {
          const H = `h${Math.min(Math.max(b.l || 2, 2), 4)}`
          return <H key={i}>{b.x}</H>
        }
        if (b.t === 'ul' || b.t === 'ol') {
          const L = b.t
          return (
            <L key={i}>
              {b.items.map((it, j) => <li key={j}><RichText text={it} links={b.links} /></li>)}
            </L>
          )
        }
        if (b.t === 'quote') return <blockquote key={i}><p>{b.x}</p></blockquote>
        if (b.t === 'img') return <figure key={i}><Img src={b.src} alt={b.alt || ''} /></figure>
        if (b.t === 'table')
          return (
            <table key={i}>
              <tbody>
                {b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}
              </tbody>
            </table>
          )
        return <p key={i}><RichText text={b.x} links={b.links} /></p>
      })}
    </div>
  )
}

export function Leaders({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow || 'Leadership'} title={s.title || 'Leadership Team'} intro={s.intro} />
      <ul className={`leaders${s.items.length <= 2 ? ' leaders--few' : ''}`} role="list">
        {s.items.map((p) => (
          <li key={p.name} className="leader">
            <div className="leader__photo">
              {p.image ? <Img src={p.image} alt="" /> : <span className="leader__initials" aria-hidden="true">{p.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>}
            </div>
            <div className="leader__body">
              <h3 className="leader__name">{p.name}</h3>
              <p className="leader__role">{p.role}</p>
              {p.bio?.length > 0 && s.items.length <= 2 && (
                <div className="leader__bio-open"><Paras items={p.bio} /></div>
              )}
              {p.bio?.length > 0 && s.items.length > 2 && (
                <details className="leader__bio">
                  <summary>Read biography<span className="visually-hidden"> of {p.name}</span></summary>
                  <Paras items={p.bio} />
                </details>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Logos({ s }) {
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <ul className="logo-grid" role="list">
        {s.items.map((l) => (
          <li key={l.name} className="logo-card">
            <Img src={l.image} alt={`${l.name} partner badge`} />
            <p className="logo-card__name">{l.name}</p>
            {l.to && <ArrowLink to={l.to} aria-label={`Learn more about ${l.name}`}>Learn more</ArrowLink>}
          </li>
        ))}
      </ul>
    </>
  )
}

export function Matrix({ s }) {
  const capId = useId()
  return (
    <>
      <SectionHeader eyebrow={s.eyebrow || 'Compare service models'} title={s.title} intro={s.intro} />
      <div className="matrix" role="region" aria-labelledby={capId} tabIndex={0}>
        <table>
          <caption id={capId} className="visually-hidden">Who owns each responsibility under each CIMO Global engagement model</caption>
          <thead>
            <tr>
              <th scope="col">Responsibility</th>
              {s.columns.map((c) => <th scope="col" key={c}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {r.values.map((v, i) => (
                  <td key={i}><span className={`pill pill--${slugify(v)}`}>{v}</span></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrix__legend" aria-hidden="true">
        <span className="pill pill--client">Client</span> led by your team
        <span className="pill pill--shared">Shared</span> client + CIMO Global
        <span className="pill pill--cimo-global">CIMO Global</span> led by CIMO Global
      </div>
      {s.cta && (
        <div className="matrix__cta">
          <p>{s.cta.text}</p>
          <Button to={s.cta.to}>{s.cta.label}</Button>
        </div>
      )}
    </>
  )
}

export function CtaBand({ s }) {
  const actions = [s.primary, s.secondary].filter(Boolean)
  return (
    <div className="cta-band">
      <div className="cta-band__text">
        {s.eyebrow && <p className="eyebrow">{s.eyebrow}</p>}
        <h2>{s.title}</h2>
        <Paras items={s.body} />
      </div>
      {actions.length > 0 && (
        <div className="cta-band__actions btn-row">
          {actions.map((a, i) => (
            <Fragment key={a.label}>
              <Button to={a.to} variant={i === 0 ? 'primary' : 'outline'}>{a.label}</Button>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  )
}
