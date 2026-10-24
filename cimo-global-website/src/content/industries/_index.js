// CIMO Global — Industries. Original copy; structure informed by a reference site.
export default {
  slug: 'industries',
  title: 'Industries',
  seo: {
    title: 'Industries We Serve | CIMO Global',
    description:
      'CIMO Global brings consulting, delivery, and talent support to life sciences, technology, healthcare, energy, government, and other sectors.',
  },
  summary:
    'CIMO Global works with organizations in eight sectors, pairing industry knowledge with flexible delivery so programs move from plan to result.',
  hero: {
    eyebrow: 'Industries',
    title: 'Industries We Serve',
    body: [
      'Every sector runs on its own rules, systems, and pressures. CIMO Global builds teams that understand those specifics and can step into your environment ready to contribute.',
      'Whether you need a single specialist or a managed program, we shape the engagement around the outcome you are working toward.',
    ],
    image: '/images/cimo/index-industries.webp',
    imageAlt: '',
  },
  sections: [
    {
      type: 'industryGrid',
      id: 'industries',
      eyebrow: 'Industries',
      title: 'Sector Knowledge Built Into Every Engagement',
      intro:
        'Modernizing platforms, launching products, tightening compliance, or scaling a critical program: our practitioners bring the context your work requires. Choose an industry to see how we help.',
    },
    { type: 'relatedInsights' },
    {
      type: 'cta',
      title: 'Work With CIMO Global',
      body: [
        'Tell us what your organization is trying to achieve. We will match the right expertise and the right engagement model to get it done.',
        'Our support spans digital and technology programs, operational improvement, and industry-specific initiatives, and it scales as your needs change.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [],
    industries: [
      'life-sciences',
      'consumer-industrial',
      'technology',
      'healthcare',
      'energy',
      'business-services',
      'government',
      'public-sector',
    ],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
}
