// Source: https://www.oxfordcorp.com/services/ (retrieved 2026-10-24)
export default {
  slug: 'services',
  title: 'Services',
  sourceUrl: 'https://www.oxfordcorp.com/services/',
  seo: {
    title: 'Professional Services & Delivery Models | Oxford',
    description:
      'Staffing, co-managed, and fully managed delivery models. Choose the level of support that fits your project, your team, and your budget.',
  },
  summary:
    'Flexible service models designed to meet your exact business needs, whether you need a single consultant or fully managed project teams.',
  hero: {
    eyebrow: 'Services',
    title: 'Professional Services, Built Around You.',
    headline: 'Trusted Talent. Tailored Solutions. Tangible Results.',
    body: [
      'As a global professional services company, we provide flexible service models designed to meet your exact business needs. Whether you need a single consultant or fully managed project teams, we deliver the expertise and support required to move your initiatives forward with confidence.',
    ],
    image: '/images/site/2026-04-services-2.webp',
    imageAlt: '',
  },
  sections: [
    {
      type: 'cards',
      id: 'service-models',
      title: 'Explore Our Service Models',
      intro:
        'Oxford offers three flexible service models designed to support your organization at every stage of delivery. From staffing individual specialists to collaborative project execution or fully managed programs, each model provides the expertise, structure, and scalability needed to achieve your goals.',
      variant: 'image',
      columns: 3,
      items: [
        {
          title: 'Staffing Services',
          body: [
            'Our Staffing Services provide flexible access to highly skilled, pre-vetted professionals ready to deliver from day one.',
            'Whether you need short-term support, specialized expertise, or rapid team expansion, we deliver the Right Talent. Right Now. Backed by industry specialists, we make resourcing simple and scalable. Our dedicated Recruiters and Account Managers collaborate with you to ensure the right fit every time.',
          ],
          image: '/images/site/2026-03-staffing-services.webp',
          imageAlt: '',
          to: '/services/staffing-services/',
        },
        {
          title: 'Co-Managed Services',
          body: [
            'Our co-managed services model combines your in-house expertise with our specialized talent to deliver partnership-driven project execution. We share accountability, strengthen capabilities, and drive smarter, faster results while you maintain control.',
            'At the center of this model are our Engagement Managers: your single point of contact who provide oversight, manage personnel and financial performance, and ensure outputs and deliverables are aligned, transparent, and on track for measurable success.',
          ],
          image: '/images/site/2026-03-co-managed-services.webp',
          imageAlt: '',
          to: '/services/co-managed-services/',
        },
        {
          title: 'Fully Managed Services',
          body: [
            'Our Fully Managed Services function as an extension of your organization, taking ownership of program delivery from planning through execution so you can stay focused on strategy.',
            'Combining proven methodologies with deep expertise, we deliver end-to-end solutions on time, on budget, and at scale. Supported by our Program Management Office and Engagement Managers, we ensure clear accountability, transparent performance measurement, and measurable impact across every phase of your project.',
          ],
          image: '/images/site/2026-03-fully-managed-services.webp',
          imageAlt: '',
          to: '/services/fully-managed-services/',
        },
      ],
    },
    {
      // Responsibility matrix from the source page's comparison table (cell values read from the
      // page HTML; "Shared (Client + Oxford)" normalised to "Shared").
      type: 'matrix',
      id: 'compare',
      title: 'Find the Right Service for You',
      intro:
        'Not sure which model is right for you? The table below highlights how responsibilities shift from client-led, to shared to Oxford-led, helping you choose the level of partnership that best fits your needs.',
      tone: 'muted',
      columns: ['Staffing Services', 'Co-Managed Services', 'Fully Managed Services'],
      rows: [
        { label: 'Defining Requirements', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Developing program/project plan', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Establishing governance', values: ['Client', 'Shared', 'Shared'] },
        { label: 'Providing qualified resources', values: ['Oxford', 'Oxford', 'Oxford'] },
        { label: 'Onboarding', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Setting direction', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Assigning day-to-day tasks', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Managing performance vs. plan', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Managing resources', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Managing scope, timeline, budget', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Managing risks and issues', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Managing quality', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Reporting status', values: ['Client', 'Shared', 'Oxford'] },
        { label: 'Retaining the team', values: ['Shared', 'Shared', 'Oxford'] },
        { label: 'Transferring knowledge', values: ['Shared', 'Shared', 'Shared'] },
      ],
      cta: { text: 'Still unsure? Let’s talk through your needs and find the right fit.', label: 'Get in Touch', to: '/contact/' },
    },
    {
      type: 'industryGrid',
      id: 'industries',
      title: 'Deep Expertise Across Critical Industries',
      intro:
        'With more than four decades of experience, we support organizations operating in highly regulated, innovation-driven, and operationally complex environments. We understand the technical, regulatory, and performance realities that shape your industry.',
    },
    {
      type: 'cards',
      id: 'why-oxford',
      eyebrow: 'Why Oxford',
      title: 'Why Partner with Oxford?',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        {
          title: 'Tailored Solutions for Every Need',
          text: 'From individual consultants to fully managed delivery, Oxford adapts to your business needs with flexible, scalable models that fit seamlessly into your organization.',
          image: '/images/site/2026-05-green_icon01-1.webp',
          imageAlt: '',
        },
        {
          title: 'Access to Top Talent, Fast',
          text: 'Our global network and proactive recruiting connect you with highly skilled, rigorously vetted professionals ready to make an impact from day one.',
          image: '/images/site/2026-05-6-icons-02-1.webp',
          imageAlt: '',
        },
        {
          title: 'Proven Engagement Management',
          text: 'We provide structured governance, project oversight, and clear reporting to keep outputs and deliverables on track, on budget, and aligned with your goals.',
          image: '/images/site/2026-05-6-icons-03.webp',
          imageAlt: '',
        },
        {
          title: 'Seamless Integration with Your Team',
          text: 'Our consultants are supported by proven onboarding and our communication practices, so they blend smoothly into your culture and workflows.',
          image: '/images/site/2026-05-red_icon04.webp',
          imageAlt: '',
        },
        {
          title: 'Commitment to Talent Development',
          text: 'Oxford invests in consultant growth through continuous training and mentoring, ensuring you benefit from engaged professionals with fresh insights and evolving skills.',
          image: '/images/site/2026-05-bluuu-05.webp',
          imageAlt: '',
        },
        {
          title: 'Long-ROI & Knowledge Retention',
          text: 'We focus on sustainable outcomes beyond project completions, supporting knowledge transfer, training, and consultant continuity so your organization retains long-term value from every engagement.',
          image: '/images/site/2026-05-yellow-06.webp',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'cta',
      title: 'Find the Right Professional Services Partner',
      body: [
        'Every organization faces unique challenges, and the right delivery model can make all the difference. Whether you need specialized talent, collaborative delivery support, or fully managed program execution, Oxford provides the expertise and structure to help you move forward with confidence.',
        'Connect with our team to discuss your goals and discover which service model is right for you.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
      secondary: { label: 'About Us', to: '/about-us/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    partners: [],
  },
}
