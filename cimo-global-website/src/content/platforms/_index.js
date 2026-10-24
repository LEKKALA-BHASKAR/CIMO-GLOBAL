// CIMO Global — Platforms. Original copy; structure informed by a reference site.
export default {
  slug: 'platforms',
  title: 'Platforms',
  seo: {
    title: 'Enterprise Platform Expertise | CIMO Global',
    description:
      'CIMO Global practitioners support SAP, Salesforce, AWS, and Workday programs through staffing, co-managed teams, and fully managed delivery.',
  },
  summary:
    'Practitioners with hands-on experience across SAP, Salesforce, AWS, and Workday, available through any of our service models.',
  hero: {
    eyebrow: 'Platforms',
    title: 'Platforms',
    headline: 'Hands-on expertise across the systems that run your business.',
    body: [
      'Enterprise platforms only pay off when the people configuring, integrating, and supporting them know what they are doing. CIMO Global brings practitioners with working knowledge of SAP, Salesforce, AWS, and Workday to programs of every size.',
    ],
    image: '/images/cimo/index-platforms.webp',
    imageAlt: 'Engineers reviewing application dashboards on large monitors',
  },
  sections: [
    {
      type: 'cards',
      id: 'platforms',
      title: 'Where Our Platform Experience Lies',
      intro:
        'Each platform page outlines the modules, capabilities, and roles our practitioners cover, and how we can support your roadmap.',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'SAP',
          text: 'S/4HANA migrations, ECC support, and functional and technical work across finance, supply chain, HR, and analytics.',
          icon: 'Database',
          to: '/platforms/sap/',
        },
        {
          title: 'Salesforce',
          text: 'CRM implementation, integration, and AI-assisted automation across Sales, Service, Marketing, and industry clouds.',
          icon: 'Users',
          to: '/platforms/salesforce/',
        },
        {
          title: 'AWS',
          text: 'Cloud assessments, migration, DevOps, containers, security architecture, and cost optimization on Amazon Web Services.',
          icon: 'Cloud',
          to: '/platforms/aws/',
        },
        {
          title: 'Workday',
          text: 'Human capital management, financials, planning, and integrations, from initial deployment to ongoing support.',
          icon: 'Briefcase',
          to: '/platforms/workday/',
        },
      ],
    },
    {
      type: 'cta',
      title: 'Talk to Us About Your Platform Roadmap',
      body: [
        'Whether you are planning a new implementation, stabilizing a live system, or filling a skills gap, our practitioners and flexible service models can help you reduce risk and keep the program moving.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: [],
    platforms: ['sap', 'salesforce', 'aws', 'workday'],
  },
}
