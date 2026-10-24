import { Link } from 'react-router'
import PageHero from '../components/sections/PageHero.jsx'
import { SectionFrame } from '../components/sections/SectionRenderer.jsx'
import { catalog } from '../lib/content.js'
import { useHead } from '../lib/head.jsx'
import { industryOrder, solutionGroups, serviceOrder, partnerOrder, insightTypes } from '../data/taxonomy.js'
import { legalNav } from '../data/navigation.js'

export default function SitemapPage() {
  useHead({ title: 'Sitemap | Oxford', description: 'An overview of every section of the Oxford Global Resources website.', path: '/sitemap/' })
  const col = (title, links) => (
    <div className="sitemap-col" key={title}>
      <h2>{title}</h2>
      <ul role="list">{links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
    </div>
  )
  const e = (kind, slug) => catalog[kind][slug] && { label: catalog[kind][slug].title, to: catalog[kind][slug].path }
  return (
    <>
      <PageHero hero={{ eyebrow: 'Sitemap', title: 'Sitemap' }} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Sitemap' }]} variant="plain" />
      <SectionFrame tone="light" type="sitemap">
        <div className="sitemap-grid">
          {col('Company', [
            { label: 'Home', to: '/' },
            { label: 'About Us', to: '/about-us/' },
            { label: 'Global Locations', to: '/global/' },
            { label: 'Contact', to: '/contact/' },
            { label: 'Hire Talent', to: '/contact/hire-talent/' },
            { label: 'Search', to: '/search/' },
          ])}
          {col('Industries', [{ label: 'Industries overview', to: '/industries/' }, ...industryOrder.map((s) => e('industries', s)).filter(Boolean)])}
          {solutionGroups.map((g) => col(g.title, g.slugs.map((s) => e('solutions', s)).filter(Boolean)))}
          {col('Services & Partners', [
            { label: 'Solutions overview', to: '/solutions/' },
            { label: 'Services overview', to: '/services/' },
            ...serviceOrder.map((s) => e('services', s)).filter(Boolean),
            { label: 'Partners overview', to: '/partners/' },
            ...partnerOrder.map((s) => e('partners', s)).filter(Boolean),
          ])}
          {col('Insights', [{ label: 'All insights', to: '/insights/' }, ...insightTypes.map((t) => ({ label: t.label, to: `/insights/?type=${t.id}` }))])}
          {col('Careers', [
            { label: 'Consultant Careers', to: '/careers/consultant-careers/' },
            { label: 'Search Jobs', to: '/all-jobs/' },
            { label: 'Join Our Network', to: '/join-our-network/' },
            { label: 'Internal Careers', to: '/careers/careers/' },
            { label: 'Oxford Sales Academy', to: '/oxford-sales-academy/' },
          ])}
          {col('Legal', legalNav.filter((l) => l.to !== '/sitemap/').map((l) => ({ label: l.label, to: l.to })))}
        </div>
      </SectionFrame>
    </>
  )
}
