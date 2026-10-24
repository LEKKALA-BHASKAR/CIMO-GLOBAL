import catalog from './catalog.json'
import { industryOrder, solutionGroups, offMenuSolutions, serviceOrder, platformOrder } from './taxonomy.js'

const sol = (s) => catalog.solutions[s]
const item = (entry) => entry && { label: entry.title, to: entry.path, description: entry.cardText || entry.summary, iconName: entry.iconName }

export const primaryNav = [
  {
    id: 'industries',
    label: 'Industries',
    to: '/industries/',
    panel: {
      kind: 'industries',
      intro: 'Specialists who understand the regulations, systems, and pressures of your sector.',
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
        { title: 'Platforms', to: '/platforms/', items: platformOrder.map((s) => item(catalog.platforms[s])).filter(Boolean) },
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
    match: ['/careers/', '/all-jobs/', '/join-our-network/'],
    panel: {
      kind: 'careers',
      columns: [
        {
          title: 'Consultant Careers',
          to: '/careers/consultant-careers/',
          text: 'Consulting and contract assignments matched to your skills, with a recruiter who stays involved.',
          links: [
            { label: 'Job opportunities', to: '/all-jobs/' },
            { label: 'Connect with a recruiter', to: '/join-our-network/' },
          ],
        },
        {
          title: 'Careers at CIMO Global',
          to: '/careers/careers/',
          text: 'Join the team that connects organizations with the expertise they need.',
          links: [{ label: 'Life at CIMO Global', to: '/careers/careers/' }],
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
      { label: 'Platforms', to: '/platforms/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about-us/' },
      { label: 'Insights', to: '/insights/' },
      { label: 'Contact', to: '/contact/' },
      { label: 'Hire Talent', to: '/contact/hire-talent/' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { label: 'Consultant Careers', to: '/careers/consultant-careers/' },
      { label: 'Job Opportunities', to: '/all-jobs/' },
      { label: 'Join Our Network', to: '/join-our-network/' },
      { label: 'Careers at CIMO Global', to: '/careers/careers/' },
    ],
  },
]

export const legalNav = [
  { label: 'Terms of Use', to: '/terms-of-use/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Recruitment Fraud Notice', to: '/hiring-notice-cybersecurity-tips-for-consultants/' },
  { label: 'Sitemap', to: '/sitemap/' },
]
