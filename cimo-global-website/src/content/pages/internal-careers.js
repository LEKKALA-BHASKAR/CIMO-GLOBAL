// CIMO Global — Internal Careers. Original copy; structure informed by a reference site.
export default {
  slug: 'careers',
  title: 'Internal Careers',
  seo: {
    title: 'Careers at CIMO Global | Join Our Team',
    description:
      'Explore careers at CIMO Global. Join a team that values ownership, collaboration, and learning while helping clients and consultants succeed.',
  },
  summary:
    'Join the CIMO Global team and help connect organizations with the expertise they need, in a workplace built on collaboration, learning, and accountability.',
  hero: {
    eyebrow: 'Internal Careers',
    title: 'Build Your Career with CIMO Global',
    body: [
      'Our people sit at the center of everything we do. Recruiters, account teams, delivery leads, and support staff work together to help clients solve problems and help consultants find work they care about. If you enjoy building relationships and taking ownership of results, we would like to hear from you.',
    ],
    image: '/images/cimo/page-internal-careers.webp',
    imageAlt: '',
    ctas: [{ label: 'Get in Touch', to: '/contact/' }],
  },
  sections: [
    {
      type: 'cards',
      id: 'culture-growth',
      eyebrow: 'Why work here',
      title: 'Culture and Growth at CIMO Global',
      intro:
        'We want people to do meaningful work, keep learning, and enjoy the colleagues they do it with. These are the principles behind how we build our team.',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'Ownership',
          text: 'You are trusted with real responsibility early and supported as you take on more. Results and initiative are what move careers forward here.',
          icon: 'Target',
        },
        {
          title: 'Continuous Learning',
          text: 'We encourage ongoing development through coaching, shared knowledge, and hands-on experience across different clients and industries.',
          icon: 'BookOpen',
        },
        {
          title: 'Clear Paths to Grow',
          text: 'We talk openly about the skills each role needs and help you plan the next step, whether that means deeper expertise or leading others.',
          icon: 'Route',
        },
        {
          title: 'Collaboration',
          text: 'Recruiting, sales, and delivery teams work closely together. Sharing information and helping colleagues is part of the job, not an extra.',
          icon: 'Users',
        },
        {
          title: 'Recognition',
          text: 'We notice good work and say so. Celebrating wins, large and small, is part of how we keep momentum and motivation high.',
          icon: 'Award',
        },
        {
          title: 'Balance',
          text: 'Sustained performance needs time to recharge. We respect that people have lives outside work and try to plan workloads accordingly.',
          icon: 'HeartPulse',
        },
        {
          title: 'Open Communication',
          text: 'Ideas and feedback are welcome from everyone. We would rather hear a concern early than discover it late.',
          icon: 'MessageSquare',
        },
        {
          title: 'Giving Back',
          text: 'We encourage our people to support the communities where they live and work, and to bring that sense of care into how we do business.',
          icon: 'Leaf',
        },
      ],
    },
    {
      type: 'cards',
      id: 'belonging',
      eyebrow: 'Belonging',
      title: 'A Workplace Where Everyone Can Contribute',
      intro:
        'Teams with a range of backgrounds and viewpoints make better decisions. We aim to hire fairly, support people equitably, and make sure every voice can be heard.',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        {
          title: 'Diversity',
          text: 'We value the different experiences, skills, and perspectives people bring, and we see them as a strength for our clients and our team.',
          icon: 'Globe',
        },
        {
          title: 'Equity',
          text: 'We work to give each person fair access to the tools, guidance, and opportunities they need to succeed.',
          icon: 'Scale',
        },
        {
          title: 'Inclusion',
          text: 'We want everyone to feel respected and able to contribute fully, whatever their role or background.',
          icon: 'Handshake',
        },
      ],
    },
    {
      type: 'prose',
      id: 'equal-opportunity',
      blocks: [
        {
          t: 'p',
          x: 'CIMO Global is an equal opportunity employer. We consider all qualified applicants for employment without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status, or any other characteristic protected by applicable law. We are committed to providing reasonable accommodation to applicants with disabilities. If you need assistance or an accommodation during the application process, please reach out through our contact page.',
          links: [{ text: 'contact page', to: '/contact/' }],
        },
      ],
    },
    {
      type: 'cta',
      id: 'apply',
      title: 'Interested in Joining Us?',
      body: [
        'Tell us about yourself and the kind of role you are looking for. We will be in touch when there is a fit.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
}
