// Source: https://www.oxfordcorp.com/services/staffing-services/ (retrieved 2026-10-24)
export default {
  slug: 'staffing-services',
  title: 'Staffing Services',
  sourceUrl: 'https://www.oxfordcorp.com/services/staffing-services/',
  seo: {
    title: 'Staffing Solutions & Talent Services - Oxford Global Resources',
    description:
      'Access skilled, pre-vetted professionals fast with Oxford’s staffing solutions. Flexible talent services designed to scale with your business needs.',
  },
  summary:
    'On-demand access to skilled, pre-vetted professionals worldwide, from a single specialist to a project-ready team, ready to contribute from day one.',
  // Homepage "Explore Our Service Models" card (https://www.oxfordcorp.com/)
  cardImage: '/images/site/2026-03-staffing-services.webp',
  cardBody: [
    'Our Staffing Services provide flexible access to highly skilled, pre-vetted professionals ready to deliver from day one.',
    'Whether you need short-term support, specialized expertise, or rapid team expansion, we deliver the Right Talent. Right Now.',
  ],
  hero: {
    eyebrow: 'Services',
    title: 'Staffing Services',
    headline: 'The Right Talent. Right Now.',
    body: [
      'Business moves fast. Having the right expertise at the right time can determine whether you lead or fall behind. Oxford’s Staffing Services give you on-demand access to top-tier professionals worldwide, supported by the rigor, reliability, and global reach of a trusted professional services partner.',
      'Whether you need one specialist, a project-ready team, or rapid capability expansion, we deliver skilled, pre-vetted experts who are ready to contribute from day one. Our approach is built for speed, quality, and scalability so your business can move forward with confidence.',
    ],
    image: '/images/site/2026-03-staffing-services.webp',
    imageAlt: '',
  },
  sections: [
    {
      type: 'split',
      id: 'talent',
      title: 'Your Direct Line to World-Class Talent',
      body: [
        'Oxford connects organizations with highly skilled professionals who bring both technical expertise and the ability to integrate seamlessly into your teams.',
        'Our global talent network enables you to access specialized expertise quickly and confidently, helping you meet project demands, fill critical skill gaps, and maintain business momentum. From highly technical specialists to niche leadership roles, Oxford provides the expertise you need, exactly when you need it.',
      ],
      image: '/images/site/2026-04-staffing-services-3.webp',
      imageAlt: '',
      imageSide: 'right',
    },
    {
      type: 'cards',
      id: 'talent-network',
      title: 'What Makes Oxford’s Talent Network Different?',
      variant: 'plain',
      columns: 4,
      tone: 'muted',
      items: [
        {
          title: 'Global Reach with Local Understanding',
          text: 'Our teams operate across North America and Europe, combining worldwide resources with deep local market knowledge.',
        },
        {
          title: 'Professionals Vetted for Skill and Cultural Fit',
          text: 'Every consultant is evaluated for both technical capability and their ability to collaborate effectively within your organization.',
        },
        {
          title: 'Flexible Engagement Options',
          text: 'Access specialists for short-term support, long-term roles, or critical project initiatives.',
        },
        {
          title: 'Experts Ready to Contribute Immediately',
          text: 'Our consultants integrate quickly into your environment, allowing projects and initiatives to move forward without delay.',
        },
      ],
    },
    {
      type: 'cards',
      id: 'staffing-options',
      title: 'Staffing Services Built for Agility and Impact',
      intro: 'We tailor our resourcing approach to align with your business priorities and timing. Oxford can support you with:',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'Contract Staffing',
          text: 'Deploy skilled professionals quickly to fill short-term gaps, boost capacity, or support peak demand. Ideal for fast-moving project cycles.',
          image: '/images/site/2026-03-oxford-triangle.webp',
          imageAlt: '',
        },
        {
          title: 'Contract-to-Hire',
          text: 'Assess fit and performance before making a long-term commitment. Reduce hiring risk while maintaining business momentum.',
          image: '/images/site/2026-03-oxford-triangle.webp',
          imageAlt: '',
        },
        {
          title: 'Direct Hire',
          text: 'Leverage our recruiting power to secure hard-to-find, high-impact talent for permanent roles.',
          image: '/images/site/2026-03-oxford-triangle.webp',
          imageAlt: '',
        },
        {
          title: 'Project-Based Resourcing',
          text: 'Build full teams or assemble niche specialists capable of accelerating delivery at any stage of your project lifecycle.',
          image: '/images/site/2026-03-oxford-triangle.webp',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'industryGrid',
      id: 'industries',
      title: 'Industry Expertise That Strengthens Delivery',
      intro:
        'Oxford brings deep expertise to the industries we serve. Our teams understand the operational, technical, and regulatory environments that shape complex programs and projects. By combining industry knowledge with a collaborative delivery model, we help organizations strengthen teams, accelerate project execution, and achieve measurable results.',
    },
    {
      type: 'steps',
      id: 'process',
      eyebrow: 'Our process',
      title: 'How Our Staffing Process Works',
      intro: 'Our proven process ensures that every placement is aligned with your goals, timelines, and organizational culture.',
      items: [
        {
          title: 'Discovery & Requirements Alignment',
          text: 'We begin by understanding role requirements, skill needs, timelines, and your organizational environment.',
          image: '/images/site/2026-06-staffing_01_discovery.webp',
          imageAlt: '',
        },
        {
          title: 'Targeted Talent Identification',
          text: 'Our specialized recruiting teams leverage expert sourcing, advanced tools, and established networks to deliver exceptional candidates.',
          image: '/images/site/2026-06-staffing_02_talent.webp',
          imageAlt: '',
        },
        {
          title: 'Rigorous Vetting & Shortlisting',
          text: 'Every candidate undergoes skill assessment, experience validation, and cultural-fit evaluation.',
          image: '/images/site/2026-06-staffing_03_shortlisting.webp',
          imageAlt: '',
        },
        {
          title: 'Seamless Placement & Onboarding',
          text: 'We facilitate onboarding to ensure consultants can contribute immediately with minimal disruption.',
          image: '/images/site/2026-06-staffing_04_onboarding.webp',
          imageAlt: '',
        },
        {
          title: 'Ongoing Engagement Management',
          text: 'We provide continuous communication, performance support, and issue resolution to ensure quality and retention.',
          image: '/images/site/2026-06-staffing_05_quality.webp',
          imageAlt: '',
        },
      ],
    },
    { type: 'relatedInsights', tags: ['Business Services', 'Technologies'] },
    {
      type: 'cta',
      title: 'Build Your Team with Oxford',
      body: [
        'Finding the right talent should never slow your business down. Oxford’s staffing experts connect you with highly skilled professionals who are ready to deliver value from day one.',
        'Whether you need a single specialist or an entire project team, we help you find the expertise that keeps your organization moving forward.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: ['co-managed-services', 'fully-managed-services'],
    partners: [],
  },
  insightTags: ['Business Services'],
}
