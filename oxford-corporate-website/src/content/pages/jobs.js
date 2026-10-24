// Source: https://www.oxfordcorp.com/all-jobs/ (retrieved 2026-10-24)
// Oxford's job board is a live feed (search + filtered listings) that cannot be reproduced statically,
// so individual job postings are intentionally not listed here; visitors are sent to the live board.
export default {
  slug: 'all-jobs',
  title: 'Jobs',
  sourceUrl: 'https://www.oxfordcorp.com/all-jobs/',
  externalJobSearch: 'https://www.oxfordcorp.com/all-jobs/',
  seo: {
    title: 'Jobs | Oxford',
    // Source META is empty; faithful sentence from the page intro.
    description:
      'Explore the endless possibilities for your career growth with Oxford. Not all positions are posted online, so get in touch via our contact form.',
  },
  summary:
    'Explore the endless possibilities for your career growth. Oxford does not post all its positions online, so don’t hesitate to get in touch.',
  hero: {
    eyebrow: 'Jobs',
    title: 'The Right Opportunity. Right Now.',
    body: [
      'Explore the endless possibilities for your career growth right here. Please note, we do not post all our positions online, so don’t hesitate to get in touch via our contact form.',
    ],
    image: '/images/site/2023-07-untitled-design.webp',
    imageAlt: '',
    ctas: [
      { label: 'Search Jobs', to: 'https://www.oxfordcorp.com/all-jobs/' },
      { label: 'Get in Touch', to: '/contact/' },
    ],
  },
  sections: [
    {
      type: 'cards',
      id: 'find-your-assignment',
      title: 'Two ways to find your next assignment',
      variant: 'plain',
      columns: 2,
      // Redesign copy: these two card texts are not on the source page. They are grounded in the
      // source's statement that "we do not post all our positions online" and its live job search.
      items: [
        {
          title: 'Search live openings',
          text: 'Browse current consulting and contract roles on Oxford’s live job board.',
          to: 'https://www.oxfordcorp.com/all-jobs/',
        },
        {
          title: 'Connect with a recruiter',
          text: 'Many roles are never advertised publicly. Share your details and an Oxford recruiter will reach out.',
          to: '/join-our-network/',
        },
      ],
    },
    { type: 'industryGrid' },
  ],
}
