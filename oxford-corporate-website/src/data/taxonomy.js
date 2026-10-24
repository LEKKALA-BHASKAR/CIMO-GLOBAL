// Information architecture — mirrors oxfordcorp.com's primary navigation (retrieved 2026-10-24).
// Titles/summaries for each slug live in the content modules (src/content/**) and are compiled
// into src/data/catalog.json by scripts/build-catalog.mjs.

export const industryOrder = [
  'life-sciences',
  'consumer-industrial',
  'technology',
  'healthcare',
  'energy',
  'business-services',
  'government',
  'public-sector',
]

// Homepage "Comprehensive Solutions Across Technology, Science & Operations"
export const solutionGroups = [
  {
    id: 'technology-digital',
    title: 'Technology & Digital Enablement',
    description:
      'Solutions that accelerate digital transformation and modernize the systems, platforms, and architectures organizations rely on to scale.',
    slugs: [
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'data-center-mission-critical-solutions',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
      'iot-consulting-services',
    ],
  },
  {
    id: 'science-technology',
    title: 'Science & Technology',
    description:
      'Specialized solutions supporting clinical development, regulatory compliance, and post-market safety across the full life sciences product lifecycle.',
    slugs: [
      'clinical-operations',
      'post-market-surveillance',
      'product-development',
      'manufacturing-operations',
      'regulatory-compliance',
      'laboratory-services',
    ],
  },
  {
    id: 'operational-transformation',
    title: 'Operational Transformation',
    description:
      'Solutions that optimize processes, strengthen workforce capability, and enhance operational performance across industries.',
    slugs: ['field-service-automation', 'organizational-change-management'],
  },
  {
    id: 'healthcare-information',
    title: 'Healthcare Information & Analytics',
    description:
      'Solutions that improve the quality, accessibility, and accuracy of health data to support better decision-making and patient outcomes.',
    slugs: ['health-information-management', 'health-information-technology'],
  },
  {
    id: 'product-innovation',
    title: 'Product & Innovation',
    description:
      'Solutions that support product strategy, software development, testing, and lifecycle management across industries.',
    slugs: ['product-and-software-development-testing'],
  },
]

// Pages that exist on Oxford's site but are not in the US primary menu. They are shown in the
// solution index and footer sitemap but kept out of the mega menu to match the source navigation.
export const offMenuSolutions = ['iot-consulting-services', 'laboratory-services']

export const serviceOrder = ['staffing-services', 'co-managed-services', 'fully-managed-services']
export const partnerOrder = ['aws', 'salesforce', 'sap', 'workday']

// Insight types (URL segment → label), matching /insights/<type>/<slug>/ on oxfordcorp.com
export const insightTypes = [
  { id: 'case-study', label: 'Case Studies', singular: 'Case Study' },
  { id: 'blog', label: 'Blog', singular: 'Blog' },
  { id: 'news-events', label: 'News & Events', singular: 'News & Events' },
  { id: 'industry-commentary', label: 'Industry Commentary', singular: 'Industry Commentary' },
  { id: 'white-papers', label: 'White Papers', singular: 'White Paper' },
  { id: 'webinar', label: 'Webinars', singular: 'Webinar' },
]

// Topic filters offered on oxfordcorp.com/insights ("Select Industry")
export const insightTopics = [
  'Life Sciences',
  'Consumer & Industrial',
  'Technologies',
  'Healthcare',
  'Energy',
  'Business Services',
  'Government',
  'Public Sector',
  'Financial Services',
  'AWS',
  'Salesforce',
  'SAP',
  'Workday',
]

export const industryTag = {
  'life-sciences': 'Life Sciences',
  'consumer-industrial': 'Consumer & Industrial',
  technology: 'Technologies',
  healthcare: 'Healthcare',
  energy: 'Energy',
  'business-services': 'Business Services',
  government: 'Government',
  'public-sector': 'Public Sector',
}
