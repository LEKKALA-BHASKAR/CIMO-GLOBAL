// CIMO Global — Consultant Careers. Original copy; structure informed by a reference site.
export default {
  slug: 'consultant-careers',
  title: 'Consultant Careers',
  seo: {
    title: 'Consultant Careers & Contract Roles | CIMO Global',
    description:
      'Find consulting and contract work that fits your skills and goals. CIMO Global recruiters match you with assignments and support you throughout.',
  },
  summary:
    'CIMO Global connects experienced consultants with assignments that use their expertise, and supports them before, during, and after each engagement.',
  hero: {
    eyebrow: 'Consultant Careers',
    title: 'Do Your Best Work on Projects That Matter',
    body: [
      'Organizations come to CIMO Global when they need specialists who can step in and contribute. If you want consulting work that matches your skills and moves your career in the right direction, our recruiters can help you find it.',
    ],
    image: '/images/cimo/page-consultant-careers.webp',
    imageAlt: '',
    ctas: [
      { label: 'Search Jobs', to: '/all-jobs/' },
      { label: 'Connect with a Recruiter', to: '/join-our-network/' },
    ],
  },
  sections: [
    {
      type: 'split',
      id: 'build-your-career',
      title: 'Build the Career You Want',
      body: [
        'A good assignment should stretch you and add something to your experience. Whether you want to go deeper in your specialty, take on a larger role, or move into a new industry, we help you find work that fits where you are headed.',
        'We start by learning about you: the projects you have enjoyed, the environments where you perform well, and the kind of work you want next. That conversation shapes every opportunity we bring to you.',
      ],
      imageSide: 'right',
    },
    {
      type: 'cards',
      id: 'what-to-expect',
      eyebrow: 'What to expect',
      title: 'What Consultants Can Expect from CIMO Global',
      intro:
        'Our aim is a working relationship you can rely on, not a single transaction. Here is what that looks like in practice.',
      variant: 'icon',
      columns: 2,
      tone: 'muted',
      items: [
        {
          title: 'A Recruiter Who Knows Your Work',
          body: [
            'You work with a recruiter who takes the time to understand your background and goals.',
            'They give you straight answers about roles, rates, and timelines, and they represent your interests when talking with clients.',
          ],
          icon: 'UserCheck',
        },
        {
          title: 'Support Throughout the Assignment',
          body: [
            'We stay in touch after you start, not just until the contract is signed.',
            'Regular check-ins, clear onboarding, and a point of contact for questions help you focus on the work. As an assignment nears its end, we talk with you about what comes next.',
          ],
          icon: 'MessageSquare',
        },
        {
          title: 'Assignments Matched to Your Strengths',
          body: [
            'We put forward roles that fit your skills and interests rather than sending every opening we have.',
            'Some opportunities are shared directly by our recruiters and never posted publicly, so staying in touch gives you a wider view of what is available.',
          ],
          icon: 'Target',
        },
        {
          title: 'Room to Grow',
          body: [
            'Each engagement is a chance to add new tools, methods, and industry experience to your profile.',
            'We help you plan a sequence of assignments that builds toward the career you want, and we are open about the skills clients are asking for.',
          ],
          icon: 'ChartLine',
        },
      ],
    },
    {
      type: 'steps',
      id: 'how-it-works',
      eyebrow: 'How it works',
      title: 'How the Recruiter Partnership Works',
      items: [
        {
          title: 'Introduce yourself',
          text: 'Share your details through our network form or reach out through the contact page. Tell us about your experience and what you are looking for.',
        },
        {
          title: 'Talk with a recruiter',
          text: 'A recruiter follows up to discuss your skills, preferred work arrangements, availability, and career goals.',
        },
        {
          title: 'Review matched opportunities',
          text: 'We bring you roles that fit, explain the scope and expectations, and only submit your profile with your agreement.',
        },
        {
          title: 'Interview and onboard',
          text: 'We help you prepare for client conversations and guide you through the paperwork and onboarding steps once you accept an offer.',
        },
        {
          title: 'Stay connected',
          text: 'Your recruiter checks in during the assignment and starts planning your next move well before the current one ends.',
        },
      ],
    },
    {
      type: 'industryGrid',
      eyebrow: 'Industries',
      title: 'Where Our Consultants Work',
      intro:
        'Consultants in our network support organizations across life sciences, technology, healthcare, energy, consumer and industrial markets, business services, and the public sector.',
    },
    { type: 'relatedInsights' },
    {
      type: 'cta',
      id: 'next-step',
      title: 'Ready to Explore Your Next Assignment?',
      body: [
        'Browse current opportunities or start a conversation with a recruiter. Many roles are shared directly with people in our network, so getting in touch early can open more options.',
      ],
      primary: { label: 'Connect with a Recruiter', to: '/join-our-network/' },
      secondary: { label: 'Search Jobs', to: '/all-jobs/' },
    },
  ],
}
