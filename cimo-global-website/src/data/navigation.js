import catalog from './catalog.json'
import { industryOrder, solutionGroups, offMenuSolutions, serviceOrder, partnerOrder } from './taxonomy.js'
import { company } from './site.js'

const sol = (s) => catalog.solutions[s]
const item = (entry) => entry && { label: entry.title, to: entry.path, description: entry.cardText || entry.summary, icon: entry.icon }

// Primary navigation mirrors oxfordcorp.com: Industries · What We Do · Insights · About Us · Careers · Contact
export const primaryNav = [
  {
    id: 'industries',
    label: 'Industries',
    to: '/industries/',
    panel: {
      kind: 'industries',
      intro: 'With more than four decades of experience, we support organizations operating in highly regulated, innovation-driven, and operationally complex environments.',
      overview: { label: 'All industries', to: '/industries/' },
      items: industryOrder.map((s) => item(catalog.industries[s])).filter(Boolean),
    },
  },
  {
    id: 'what-we-do',
    label: 'What We Do',
    to: '/solutions/',
    panel: {
      kind: 'what-we-do',
      groups: solutionGroups.map((g) => ({
        title: g.title,
        items: g.slugs.filter((s) => !offMenuSolutions.includes(s) && sol(s)).map((s) => ({ label: sol(s).title, to: sol(s).path })),
      })),
      side: [
        { title: 'Services', to: '/services/', items: serviceOrder.map((s) => item(catalog.services[s])).filter(Boolean) },
        { title: 'Partners', to: '/partners/', items: partnerOrder.map((s) => item(catalog.partners[s])).filter(Boolean) },
      ],
      overview: { label: 'All solutions', to: '/solutions/' },
    },
  },
  { id: 'insights', label: 'Insights', to: '/insights/' },
  { id: 'about', label: 'About Us', to: '/about-us/' },
  {
    id: 'careers',
    label: 'Careers',
    to: '/careers/consultant-careers/',
    match: ['/careers/', '/all-jobs/', '/oxford-sales-academy/', '/join-our-network/'],
    panel: {
      kind: 'careers',
      columns: [
        {
          title: 'Consultant Careers',
          to: '/careers/consultant-careers/',
          text: 'The world’s leading companies rely on our consultants to solve their complex challenges and deliver results.',
          links: [
            { label: 'Search job opportunities', to: '/all-jobs/' },
            { label: 'Connect with a recruiter', to: '/join-our-network/' },
          ],
        },
        {
          title: 'Internal Careers',
          to: '/careers/careers/',
          text: 'Most roles at Oxford start on a Recruiter or Account Manager career path, with promotions based on performance.',
          links: [
            { label: 'Open positions', to: company.internalJobsUrl },
            { label: 'Oxford Sales Academy', to: '/oxford-sales-academy/' },
          ],
        },
      ],
    },
  },
]

export const footerNav = [
  {
    title: 'Industries',
    links: industryOrder.map((s) => catalog.industries[s]).filter(Boolean).map((e) => ({ label: e.title, to: e.path })),
  },
  {
    title: 'What We Do',
    links: [
      { label: 'Solutions', to: '/solutions/' },
      ...serviceOrder.map((s) => catalog.services[s]).filter(Boolean).map((e) => ({ label: e.title, to: e.path })),
      { label: 'Partners', to: '/partners/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about-us/' },
      { label: 'Insights', to: '/insights/' },
      { label: 'Case Studies', to: '/insights/?type=case-study' },
      { label: 'Global Locations', to: '/global/' },
      { label: 'Contact', to: '/contact/' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { label: 'Consultant Careers', to: '/careers/consultant-careers/' },
      { label: 'Search Jobs', to: '/all-jobs/' },
      { label: 'Join Our Network', to: '/join-our-network/' },
      { label: 'Internal Careers', to: '/careers/careers/' },
      { label: 'Oxford Sales Academy', to: '/oxford-sales-academy/' },
    ],
  },
]

export const legalNav = [
  { label: 'Legal Notice', to: '/legal-notice/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Applicant Cybersecurity', to: '/hiring-notice-cybersecurity-tips-for-consultants/' },
  { label: 'Modern Slavery Statement', to: '/modern-slavery-statement/' },
  { label: 'Sitemap', to: '/sitemap/' },
]
