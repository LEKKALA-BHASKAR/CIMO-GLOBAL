// Information architecture for the CIMO Global site.
// Titles/summaries for each slug live in the content modules (src/content/**) and are compiled
// into src/data/catalog.json by scripts/build-catalog.mjs.

export const industryOrder = [
  'life-sciences',
  'electrical-electronics',
  'consumer-industrial',
  'technology',
  'healthcare',
  'energy',
  'business-services',
  'government',
  'public-sector',
]

// Industries shown in the homepage "Areas of Expertise" tabs, in this order
export const homeIndustryOrder = ['technology', 'healthcare', 'life-sciences', 'electrical-electronics']

export const solutionGroups = [
  {
    id: 'technology-digital',
    title: 'Technology & Digital Enablement',
    description:
      'Modernize platforms, secure your environment, and put data and AI to work across the systems your business runs on.',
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
      'Specialist support for life sciences programs, from development and clinical execution through manufacturing, quality, and post-market safety.',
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
      'Improve how work gets done in the field and across the organization, with better processes, tools, and adoption.',
    slugs: ['field-service-automation', 'organizational-change-management'],
  },
  {
    id: 'healthcare-information',
    title: 'Healthcare Information & Analytics',
    description:
      'Strengthen the accuracy, flow, and use of health information to support revenue, compliance, and patient care.',
    slugs: ['health-information-management', 'health-information-technology'],
  },
  {
    id: 'product-innovation',
    title: 'Product & Innovation',
    description:
      'Design, build, and test software and connected products with the engineering discipline that releases depend on.',
    slugs: ['product-and-software-development-testing'],
  },
]

// Solutions listed on the Solutions page and sitemap but kept out of the mega menu to keep it compact.
export const offMenuSolutions = ['iot-consulting-services', 'laboratory-services']

export const serviceOrder = ['staffing-services', 'co-managed-services', 'fully-managed-services']
export const platformOrder = ['sap', 'salesforce', 'workday', 'aws']

// Insight types (URL segment → label) used in /insights/<type>/<slug>/
export const insightTypes = [
  { id: 'case-study', label: 'Case Studies', singular: 'Case Study' },
  { id: 'blog', label: 'Blog', singular: 'Blog' },
  { id: 'news-events', label: 'News & Events', singular: 'News & Events' },
  { id: 'industry-commentary', label: 'Industry Commentary', singular: 'Industry Commentary' },
  { id: 'white-papers', label: 'White Papers', singular: 'White Paper' },
  { id: 'webinar', label: 'Webinars', singular: 'Webinar' },
]

// Topic filters on the Insights page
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
