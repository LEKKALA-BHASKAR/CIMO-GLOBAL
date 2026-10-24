import { useState } from 'react'
import { Link } from 'react-router'
import { Phone, MapPin, Briefcase, UserRound, Building2, ArrowRight } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import SmartLink from '../components/ui/SmartLink.jsx'
import { InquiryForm, TalentForm } from '../components/forms/Forms.jsx'
import { useHead } from '../lib/head.jsx'
import { company, regions, companyStats } from '../data/site.js'

const crumbs = (label, parent) => [{ label: 'Home', to: '/' }, ...(parent ? [parent] : []), { label }]

function ContactAside({ variant = 'contact' }) {
  const hq = company.headquarters
  return (
    <aside className="contact-aside" aria-label="Other ways to reach Oxford">
      <div className="contact-aside__block">
        <h2 className="contact-aside__title">Talk to us</h2>
        <p className="contact-aside__line">
          <Phone aria-hidden="true" />
          <a href={company.phoneHref}>{company.phone}</a>
        </p>
        <p className="contact-aside__line">
          <MapPin aria-hidden="true" />
          <span>
            Headquarters<br />
            {hq.street}<br />
            {hq.city}, {hq.region} {hq.postalCode}<br />
            {hq.country}
          </span>
        </p>
      </div>
      <div className="contact-aside__block">
        <h2 className="contact-aside__title">Looking for something specific?</h2>
        <ul role="list" className="contact-aside__links">
          {variant !== 'hire' && (
            <li><Link to="/contact/hire-talent/"><Building2 aria-hidden="true" /> I’m looking for talent <ArrowRight aria-hidden="true" /></Link></li>
          )}
          {variant !== 'talent' && (
            <li><Link to="/join-our-network/"><UserRound aria-hidden="true" /> I am talent — connect with a recruiter <ArrowRight aria-hidden="true" /></Link></li>
          )}
          <li><Link to="/all-jobs/"><Briefcase aria-hidden="true" /> Search job opportunities <ArrowRight aria-hidden="true" /></Link></li>
          <li><SmartLink to={company.internalJobsUrl}><Briefcase aria-hidden="true" /> Internal careers at Oxford <ArrowRight aria-hidden="true" /></SmartLink></li>
        </ul>
      </div>
      <div className="contact-aside__block contact-aside__block--muted">
        <p className="contact-aside__fact"><strong>{companyStats[2].value}</strong> {companyStats[2].label.toLowerCase()} across North America and Europe</p>
        <Link to="/global/" className="link-arrow">Regional sites <ArrowRight aria-hidden="true" /></Link>
      </div>
    </aside>
  )
}

export function Locations({ headingLevel = 2 }) {
  const [active, setActive] = useState(regions[0].id)
  const H = `h${headingLevel}`
  return (
    <>
      <SectionHeader
        eyebrow="Locations"
        title="Our Locations"
        intro="Our global network of offices enables us to seamlessly link our clients and subject matter experts for fruitful collaborations."
        as={H}
      />
      <div className="region-tabs" role="tablist" aria-label="Regions">
        {regions.map((r) => (
          <button
            key={r.id}
            role="tab"
            type="button"
            id={`tab-${r.id}`}
            aria-selected={active === r.id}
            aria-controls={`panel-${r.id}`}
            tabIndex={active === r.id ? 0 : -1}
            className="region-tab"
            onClick={() => setActive(r.id)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                const i = regions.findIndex((x) => x.id === active)
                const next = regions[(i + (e.key === 'ArrowRight' ? 1 : regions.length - 1)) % regions.length]
                setActive(next.id)
                document.getElementById(`tab-${next.id}`)?.focus()
              }
            }}
          >
            {r.name}
          </button>
        ))}
      </div>
      {regions.map((r) => (
        <div key={r.id} id={`panel-${r.id}`} role="tabpanel" aria-labelledby={`tab-${r.id}`} hidden={active !== r.id} className="region-panel">
          <dl className="region-facts">
            {r.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          <ul className="office-list" role="list">
            {r.offices.map((o) => (
              <li key={o.area}>
                <p className="office-list__area">{o.area}</p>
                <p className="office-list__cities">{o.cities.join(' · ')}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

export function ContactPage() {
  useHead({
    title: 'Contact Oxford Global Resources - Get in Touch',
    description: 'Oxford’s global network of offices enables us to seamlessly link our clients and subject matter experts for rewarding collaborations.',
    path: '/contact/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Contact',
          title: 'Get in Touch',
          headline: 'Whether you’re looking to solve a business challenge, explore a partnership, or start a career with Oxford, we’re ready to help. With over 40 years of experience, we know that close collaboration is the key to success.',
        }}
        breadcrumbs={crumbs('Contact')}
        variant="plain"
      />
      <SectionFrame tone="light" type="contact">
        <div className="contact-layout">
          <InquiryForm />
          <ContactAside />
        </div>
      </SectionFrame>
      <SectionFrame tone="muted" type="locations" id="locations">
        <Locations />
      </SectionFrame>
    </>
  )
}

export function HireTalentPage() {
  useHead({
    title: 'Hire Talent | Oxford Global Resources',
    description: 'Whether it’s an individual or a full project solutions team, we provide you with the flexibility to quickly scale your team with the expertise you need.',
    path: '/contact/hire-talent/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Hire talent',
          title: 'Tell Us About Your Project',
          headline: 'Whether it’s an individual or a full project solutions team, we provide you with the flexibility to quickly scale your team with the expertise you need. Let’s start a conversation on your specific requirements.',
        }}
        breadcrumbs={crumbs('Hire Talent', { label: 'Contact', to: '/contact/' })}
        variant="plain"
      />
      <SectionFrame tone="light" type="contact">
        <div className="contact-layout">
          <InquiryForm defaultInquiry="Discuss a Business Need" title="Built on Trust. Defined by Opportunity." />
          <ContactAside variant="hire" />
        </div>
      </SectionFrame>
    </>
  )
}

export function JoinNetworkPage() {
  useHead({
    title: 'Join Our Network | Oxford',
    description: 'Tell us more about yourself and an Oxford recruiter will be in touch to discuss opportunities that match your goals.',
    path: '/join-our-network/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Consultant careers',
          title: 'Connect With A Recruiter',
          headline: 'Tell us more about yourself so we can find the right project for you. Whether you are looking to start something new right away or planning for the future, an Oxford recruiter will be in touch to get to know more about you and discuss opportunities that match your goals.',
        }}
        breadcrumbs={crumbs('Join Our Network', { label: 'Consultant Careers', to: '/careers/consultant-careers/' })}
        variant="plain"
      />
      <SectionFrame tone="light" type="contact">
        <div className="contact-layout">
          <TalentForm />
          <ContactAside variant="talent" />
        </div>
      </SectionFrame>
    </>
  )
}
