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
    headline: 'Talent. Expertise. Delivery.',
    body: [
      'CIMO Global empowers businesses with expert consulting, workforce solutions, and talent acquisition services. Whether you need specialized professionals, scalable teams, or end-to-end project delivery, we connect the right expertise with your business goals to drive meaningful results.',
    ],
    bgImage: '/images/cimo/industries-hero.webp',
  },
  sections: [
    {
      type: 'industryGrid',
      id: 'industries',
      eyebrow: 'Where we work',
      title: 'Industries',
      intro:
        'CIMO Global brings together specialized talent, industry knowledge, and technical capabilities across a wide range of domains. Our experts understand the unique challenges of every business area and deliver tailored solutions that improve efficiency, strengthen operations, and drive sustainable growth.',
    },
    {
      type: 'cta',
      title: 'Ready to Move Your Next Initiative Forward?',
      body: [
        'Whether you need a specialist, a shared delivery team, or a partner to run an entire program, we can help you plan the right approach and get started.',
      ],
      primary: { label: 'Talk to Our Team', to: '/contact/' },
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
