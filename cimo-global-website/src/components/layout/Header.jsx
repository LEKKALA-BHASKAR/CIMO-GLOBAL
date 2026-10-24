import { useEffect, useRef, useState, useCallback } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronDown, Search, Menu, X, Globe, Phone, ArrowRight, UserRound } from 'lucide-react'
import { primaryNav } from '../../data/navigation.js'
import { company } from '../../data/site.js'
import SmartLink from '../ui/SmartLink.jsx'
import MegaPanel from './MegaPanel.jsx'
import MobileNav from './MobileNav.jsx'

export function isActive(item, pathname) {
  const prefixes = item.match || [item.to]
  if (item.id === 'what-we-do') return ['/solutions/', '/services/', '/partners/'].some((p) => pathname.startsWith(p))
  return prefixes.some((p) => pathname.startsWith(p))
}

export default function Header() {
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState(null) // id of open mega panel
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const hoverTimer = useRef(null)
  const buttonRefs = useRef({})

  const close = useCallback((returnFocus) => {
    setOpen((cur) => {
      if (returnFocus && cur) buttonRefs.current[cur]?.focus()
      return null
    })
  }, [])

  // close menus on navigation
  useEffect(() => {
    setOpen(null)
    setMobileOpen(false)
  }, [pathname, search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close(true)
    const onClick = (e) => headerRef.current && !headerRef.current.contains(e.target) && close(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open, close])

  // Hover intent only for fine pointers; touch/keyboard use the toggle button.
  const hoverOpen = (id) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpen(id), open ? 0 : 120)
  }
  const hoverClose = (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpen(null), 220)
  }

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' has-open-panel' : ''}`}>
      <div className="utility-bar on-dark">
        <div className="container utility-bar__inner">
          <p className="utility-bar__tag">Professional services &amp; talent solutions</p>
          <ul className="utility-bar__links">
            <li>
              <a href={company.phoneHref}>
                <Phone aria-hidden="true" />
                <span className="visually-hidden">Call Oxford: </span>
                {company.phone}
              </a>
            </li>
            <li>
              <SmartLink to={company.myOxfordUrl}>
                <UserRound aria-hidden="true" />
                My Oxford
              </SmartLink>
            </li>
            <li>
              <Link to="/global/">
                <Globe aria-hidden="true" />
                United States
                <span className="visually-hidden"> — change region</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="main-bar">
        <div className="container main-bar__inner">
          <Link to="/" className="brand" aria-label="Oxford Global Resources home">
            <img src="/images/brand/oxford-logo.svg" alt="" width="140" height="45" />
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <ul className="primary-nav__list">
              {primaryNav.map((item) => {
                const active = isActive(item, pathname)
                if (!item.panel) {
                  return (
                    <li key={item.id}>
                      <Link to={item.to} className={`primary-nav__link${active ? ' is-active' : ''}`} aria-current={pathname === item.to ? 'page' : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  )
                }
                const isOpen = open === item.id
                return (
                  <li key={item.id} onPointerEnter={hoverOpen(item.id)} onPointerLeave={hoverClose}>
                    <button
                      ref={(el) => (buttonRefs.current[item.id] = el)}
                      type="button"
                      className={`primary-nav__link primary-nav__toggle${active ? ' is-active' : ''}`}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                    >
                      {item.label}
                      <ChevronDown aria-hidden="true" />
                    </button>
                    <div id={`panel-${item.id}`} className="mega" hidden={!isOpen}>
                      <MegaPanel item={item} onNavigate={() => setOpen(null)} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="main-bar__actions">
            <Link to="/search/" className="icon-btn" aria-label="Search the site">
              <Search aria-hidden="true" />
            </Link>
            <Link to="/contact/" className="btn btn--sm header-cta">
              Contact
              <ArrowRight aria-hidden="true" className="icon-arrow" />
            </Link>
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" />
              <span className="visually-hidden">Open menu</span>
            </button>
          </div>
        </div>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} CloseIcon={X} />
    </header>
  )
}
