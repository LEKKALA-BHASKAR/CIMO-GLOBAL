import { Link } from 'react-router'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import { footerNav, legalNav } from '../../data/navigation.js'
import { company, phoneHref } from '../../data/site.js'
import SmartLink from '../ui/SmartLink.jsx'
import Logo from '../brand/Logo.jsx'

export default function Footer() {
  const a = company.address
  const hasContact = company.phone || company.email || a
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="CIMO Global home">
              <Logo variant="dark" animate={false} size={44} />
            </Link>
            <p className="footer-brand__tag">{company.description}</p>
            {hasContact && (
              <ul className="footer-contact" role="list">
                {company.phone && <li><Phone aria-hidden="true" /><a href={phoneHref}>{company.phone}</a></li>}
                {company.email && <li><Mail aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>}
                {a && <li><MapPin aria-hidden="true" /><span>{[a.street, a.city, [a.region, a.postalCode].filter(Boolean).join(' '), a.country].filter(Boolean).join(', ')}</span></li>}
              </ul>
            )}
            {company.social.length > 0 && (
              <ul className="footer-social" role="list" aria-label="CIMO Global on social media">
                {company.social.map((s) => (
                  <li key={s.name}><SmartLink to={s.href}>{s.name}</SmartLink></li>
                ))}
              </ul>
            )}
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {footerNav.map((col) => (
              <div key={col.title} className="footer-col">
                <h2 className="footer-col__title">{col.title}</h2>
                <ul role="list">
                  {col.links.map((l) => <li key={l.to}><SmartLink to={l.to}>{l.label}</SmartLink></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-cta">
          <p>Let’s talk about the work ahead.</p>
          <Link to="/contact/" className="btn btn--sm">Contact CIMO Global <ArrowRight aria-hidden="true" className="icon-arrow" /></Link>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <ul role="list" className="footer-legal">
            {legalNav.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
