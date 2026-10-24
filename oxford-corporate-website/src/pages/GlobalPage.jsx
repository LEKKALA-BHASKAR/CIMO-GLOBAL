import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import SmartLink from '../components/ui/SmartLink.jsx'
import { Locations } from './ContactPages.jsx'
import { useHead } from '../lib/head.jsx'
import { regionalSites } from '../data/site.js'
import { ArrowUpRight, Check } from 'lucide-react'

export default function GlobalPage() {
  useHead({
    title: 'Global Locations & Regional Sites | Oxford',
    description: 'Oxford Global Resources has offices across North America and Europe. Find your regional Oxford website and local offices.',
    path: '/global/',
  })
  return (
    <>
      <PageHero
        hero={{
          eyebrow: 'Global',
          title: 'Global Expertise. Delivered with Precision.',
          headline: 'With offices across North America and Europe, our teams work locally and globally to deliver responsive, relationship-driven support wherever you operate.',
          image: '/images/site/2025-04-full-map.webp',
        }}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Global' }]}
        variant="plain"
      />
      <SectionFrame tone="light" type="regions">
        <SectionHeader
          eyebrow="Regional sites"
          title="Choose your region and language"
          intro="This site presents Oxford’s United States content. Oxford publishes localized sites for its European markets; those links open Oxford’s own regional websites."
        />
        <ul className="region-sites" role="list">
          {regionalSites.map((r) => (
            <li key={r.href}>
              {r.current ? (
                <span className="region-site region-site--current" lang={r.lang}>
                  <span className="region-site__label">{r.label}</span>
                  <span className="region-site__note"><Check aria-hidden="true" /> You are here</span>
                </span>
              ) : (
                <SmartLink to={r.href} className="region-site" lang={r.lang}>
                  <span className="region-site__label">{r.label}</span>
                  <span className="region-site__note">oxfordcorp.com{new URL(r.href).pathname} <ArrowUpRight aria-hidden="true" /></span>
                </SmartLink>
              )}
            </li>
          ))}
        </ul>
      </SectionFrame>
      <SectionFrame tone="muted" type="locations">
        <Locations />
      </SectionFrame>
    </>
  )
}
