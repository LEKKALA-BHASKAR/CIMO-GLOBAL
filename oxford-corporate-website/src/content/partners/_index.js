// Source: https://www.oxfordcorp.com/ (retrieved 2026-10-24)
// Oxford's /partners/ URL (https://www.oxfordcorp.com/partners/) has no real content: only an H1
// "Partners" plus insight listings. This landing page is therefore assembled solely from content
// that exists elsewhere on oxfordcorp.com:
//   - hero: the homepage "Trusted Technology Ecosystem" heading and sentence
//   - logos: the four partner badges shown in that homepage block, linking to each partner page
//   - cta: title from the site-wide closing band ("Oxford is Committed to Success…"); body sentence
//     from the CTA on https://www.oxfordcorp.com/partners/sap/
// No hero image exists in the source block, so none is set.
export default {
  slug: 'partners',
  title: 'Partners',
  sourceUrl: 'https://www.oxfordcorp.com/',
  seo: {
    title: 'Partners | Oxford',
    description:
      'We collaborate with leading enterprise platforms to deliver scalable, integrated solutions that align with your technology strategy.',
  },
  summary:
    'We collaborate with leading enterprise platforms to deliver scalable, integrated solutions that align with your technology strategy.',
  hero: {
    eyebrow: 'Partners',
    title: 'Trusted Technology Ecosystem',
    body: [
      'We collaborate with leading enterprise platforms to deliver scalable, integrated solutions that align with your technology strategy.',
    ],
  },
  sections: [
    {
      type: 'logos',
      id: 'partners',
      items: [
        { name: 'SAP', image: '/images/site/2024-11-sap-converted-302x302-1.webp', to: '/partners/sap/' },
        { name: 'Salesforce', image: '/images/site/2023-06-salesforce-1.webp', to: '/partners/salesforce/' },
        { name: 'AWS', image: '/images/site/2024-11-aws.webp', to: '/partners/aws/' },
        { name: 'Workday', image: '/images/site/2025-09-wday-partners-logo-services-partner-4x.webp', to: '/partners/workday/' },
      ],
    },
    {
      type: 'cta',
      title: 'Oxford is Committed to Success – Meeting your Objective is our Objective.',
      body: [
        'Our expertise, consulting services, and flexible delivery models are designed to help you move faster, reduce risk, and achieve lasting results.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [],
    industries: [],
    services: [],
    partners: ['sap', 'salesforce', 'aws', 'workday'],
  },
}
