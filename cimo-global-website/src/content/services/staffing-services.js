// CIMO Global — Staffing Services. Original copy; structure informed by a reference site.
export default {
  slug: 'staffing-services',
  title: 'Staffing Services',
  seo: {
    title: 'Staffing Services & Specialist Talent | CIMO Global',
    description:
      'Bring in screened specialists or full project teams with CIMO Global staffing services: contract, contract-to-hire, direct hire, and project resourcing.',
  },
  summary:
    'Screened professionals placed on your terms, from one hard-to-find specialist to a complete project team, prepared to be productive soon after they start.',
  cardImage: '/images/cimo/service-staffing-services.webp',
  cardBody: [
    'Strengthen your workforce with skilled, carefully vetted professionals who integrate seamlessly into your existing team. Whether you need contract-based specialists, contract-to-hire talent, or permanent employees, we connect you with the right people.',
    'You retain complete control over project direction and day-to-day operations while we manage talent sourcing, screening, and placement.',
  ],
  hero: {
    eyebrow: 'Services',
    title: 'Staffing Services',
    headline: 'Specialist talent, placed when your plans need it.',
    body: [
      'Deadlines rarely wait for a hiring cycle. CIMO Global’s Staffing Services give you a direct route to experienced professionals who have already been screened for the skills and judgment your work demands.',
      'Bring in a single expert, assemble a project team, or add capacity for a busy stretch. We focus on getting the match right and getting people productive quickly, so your initiatives keep moving.',
    ],
    image: '/images/cimo/service-staffing-services.webp',
    imageAlt: 'Hiring manager and candidate talking across a desk in a bright office',
  },
  sections: [
    {
      type: 'split',
      id: 'talent',
      title: 'A Shorter Path to the Expertise You Need',
      body: [
        'We introduce professionals who bring strong technical depth and the working style to settle into an established team without friction.',
        'When a project ramps up, a key person leaves, or a niche skill is missing, our recruiters search our network and the wider market to close the gap. That covers deeply technical specialists as well as hard-to-fill senior roles.',
      ],
      image: '/images/cimo/pool-recruiter-conversation.webp',
      imageAlt: 'Recruiter in conversation with a candidate during an interview',
      imageSide: 'right',
    },
    {
      type: 'cards',
      id: 'talent-network',
      title: 'How Our Talent Approach Stands Out',
      variant: 'plain',
      columns: 4,
      tone: 'muted',
      items: [
        {
          title: 'Broad Reach, Market Awareness',
          text: 'We source widely while paying attention to the local hiring conditions, pay expectations, and skill availability that affect each search.',
        },
        {
          title: 'Screened for Skills and Fit',
          text: 'Candidates are assessed on technical ability and on how well they will collaborate with your people and processes.',
        },
        {
          title: 'Engagements on Your Terms',
          text: 'Bring people in for a few weeks of support, a long-running role, or a single high-stakes initiative.',
        },
        {
          title: 'Ready to Get to Work',
          text: 'Our consultants are prepared to learn your environment fast, so work can continue with little lost momentum.',
        },
      ],
    },
    {
      type: 'cards',
      id: 'staffing-options',
      title: 'Staffing Options for Different Needs',
      intro: 'We match the engagement type to your timeline, budget, and long-term plans. Options include:',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'Contract Staffing',
          text: 'Add skilled people for a defined period to cover a gap, handle a workload spike, or keep a fast-moving project on pace.',
          icon: 'CalendarCheck',
        },
        {
          title: 'Contract-to-Hire',
          text: 'Work with a professional before offering a permanent role, so you can confirm fit and performance and lower the risk of a mis-hire.',
          icon: 'ArrowLeftRight',
        },
        {
          title: 'Direct Hire',
          text: 'Use our recruiting reach to find and secure scarce, high-impact candidates for permanent positions on your team.',
          icon: 'UserCheck',
        },
        {
          title: 'Project-Based Resourcing',
          text: 'Stand up a complete team or add targeted specialists to speed delivery at whatever stage your project has reached.',
          icon: 'Users',
        },
      ],
    },
    {
      type: 'industryGrid',
      id: 'industries',
      title: 'Placements Informed by Industry Knowledge',
      intro:
        'Our recruiters understand the technical, operational, and regulatory demands of the sectors we serve. That context helps us find people who already speak your industry’s language and can strengthen your team from the start.',
    },
    {
      type: 'steps',
      id: 'process',
      eyebrow: 'Our process',
      title: 'From First Conversation to Placement',
      intro: 'A consistent, structured process keeps every placement tied to your goals, schedule, and culture.',
      items: [
        {
          title: 'Understand the Need',
          text: 'We learn the role, required skills, timing, and the team and environment the person will join.',
        },
        {
          title: 'Search with Focus',
          text: 'Specialist recruiters draw on our network, targeted sourcing, and modern search tools to find strong candidates.',
        },
        {
          title: 'Screen and Shortlist',
          text: 'Each candidate’s skills, track record, and likely fit are checked before you see a shortlist.',
        },
        {
          title: 'Place and Onboard',
          text: 'We coordinate start dates, paperwork, and onboarding so the consultant can begin contributing quickly.',
        },
        {
          title: 'Stay Engaged',
          text: 'Regular check-ins, performance support, and quick resolution of concerns help protect quality and retention.',
        },
      ],
    },
    { type: 'relatedInsights', tags: ['Business Services', 'Technologies'] },
    {
      type: 'cta',
      title: 'Add the Right People to Your Team',
      body: [
        'Hiring should not hold up the work. CIMO Global introduces screened professionals who are prepared to add value soon after they start.',
        'Tell us whether you need one specialist or a full team, and we will start the search.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: ['co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
  insightTags: ['Business Services'],
}
