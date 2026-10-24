import { Link } from 'react-router'
import { Phone, Mail, MapPin, Briefcase, UserRound, Building2, ArrowRight, Clock } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { InquiryForm, TalentForm } from '../components/forms/Forms.jsx'
import { useHead } from '../lib/head.jsx'
import { company, phoneHref } from '../data/site.js'

const crumbs = (label, parent) => [{ label: 'Home', to: '/' }, ...(parent ? [parent] : []), { label }]

function ContactAside({ variant = 'contact' }) {
  const a = company.address
  const direct = company.phone || company.email || a
  return (
    <aside className="contact-aside" aria-label="Other ways to reach CIMO Global">
      {direct && (
        <div className="contact-aside__block">
          <h2 className="contact-aside__title">Talk to us</h2>
          {company.phone && (
            <p className="contact-aside__line"><Phone aria-hidden="true" /><a href={phoneHref}>{company.phone}</a></p>
          )}
          {company.email && (
            <p className="contact-aside__line"><Mail aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></p>
          )}
          {a && (
            <p className="contact-aside__line">
              <MapPin aria-hidden="true" />
              <span>{[a.street, a.city, [a.region, a.postalCode].filter(Boolean).join(' '), a.country].filter(Boolean).map((l) => <span key={l} className="contact-aside__addr">{l}</span>)}</span>
            </p>
          )}
        </div>
      )}
      <div className="contact-aside__block">
        <h2 className="contact-aside__title">What happens next</h2>
        <ol className="next-steps">
          <li><strong>We review your message</strong> and route it to the right specialist.</li>
          <li><strong>We get in touch</strong> to understand your goals, timing, and constraints.</li>
          <li><strong>We propose a path</strong>: the people, engagement model, and plan that fit.</li>
        </ol>
      </div>
      <div className="contact-aside__block">
        <h2 className="contact-aside__title">Looking for something specific?</h2>
        <ul role="list" className="contact-aside__links">
          {variant !== 'hire' && (
            <li><Link to="/contact/hire-talent/"><Building2 aria-hidden="true" /> I’m looking for talent <ArrowRight aria-hidden="true" /></Link></li>
          )}
          {variant !== 'talent' && (
            <li><Link to="/join-our-network/"><UserRound aria-hidden="true" /> I’m a consultant or candidate <ArrowRight aria-hidden="true" /></Link></li>
          )}
          <li><Link to="/services/"><Clock aria-hidden="true" /> Compare engagement models <ArrowRight aria-hidden="true" /></Link></li>
          <li><Link to="/careers/careers/"><Briefcase aria-hidden="true" /> Careers at CIMO Global <ArrowRight aria-hidden="true" /></Link></li>
        </ul>
      </div>
    </aside>
  )
}

export function ContactPage() {
  useHead({
    title: 'Contact Us | CIMO Global',
    description: 'Talk to CIMO Global about specialized talent, co-managed delivery, or a fully managed program.',
    path: '/contact/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Contact',
          title: 'Let’s Talk',
          headline: 'Tell us what you’re working on, whether it’s a hiring need, a project that needs a delivery team, or your next career move. We’ll connect you with the right people.',
        }}
        breadcrumbs={crumbs('Contact')}
        variant="brand"
      />
      <SectionFrame tone="light" type="contact">
        <div className="contact-layout">
          <InquiryForm />
          <ContactAside />
        </div>
      </SectionFrame>
    </>
  )
}

export function HireTalentPage() {
  useHead({
    title: 'Hire Talent | CIMO Global',
    description: 'Tell CIMO Global about your project, from a single specialist to a complete delivery team.',
    path: '/contact/hire-talent/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Hire talent',
          title: 'Tell Us About Your Project',
          headline: 'One specialist or a full delivery team, short engagement or long program: share the essentials and we’ll come back with people and options that fit.',
        }}
        breadcrumbs={crumbs('Hire Talent', { label: 'Contact', to: '/contact/' })}
        variant="brand"
      />
      <SectionFrame tone="light" type="contact">
        <div className="contact-layout">
          <InquiryForm defaultInquiry="Discuss a business need" title="Your project at a glance" />
          <ContactAside variant="hire" />
        </div>
      </SectionFrame>
    </>
  )
}

export function JoinNetworkPage() {
  useHead({
    title: 'Join Our Talent Network | CIMO Global',
    description: 'Share your experience and goals, and a CIMO Global recruiter will contact you about assignments that match.',
    path: '/join-our-network/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Consultant careers',
          title: 'Connect With a Recruiter',
          headline: 'Tell us about your skills and what you want next. Whether you’re available now or planning ahead, a recruiter will reach out to talk through assignments that fit.',
        }}
        breadcrumbs={crumbs('Join Our Network', { label: 'Consultant Careers', to: '/careers/consultant-careers/' })}
        variant="brand"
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
