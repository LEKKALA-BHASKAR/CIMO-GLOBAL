import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronDown, Phone, Building2, UserRound, Search } from 'lucide-react'
import { primaryNav } from '../../data/navigation.js'
import { company, phoneHref } from '../../data/site.js'
import Logo from '../brand/Logo.jsx'
import SmartLink from '../ui/SmartLink.jsx'
import { isActive } from './Header.jsx'

function panelLinks(item) {
  const p = item.panel
  if (p.kind === 'industries') return [{ heading: null, links: [{ label: 'All industries', to: p.overview.to }, ...p.items.map((i) => ({ label: i.label }))] }]
  if (p.kind === 'what-we-do')
    return [
      { heading: null, links: [{ label: 'All solutions', to: '/solutions/' }] },
      ...p.groups.map((g) => ({ heading: g.title, links: g.items })),
      ...p.side.map((s) => ({ heading: s.title, links: [{ label: `${s.title} overview`, to: s.to }, ...s.items.map((i) => ({ label: i.label, to: i.to }))] })),
    ]
  if (p.kind === 'careers') return p.columns.map((c) => ({ heading: c.title, links: c.title ? [{ label: `${c.title} overview`, to: c.to }, ...c.links] : c.links }))
  return []
}

export default function MobileNav({ open, onClose, CloseIcon }) {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState(null)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const opener = document.activeElement
    const openedAt = window.location.pathname + window.location.search
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('a[href], button:not([disabled])')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      // Return focus to the menu button only when the menu was dismissed without navigating;
      // after navigation the Layout moves focus to the new page's heading instead.
      const navigated = window.location.pathname + window.location.search !== openedAt
      if (!navigated && opener && opener.focus) opener.focus()
    }
  }, [open, onClose])

  return (
    <div className={`mobile-nav${open ? ' is-open' : ''}`} hidden={!open}>
      <div className="mobile-nav__backdrop" onClick={onClose} aria-hidden="true" />
      <div id="mobile-nav" ref={dialogRef} className="mobile-nav__sheet" role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="mobile-nav__top">
          <Link to="/" className="brand" onClick={onClose} aria-label="CIMO Global home">
            <Logo size={34} animate={false} />
          </Link>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose}>
            <CloseIcon aria-hidden="true" />
            <span className="visually-hidden">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile primary" className="mobile-nav__body">
          <ul role="list" className="mobile-nav__list">
            {primaryNav.map((item) => {
              const active = isActive(item, pathname)
              if (!item.panel)
                return (
                  <li key={item.id}>
                    <Link to={item.to} className={`mobile-nav__link${active ? ' is-active' : ''}`} onClick={onClose}>
                      {item.label}
                    </Link>
                  </li>
                )
              const isOpen = expanded === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`mobile-nav__link${active ? ' is-active' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={`m-${item.id}`}
                    onClick={() => setExpanded(isOpen ? null : item.id)}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <div id={`m-${item.id}`} className="mobile-nav__sub" hidden={!isOpen}>
                    {panelLinks(item).map((grp, i) => (
                      <div key={i} className="mobile-nav__group">
                        {grp.heading && <p className="mobile-nav__heading">{grp.heading}</p>}
                        <ul role="list">
                          {grp.links.map((l) => (
                            <li key={(l.to || '') + l.label}>
                              {l.to ? (
                                <SmartLink to={l.to} onClick={onClose} aria-current={pathname === l.to ? 'page' : undefined}>
                                  {l.label}
                                </SmartLink>
                              ) : (
                                <span className="mobile-nav__static">{l.label}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              )
            })}
            <li>
              <Link to="/contact/" className={`mobile-nav__link${pathname.startsWith('/contact') ? ' is-active' : ''}`} onClick={onClose}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="mobile-nav__foot">
          <Link to="/search/" className="btn btn--outline btn--block" onClick={onClose}>
            <Search aria-hidden="true" /> Search
          </Link>
          <ul role="list" className="mobile-nav__utility">
            {company.phone && <li><a href={phoneHref}><Phone aria-hidden="true" /> {company.phone}</a></li>}
            <li><Link to="/contact/hire-talent/" onClick={onClose}><Building2 aria-hidden="true" /> Hire talent</Link></li>
            <li><Link to="/join-our-network/" onClick={onClose}><UserRound aria-hidden="true" /> Join our talent network</Link></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
