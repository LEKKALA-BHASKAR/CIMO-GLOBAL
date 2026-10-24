// Source: https://www.oxfordcorp.com/about-us/ (retrieved 2026-10-24)
// International variant https://www.oxfordcorp.com/en/about-us/ carries the same body copy
// (different <title>/<meta>, /en/ links, footer phone +353 21 485 7200 and a Modern Slavery Statement link).
export default {
  slug: 'about-us',
  title: 'About Us',
  sourceUrl: 'https://www.oxfordcorp.com/about-us/',
  seo: {
    title: 'About Oxford Global Resources | Our Story & Scale',
    description:
      '900+ employees, 3,400+ consultants working today, and 75,000+ projects completed. See how Oxford delivers specialist talent and services.',
  },
  summary:
    'Oxford Global Resources is a global professional services and consulting partner trusted by leading industry organizations to solve complex challenges and deliver outcomes at scale.',
  hero: {
    eyebrow: 'About Oxford',
    title: 'About Us',
    headline: 'Global Expertise. Delivered with Precision.',
    body: [
      'Oxford Global Resources is a global professional services and consulting partner trusted by leading industry organizations to solve complex challenges and deliver outcomes at scale. We combine specialized talent, structured delivery models, and deep industry expertise to help execute critical initiatives with confidence.',
      'From expert delivery teams to fully managed solutions, Oxford helps you execute critical initiatives across technology, operations, and industry-specific programs.',
    ],
    image: '/images/site/2023-07-about-us-1.webp',
    imageAlt: '',
    ctas: [{ label: 'Get in Touch', to: '/contact/' }],
  },
  sections: [
    {
      type: 'split',
      id: 'our-story',
      eyebrow: 'Our story',
      title: 'Founded on Expertise. Proven by Results.',
      body: [
        'What began as a small, ambitious team has grown into a global organization supporting thousands of clients and consultants across industries and regions.',
        'For more than four decades, our success has been driven by the people behind the work. Our consultants, engagement managers, and delivery leaders take the time to understand each challenge, assemble the right expertise, and stay engaged from strategy through execution.',
        'Today, Oxford is known for navigating complexity, solving critical problems, and delivering measurable results consistently and at scale.',
      ],
      image: '/images/site/2026-04-about-us-2.webp',
      imageAlt: '',
      imageSide: 'right',
    },
    {
      type: 'stats',
      id: 'by-the-numbers',
      title: 'Oxford by the Numbers',
      tone: 'dark',
      items: [
        { value: '900+', label: 'Employees Worldwide' },
        { value: '40+', label: 'Years’ Experience' },
        { value: '28', label: 'Offices Globally' },
        { value: '75,000+', label: 'Projects Completed' },
        { value: '50,000+', label: 'Companies Supported with Professional Services' },
        { value: '3,400+', label: 'Consultants Currently Working' },
      ],
    },
    {
      type: 'cta',
      id: 'partner',
      title: 'A Partner at Every Stage',
      body: [
        'Whether you are a professional advancing your career or an organization seeking a trusted partner to solve a challenge, we offer the scale, expertise, and flexibility to support your goals.',
        'With offices across North America and Europe, our teams work locally and globally to deliver responsive, relationship-driven support wherever you operate.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
    {
      type: 'cards',
      id: 'people',
      eyebrow: 'Our people',
      title: 'The Proof is in Our People',
      intro:
        'At Oxford, we have embraced a strong company culture, including a commitment to diversity and a clear set of values that promote positivity and productivity.',
      variant: 'image',
      columns: 3,
      items: [
        {
          title: 'Our Culture',
          text: 'We foster a collaborative, high-performance environment built on open communication, continuous learning, accountability, and balance, enabling individuals and teams to thrive.',
          image: '/images/site/2023-07-our_culture.webp',
          imageAlt: '',
        },
        {
          title: 'Our Commitment to Belonging',
          text: 'We foster a respectful, inclusive environment where every individual is valued and encouraged to contribute, strengthening our teams and the results we deliver.',
          image: '/images/site/2023-07-diversity_equality_and_inclusion.webp',
          imageAlt: '',
        },
        {
          title: 'Oxford’s Values',
          text: 'Winning. Integrity. Agility. Teamwork. These principles guide our decisions and shape how we deliver for clients, consultants, and one another.',
          image: '/images/site/2023-07-oxfords_values.webp',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'split',
      id: 'satisfaction',
      eyebrow: 'Recognition',
      title: 'Client and Consultant Satisfaction',
      body: [
        'Oxford is recognized by ClearlyRated for delivering strong experiences for both clients and consultants. Our ClearlyRated Client and Talent Satisfaction Awards are based on verified feedback and reflect our ongoing commitment to quality delivery, responsiveness, and partnership across every engagement.',
      ],
      // Source badge: wp-content/uploads/2026/03/Clearly-Rated.png
      image: '/images/site/2026-03-clearly-rated-badge.webp',
      imageFit: 'contain',
      imageAlt: 'ClearlyRated Best of Staffing 2026 Client Satisfaction and Talent Satisfaction award badges',
      imageSide: 'left',
      // Exact link found in the source HTML ("See Oxford ratings and testimonials on ClearlyRated.")
      cta: {
        label: 'See Oxford ratings on ClearlyRated',
        to: 'https://clearlyrated.com/staffing/ma-usa/beverly-ma/oxford-beverly-ma-1',
      },
    },
    {
      type: 'split',
      id: 'corporate-social-responsibility',
      eyebrow: 'Responsibility',
      title: 'Corporate Social Responsibility',
      body: [
        'We are committed to making a positive impact beyond our work. We support community engagement, environmental responsibility, and inclusive growth at local, national, and global levels.',
        'Our responsibility extends to our people, our partners, and the communities where we live and work.',
      ],
      image: '/images/site/2026-03-clearly-rated.webp',
      imageAlt: 'Oxford team members in aprons holding crates of donated food in front of the Oxford logo',
      imageSide: 'right',
      tone: 'muted',
    },
    {
      type: 'cta',
      id: 'stay-connected',
      title: 'Stay Connected',
      body: [
        'Wherever you are, connect with our global community and stay engaged with the people shaping what’s next.',
      ],
      // Source shows "Follow" social buttons; URLs taken from the source page's social links.
      primary: { label: 'Follow on LinkedIn', to: 'https://www.linkedin.com/company/oxford-global-resources/' },
      secondary: { label: 'Follow on Instagram', to: 'https://www.instagram.com/oxfordglobalresources/' },
    },
  ],
}
