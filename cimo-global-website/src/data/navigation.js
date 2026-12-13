import catalog from './catalog.json'
import { industryOrder, serviceOrder } from './taxonomy.js'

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
      ],
    },
  },
]

export const footerNav = [
  {
    title: 'What We Do',
    links: [
      { label: 'Solutions', to: '/contact/' },
      ...serviceOrder.map((s) => catalog.services[s]).filter(Boolean).map((e) => ({ label: e.title, to: '/contact/' })),
      { label: 'Platforms', to: '/contact/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about-us/' },
      { label: 'Contact', to: '/contact/' },
      { label: 'Hire Talent', to: '/contact/hire-talent/' },
    ],
  },
]

export const legalNav = [
  { label: 'Terms of Use', to: '/terms-of-use/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
]
