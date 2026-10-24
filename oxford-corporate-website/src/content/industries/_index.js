// Source: https://www.oxfordcorp.com/industries/ (retrieved 2026-10-24)
export default {
  slug: 'industries',
  title: 'Industries',
  sourceUrl: 'https://www.oxfordcorp.com/industries/',
  seo: {
    title: 'Industries We Serve | Consulting & Services | Oxford',
    description:
      'Life sciences, technology, healthcare, energy, and more. See how Oxford delivers consulting and operational services in your industry.',
  },
  summary:
    'We partner with organizations across key industries, delivering the specialized services, expertise, and scalable delivery models needed to accelerate transformation, strengthen operations, and achieve measurable results.',
  hero: {
    eyebrow: 'Industries',
    title: 'Industries We Support',
    body: [
      'We partner with organizations across key industries, delivering the specialized services, expertise, and scalable delivery models needed to accelerate transformation, strengthen operations, and achieve measurable results.',
    ],
    image: '/images/site/2026-04-industries-7.webp',
    imageAlt: '',
  },
  sections: [
    {
      type: 'industryGrid',
      id: 'industries',
      eyebrow: 'Industries',
      title: 'Expertise Across the Markets That Shape the Future',
      intro:
        'Whether you are modernizing systems, developing products, enhancing compliance, or scaling critical programs, our teams have the knowledge and flexibility to help you succeed. Explore the industries we serve:',
    },
    { type: 'relatedInsights' },
    {
      type: 'cta',
      title: 'Partner With Oxford',
      body: [
        'No matter your industry, we combine deep expertise with targeted solutions and flexible delivery models to help you move forward with confidence.',
        'From technology and digital enablement to operational and industry-specific programs, we deliver practical solutions that scale with your needs.',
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
    partners: [],
  },
}
