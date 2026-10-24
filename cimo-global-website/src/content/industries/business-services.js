// CIMO Global — Business Services. Original copy; structure informed by a reference site.
export default {
  slug: 'business-services',
  title: 'Business Services',
  seo: {
    title: 'Business Services Consulting | CIMO Global',
    description:
      'Flexible consulting, ERP, and delivery support that helps business services firms improve processes, modernize systems, and scale programs.',
  },
  summary:
    'CIMO Global helps business services firms simplify processes, improve client and employee experiences, and sustain better performance.',
  iconName: 'Briefcase',
  cardText:
    'Operational, technology, and delivery support for consulting, HR, design, and professional services firms.',
  hero: {
    eyebrow: 'Industries',
    title: 'Business Services',
    headline: 'Stronger Delivery for Business Services Firms',
    body: [
      'Business services firms are judged on efficiency, responsiveness, and the value they create for clients. Workforce shifts, new operating models, and new technology all add pressure.',
      'CIMO Global provides specialized expertise and flexible support so you can stay competitive. Our practitioners work alongside your teams to simplify processes, improve client and employee experiences, and lock in lasting gains.',
    ],
    image: '/images/cimo/industry-business-services.webp',
    imageAlt: 'Professionals collaborating around a table in a bright office',
  },
  sections: [
    {
      type: 'cards',
      id: 'areas-of-focus',
      eyebrow: 'Where we work',
      title: 'Areas of Focus',
      intro:
        'We support firms across the business services spectrum, from strategy work to day-to-day execution. Our teams bring the expertise and agility needed to keep pace with a fast-moving market.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Management Consulting',
          icon: 'Target',
          text: 'We help consulting firms deliver strategic planning, process improvement, and change management that produce measurable results. Our practitioners know how to turn a strategy into work that actually gets done.',
        },
        {
          title: 'Architecture, Engineering & Design',
          icon: 'Building2',
          text: 'Design and engineering firms use our project management, design systems, and workflow improvement support. We help modernize operations, raise efficiency, and deliver projects accurately and on schedule.',
        },
        {
          title: 'HR & Staffing',
          icon: 'Users',
          text: 'We support workforce planning, HRIS optimization, and compliance work that strengthens organizational performance. Whether you are updating HR systems or adding capacity, we connect people, process, and technology to business goals.',
        },
      ],
    },
    {
      type: 'lists',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Our Capabilities',
      intro:
        'Our expertise covers a broad mix of business functions and technologies. These are the capabilities business services clients rely on most.',
      columns: 4,
      tone: 'muted',
      groups: [
        {
          title: 'ERP & Enterprise Transformation',
          items: ['SAP, Workday & Oracle Program Expertise', 'Full-Lifecycle ERP Implementations & Enhancements', 'Organizational Change Management & Adoption'],
        },
        {
          title: 'Delivery & Program Execution',
          items: ['PMO & Program Delivery', 'Project-Based Team Augmentation', 'Managed Teams With Embedded Oversight'],
        },
        {
          title: 'Data, Reporting & Automation',
          items: ['Business Intelligence & Reporting', 'Data Analytics & Transformation', 'Process Automation & Efficiency Gains'],
        },
        {
          title: 'Technology Delivery & Workforce',
          items: ['Application Development & Systems Integration', 'Cloud, Infrastructure & Platform Skills', 'QA, Testing & Production Support', 'On-Demand Talent to Scale IT Programs'],
        },
      ],
    },
    {
      type: 'solutionGroups',
      id: 'solutions',
      eyebrow: 'Solutions',
      title: 'Our Solutions',
      intro:
        'We start from where your organization is today and build from there. Our services scale to match your business goals and operating needs.',
      groups: ['technology-digital', 'operational-transformation'],
    },
    { type: 'serviceModels' },
    { type: 'relatedInsights', tags: ['Business Services'] },
    {
      type: 'cta',
      title: 'Let’s Strengthen How Your Firm Delivers',
      body: [
        'CIMO Global can help you speed up transformation, improve operations, and get better results across your business functions.',
        'Contact our business services team to talk through your next project.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'data-center-mission-critical-solutions',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
      'field-service-automation',
      'organizational-change-management',
    ],
    industries: ['technology', 'public-sector'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: ['sap', 'workday'],
  },
  insightTags: ['Business Services'],
}
