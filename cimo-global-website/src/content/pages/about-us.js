// CIMO Global — About Us. Original copy; structure informed by a reference site.
export default {
  slug: 'about-us',
  title: 'About Us',
  seo: {
    title: 'About CIMO Global | Talent & Professional Services',
    description:
      'Learn how CIMO Global combines specialized talent, structured delivery, and industry knowledge to help organizations move important work forward.',
  },
  summary:
    'CIMO Global is a professional services and talent solutions company that helps organizations staff, run, and deliver critical initiatives with clarity and accountability.',
  hero: {
    eyebrow: 'About CIMO Global',
    title: 'About Us',
    headline: 'Expertise You Can Build Around',
    body: [
      'CIMO Global helps organizations get important work done. We bring together specialized professionals, clear delivery structures, and an understanding of how regulated and technical industries operate.',
      'Some clients need one expert to close a skills gap. Others need a team to share delivery, or a partner to own an entire program. We shape each engagement around the outcome you need.',
    ],
    image: '/images/cimo/page-about.webp',
    imageAlt: '',
    ctas: [{ label: 'Get in Touch', to: '/contact/' }],
  },
  sections: [
    {
      type: 'split',
      id: 'who-we-are',
      eyebrow: 'Who we are',
      title: 'A Delivery Partner, Not Just a Supplier',
      body: [
        'CIMO Global works where talent and delivery meet. We help organizations find the right people, organize them around clear goals, and keep the work moving from kickoff to handover.',
        'Our team listens first. We learn the technical detail, the constraints, and what success looks like for your stakeholders before we recommend a person, a team, or a delivery model.',
        'That approach lets us support initiatives in technology, science, operations, and healthcare information with the same discipline and transparency.',
      ],
      image: '/images/cimo/pool-team-collaboration.webp',
      imageAlt: 'A small team of colleagues working together around a table with laptops',
      imageSide: 'right',
    },
    {
      type: 'cards',
      id: 'values',
      eyebrow: 'How we work',
      title: 'What We Value',
      intro:
        'Four commitments guide how we treat clients, consultants, and each other on every engagement.',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'Integrity',
          text: 'We say what we will do and then do it. Honest guidance matters more to us than an easy yes.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Ownership',
          text: 'We take responsibility for the outcomes we commit to and raise issues early, before they become problems.',
          icon: 'Target',
        },
        {
          title: 'Partnership',
          text: 'We work alongside your teams, share what we learn, and build relationships that last beyond a single project.',
          icon: 'Handshake',
        },
        {
          title: 'Adaptability',
          text: 'Priorities shift. We adjust scope, staffing, and approach so the work keeps pace with your business.',
          icon: 'RefreshCw',
        },
      ],
    },
    {
      type: 'cards',
      id: 'our-approach',
      eyebrow: 'Our approach',
      title: 'From Talent to Fully Managed Delivery',
      intro:
        'We offer three ways to work together. You can start with one and move to another as your needs change.',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        {
          title: 'Talent',
          text: 'Add skilled professionals to your team for a defined need, from a single specialist to a group with complementary skills.',
          icon: 'UserCheck',
          to: '/services/staffing-services/',
        },
        {
          title: 'Co-Managed',
          text: 'Share delivery with us. Your managers set direction while CIMO Global manages people, cadence, and reporting for agreed workstreams.',
          icon: 'ArrowLeftRight',
          to: '/services/co-managed-services/',
        },
        {
          title: 'Fully Managed',
          text: 'Hand us responsibility for a program or function, with clear scope, governance, and accountability for results.',
          icon: 'Layers',
          to: '/services/fully-managed-services/',
        },
      ],
    },
    {
      type: 'industryGrid',
      eyebrow: 'Industries',
      title: 'Industries We Support',
      intro:
        'We work with organizations whose operations depend on technical skill, compliance, and dependable execution.',
    },
    {
      type: 'split',
      id: 'commitment',
      eyebrow: 'Responsibility',
      title: 'Our Commitment to People and Responsible Business',
      body: [
        'Good work depends on people who feel respected and supported. We aim to create a workplace and a consultant experience where different backgrounds and perspectives are welcomed and heard.',
        'We also try to run our business responsibly: treating everyone fairly, acting ethically with clients and suppliers, and considering the effect of our decisions on the communities around us.',
      ],
      tone: 'muted',
    },
    {
      type: 'cta',
      id: 'get-in-touch',
      title: 'Let’s Talk About What You Need',
      body: [
        'Whether you are planning a new initiative, looking for specialized expertise, or exploring your next consulting role, our team is ready to start the conversation.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
      secondary: { label: 'Explore Services', to: '/services/staffing-services/' },
    },
  ],
}
