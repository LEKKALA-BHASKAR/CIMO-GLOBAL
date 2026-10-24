// CIMO Global — Services. Original copy; structure informed by a reference site.
export default {
  slug: 'services',
  title: 'Services',
  seo: {
    title: 'Service Models: Staffing to Managed Delivery | CIMO Global',
    description:
      'Compare CIMO Global’s staffing, co-managed, and fully managed service models and pick the level of ownership that suits your initiative.',
  },
  summary:
    'Three ways to work with CIMO Global, from placing a single specialist to running an entire program, so you can match support to the scope of each initiative.',
  hero: {
    eyebrow: 'Services',
    title: 'Services Shaped to the Way You Work',
    headline: 'Choose how much of the delivery you want us to carry.',
    body: [
      'Some initiatives need one experienced specialist. Others need a blended team, or a partner willing to own the outcome. CIMO Global offers three service models so you can decide where accountability sits and adjust it as your needs change.',
    ],
    image: '/images/cimo/index-services.webp',
    imageAlt: 'Professionals reviewing a project plan together around a conference table',
  },
  sections: [
    {
      type: 'serviceModels',
      id: 'service-models',
      title: 'Three Service Models, One Standard of Delivery',
      intro:
        'Each model gives you access to the same pool of vetted practitioners. What changes is who plans the work, who directs it day to day, and who answers for the results.',
    },
    {
      type: 'matrix',
      id: 'compare',
      title: 'See Who Owns What',
      intro:
        'Use this comparison to see how responsibility moves from your team, to a shared arrangement, to CIMO Global as you go from staffing to fully managed delivery.',
      tone: 'muted',
      columns: ['Staffing Services', 'Co-Managed Services', 'Fully Managed Services'],
      rows: [
        { label: 'Setting requirements', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Building the program or project plan', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Defining governance', values: ['Client', 'Shared', 'Shared'] },
        { label: 'Supplying qualified people', values: ['CIMO Global', 'CIMO Global', 'CIMO Global'] },
        { label: 'Onboarding the team', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Setting direction', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Assigning daily work', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Tracking performance against plan', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Managing people and capacity', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Controlling scope, schedule, and budget', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Handling risks and issues', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Assuring quality', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Status reporting', values: ['Client', 'Shared', 'CIMO Global'] },
        { label: 'Keeping the team together', values: ['Shared', 'Shared', 'CIMO Global'] },
        { label: 'Knowledge transfer', values: ['Shared', 'Shared', 'Shared'] },
      ],
      cta: { text: 'Not sure where your project fits? We’ll help you work it out.', label: 'Talk to Us', to: '/contact/' },
    },
    {
      type: 'industryGrid',
      id: 'industries',
      title: 'Industry Knowledge Built Into Every Model',
      intro:
        'Our practitioners work in regulated, technical, and operationally demanding sectors. They arrive familiar with the standards, systems, and pressures that shape work in your industry.',
    },
    {
      type: 'cards',
      id: 'why-cimo-global',
      eyebrow: 'Why CIMO Global',
      title: 'What You Can Expect from CIMO Global',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        {
          title: 'Models That Flex with You',
          text: 'Start with one consultant and move to a managed team later, or the reverse. Our engagement models are built to change as your priorities do.',
          icon: 'Layers',
        },
        {
          title: 'Fast Access to Vetted Specialists',
          text: 'Active recruiting and careful screening mean the people we introduce have been checked for skills, experience, and fit before you meet them.',
          icon: 'UserCheck',
        },
        {
          title: 'Disciplined Engagement Oversight',
          text: 'Clear governance, regular check-ins, and plain reporting keep work on schedule, within budget, and tied to the goals you set.',
          icon: 'ClipboardCheck',
        },
        {
          title: 'Smooth Fit with Your Teams',
          text: 'A structured onboarding approach and steady communication help our consultants adapt quickly to your culture, tools, and ways of working.',
          icon: 'Handshake',
        },
        {
          title: 'Investment in Our People',
          text: 'We support our consultants with ongoing learning and mentoring, so the expertise you rely on keeps pace with your technology and your market.',
          icon: 'GraduationCap',
        },
        {
          title: 'Value That Outlasts the Project',
          text: 'Knowledge transfer, documentation, and team continuity are planned from the start, so your organization keeps what it gained after we step back.',
          icon: 'RefreshCw',
        },
      ],
    },
    {
      type: 'cta',
      title: 'Find the Model That Fits Your Next Initiative',
      body: [
        'No two programs carry the same risks or constraints. Whether you need a specialist, a shared delivery team, or full ownership of a program, CIMO Global can shape an engagement around your situation.',
        'Tell us what you are working on and we will recommend a starting point.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
      secondary: { label: 'About Us', to: '/about-us/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
}
