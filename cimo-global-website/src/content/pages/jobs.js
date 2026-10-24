// CIMO Global — Jobs. Original copy; structure informed by a reference site.
// CIMO Global has no live job board configured, so openings are shared directly by recruiters.
export default {
  slug: 'all-jobs',
  title: 'Jobs',
  seo: {
    title: 'Jobs & Consulting Opportunities | CIMO Global',
    description:
      'CIMO Global recruiters share current consulting and contract openings directly. Connect with a recruiter or tell us what kind of role you want.',
  },
  summary:
    'CIMO Global shares current openings directly through its recruiters. Connect with the team to hear about roles that match your skills.',
  hero: {
    eyebrow: 'Jobs',
    title: 'Find Your Next Opportunity',
    body: [
      'We do not publish a live job board. Instead, our recruiters share current openings directly with professionals whose experience fits. Get in touch and we will let you know about roles that match your skills and goals.',
    ],
    image: '/images/cimo/page-jobs.webp',
    imageAlt: '',
    ctas: [
      { label: 'Connect with a Recruiter', to: '/join-our-network/' },
      { label: 'Get in Touch', to: '/contact/' },
    ],
  },
  sections: [
    {
      type: 'cards',
      id: 'find-your-assignment',
      title: 'Two Ways to Hear About Openings',
      variant: 'plain',
      columns: 2,
      items: [
        {
          title: 'Talk to a recruiter',
          text: 'Join our network and a CIMO Global recruiter will follow up to learn about your background and share roles that fit.',
          to: '/join-our-network/',
        },
        {
          title: 'Tell us what you’re looking for',
          text: 'Describe the type of work, location, and arrangement you want, and we will reach out when a suitable opportunity comes up.',
          to: '/contact/',
        },
      ],
    },
    { type: 'industryGrid' },
  ],
}
