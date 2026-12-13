import SmartLink from '../ui/SmartLink.jsx'
import Icon from '../ui/Icon.jsx'
import { ArrowLink } from '../ui/Button.jsx'

export default function MegaPanel({ item, onNavigate }) {
  const p = item.panel
  return (
    <div className="mega__inner container" onClick={(e) => e.target.closest('a') && onNavigate()}>
      {p.kind === 'industries' && (
        <div className="mega-grid mega-grid--industries">
          <div className="mega__aside">
            <p className="mega__title">{item.label}</p>
            <p className="mega__text">{p.intro}</p>
            <ArrowLink to={p.overview.to}>{p.overview.label}</ArrowLink>
          </div>
          <ul className="mega-industries" role="list">
            {p.items.map((it) => (
              <li key={it.to}>
                <div className="mega-industry">
                  {it.iconName && <span className="mega-industry__icon"><Icon name={it.iconName} /></span>}
                  <span>
                    <strong>{it.label}</strong>
                    <span className="mega-industry__desc">{it.description}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.kind === 'what-we-do' && (
        <div className="mega-grid mega-grid--wwd">
          <div className="mega-solutions">
            <div className="mega-solutions__head">
              <p className="mega__title">Solutions</p>
              <ArrowLink to={p.overview.to}>{p.overview.label}</ArrowLink>
            </div>
            <div className="mega-solutions__groups">
              {p.groups.map((g) => (
                <div key={g.title} className="mega-group">
                  <p className="mega-group__title">{g.title}</p>
                  <ul role="list">
                    {g.items.map((l) => (
                      <li key={l.to}>
                        <SmartLink to={l.to}>{l.label}</SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mega-side">
            {p.side.map((col) => (
              <div key={col.title} className="mega-side__block">
                <p className="mega__title">
                  <SmartLink to={col.to}>{col.title}</SmartLink>
                </p>
                <ul role="list">
                  {col.items.map((l) => (
                    <li key={l.to}>
                      <SmartLink to={l.to}>{l.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {p.kind === 'careers' && (
        <div className="mega-grid mega-grid--careers">
          {p.columns.map((c) => (
            <div key={c.links[0].to} className="mega-career">
              {c.title && (
                <p className="mega__title">
                  <SmartLink to={c.to}>{c.title}</SmartLink>
                </p>
              )}
              {c.text && <p className="mega__text">{c.text}</p>}
              <ul role="list">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <ArrowLink to={l.to}>{l.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
