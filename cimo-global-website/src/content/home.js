import overview from './industry-overview.js'

// CIMO Global — Home. Original copy; structure informed by a reference site.
export default {
  seo: {
    title: 'Talent & Professional Services | CIMO Global',
    description:
      'CIMO Global provides specialized talent, co-managed delivery, and fully managed services to help organizations deliver complex technical and business work.',
  },
  hero: {
    title: 'Talent. Expertise. Delivery.',
    headline: 'The Right People. The Right Strategy. The Right Results.',
    body: [
      'CIMO Global empowers businesses with expert consulting, workforce solutions, and talent acquisition services. Whether you need specialized professionals, scalable teams, or end-to-end project delivery, we connect the right expertise with your business goals to drive meaningful results.',
    ],
    image: '/images/cimo/home-hero-team.webp',
    ctas: [
      { label: 'Get in Touch', to: '/contact/' },
      { label: 'About CIMO Global', to: '/about-us/' },
    ],
  },
  industries: overview,
  results: {
    title: 'Our Approach to Every Engagement',
    body: 'Each engagement starts with a clear definition of scope, outcomes, and responsibilities. We match people to the work, agree on a reporting rhythm, and keep senior oversight in place so issues surface early and progress stays visible from start to finish.',
    image: '/images/cimo/pool-team-collaboration.webp',
  },
  cta: {
    title: 'Ready to Move Your Next Initiative Forward?',
    body: 'Whether you need a specialist, a shared delivery team, or a partner to run an entire program, we can help you plan the right approach and get started.',
    label: 'Talk to Our Team',
  },
}
