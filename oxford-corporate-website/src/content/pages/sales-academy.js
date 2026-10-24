// Source: https://www.oxfordcorp.com/oxford-sales-academy/ (retrieved 2026-10-24)
// Notes:
// - The source "Apply Now!" form is a HubSpot embed (portal 118211) that cannot be reproduced statically;
//   apply CTAs point to the live form anchor on oxfordcorp.com.
// - Per-location details and testimonial text are taken from the source HTML (tabs/carousel content
//   not present in the markdown scrape).
const APPLY_URL = 'https://www.oxfordcorp.com/oxford-sales-academy/#applyform'

const LOCATION_DETAILS_FULL = ['Length: 8 weeks', 'Job Offer Upon Completion: Yes', 'Accepting Applications for: January Class 2027, June Class 2027']

export default {
  slug: 'oxford-sales-academy',
  title: 'Oxford Sales Academy',
  sourceUrl: 'https://www.oxfordcorp.com/oxford-sales-academy/',
  seo: {
    title: 'Oxford Sales Academy - Oxford Global Resources',
    description:
      'Oxford Sales Academy: 8 weeks to kickstart your sales career. Gain skills, mentorship, and a job offer with unlimited growth opportunities.',
  },
  summary:
    'An 8-week program to launch your sales career with expert training, personalized coaching, and mentorship, with a job offer at Oxford for those who successfully complete it.',
  hero: {
    eyebrow: 'Careers',
    title: 'Oxford Sales Academy',
    headline: 'Launch your sales career with expert training, mentorship, and momentum.',
    body: [
      'The Oxford Sales Academy isn’t just a program, it’s your springboard into a high-performing sales career. Over the course of 8 weeks, you’ll master the art and science of sales, receive personalized coaching from industry leaders, and thrive in the fast-paced, team-first culture that makes Oxford Global Resources unique.',
    ],
    image: '/images/site/2025-08-salesforceaws-3.webp',
    imageAlt: '',
    ctas: [{ label: 'Apply Now', to: APPLY_URL }],
  },
  sections: [
    {
      type: 'cards',
      id: 'locations',
      eyebrow: 'Our Academy Locations',
      title: 'Five Cities. One Oxford Experience.',
      variant: 'image',
      columns: 3,
      items: [
        {
          title: 'Beverly, MA',
          list: LOCATION_DETAILS_FULL,
          image: '/images/site/2025-08-beverly-ma.webp',
          imageAlt: '',
        },
        {
          title: 'Madison, WI',
          list: LOCATION_DETAILS_FULL,
          image: '/images/site/2025-08-525-junction-rd-madison-wi-primary-photo-1-large.webp',
          imageAlt: '',
        },
        {
          title: 'Palm Beach Gardens, FL',
          list: LOCATION_DETAILS_FULL,
          image: '/images/site/2025-08-palm-beach-gardens.webp',
          imageAlt: '',
        },
        {
          title: 'Chandler, AZ',
          list: LOCATION_DETAILS_FULL,
          image: '/images/site/2025-08-chandler-az-1.webp',
          imageAlt: '',
        },
        {
          title: 'Cork, Ireland',
          list: ['Length: 8 weeks', 'Job Offer Upon Completion: Yes', 'Accepting Applications for: June Class 2027'],
          image: '/images/site/2026-08-cork-ireland.webp',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'cta',
      id: 'behind-the-scenes',
      title: 'Want to peek behind the scenes?',
      body: ['Check out our offices in this quick YouTube clip!'],
      primary: { label: 'Watch on YouTube', to: 'https://www.youtube.com/shorts/UxbrQ1_NbK8' },
      tone: 'muted',
    },
    {
      type: 'cards',
      id: 'why-join',
      title: 'Why Join the Oxford Sales Academy?',
      intro: 'From expert training to real-world experience, every part of the Academy is designed to help you succeed.',
      variant: 'icon',
      columns: 4,
      items: [
        { title: 'Learn from the Best', text: 'Hands-on training from experienced sales professionals.', image: '/images/site/2025-08-learn.webp', imageAlt: '' },
        { title: 'Build Confidence Fast', text: 'Live coaching, real-world simulations, and direct feedback.', image: '/images/site/2025-08-confidence.webp', imageAlt: '' },
        { title: 'Grow Your Network', text: 'Connect with mentors, peers, and Oxford leaders.', image: '/images/site/2025-08-network.webp', imageAlt: '' },
        { title: 'Graduate Ready to Succeed', text: 'Walk away with the skills, mindset, and support to thrive.', image: '/images/site/2025-08-graduate.webp', imageAlt: '' },
      ],
    },
    {
      type: 'quote',
      id: 'testimonials',
      title: 'Hear From Academy Participants',
      // Section title is redesign copy; the source shows these quotes in an untitled carousel.
      tone: 'muted',
      items: [
        {
          quote: 'During my time at Oxford, I grew in my ability to be flexible and think on my feet as I learned about various accounts and the role in general. I’m looking forward to expanding those skills further and growing my sales expertise when I return to Oxford next year.',
          attribution: 'Quinn R',
        },
        {
          quote: 'I really enjoyed the consistency and groove of the program. Additionally, I liked the pressure and grind of trying to set meetings and make the most calls. It was fun to have some competition, but it wasn’t cut throat. I felt like this program was a great way to transition into a full time roll.',
          attribution: 'Bella C',
        },
        {
          quote: 'The most valuable thing I learned through the Sales Associate Internship program was how to effectively communicate and build relationships with clients, which has significantly enhanced my sales skills and confidence.',
          attribution: 'Patrick M',
        },
        {
          quote: 'My favorite part about working at Oxford as an intern was engaging with clients from diverse companies and collaborating closely with my mentor to gain a genuine understanding of a career in sales.',
          attribution: 'Evan F',
        },
        {
          quote: 'Appreciated how everyone in all departments not just mentors treated us when they saw us – introducing themselves and building rapport with all of us. I felt respected here – we’re not here to “get coffee” everyone was saying hello, and we were able to get involved in the day-to-day.',
          attribution: 'Isabelle',
        },
        {
          quote: 'My favorite part about my internship experience was getting to work with roughly 25 other interns all with similar goals. Being able to talk and bounce ideas off one another made the overall experience even better. Having the group competitions with the other office of interns was great too!',
          attribution: 'Spencer B',
        },
        {
          quote: 'The most valuable thing I’ve learned from the Oxford Sales Academy is when and how to use the different methods of interpersonal communication to build a solid foundation of rapport with a client. Whether or not sales is for me, those skills will be useful in any line of work I go into.',
          attribution: 'Joe C',
        },
      ],
    },
    {
      type: 'split',
      id: 'life-inside',
      title: 'Life Inside the Academy',
      body: ['A glimpse into the energy, teamwork, and growth that define Oxford.'],
      image: '/images/site/2025-08-oxford-sales-academy-7.webp',
      imageAlt: '',
      imageSide: 'right',
      // The source shows a 17-photo gallery. The schema has no gallery section type, so the full
      // set is kept here for a renderer that supports it (first image is used as the split image).
      gallery: [
        '/images/site/2025-08-oxford-sales-academy-7.webp',
        '/images/site/2025-08-oxford-sales-academy-8.webp',
        '/images/site/2025-08-oxford-sales-academy-9.webp',
        '/images/site/2025-09-oxford-sales-academy-inside-oxford-2.webp',
        '/images/site/2025-08-oxford-sales-academy-10.webp',
        '/images/site/2025-08-oxford-sales-academy-12.webp',
        '/images/site/2025-08-oxford-sales-academy-2.webp',
        '/images/site/2025-09-salesforceaws-2.webp',
        '/images/site/2025-08-oxford-sales-academy-3.webp',
        '/images/site/2025-08-oxford-sales-academy-4.webp',
        '/images/site/2025-08-oxford-sales-academy-13.webp',
        '/images/site/2025-09-oxford-sales-academy-inside-oxford.webp',
        '/images/site/2025-08-oxford-sales-academy-4-1.webp',
        '/images/site/2025-08-oxford-sales-academy-5.webp',
        '/images/site/2025-08-oxford-sales-academy-6.webp',
        '/images/site/2025-09-oxford-sales-academy-inside-oxford-1.webp',
        '/images/site/2025-08-oxford-sales-academy-11.webp',
      ],
    },
    {
      type: 'split',
      id: 'training-to-career',
      title: 'From Training to Career Success',
      body: [
        'In just 8 weeks, the Oxford Sales Academy equips you with the skills, mentorship, and momentum to launch a thriving sales career.',
      ],
      image: '/images/site/2025-08-oxford-sales-academy.webp',
      imageAlt: 'Oxford Sales Academy',
      imageSide: 'left',
    },
    {
      type: 'features',
      id: 'at-a-glance',
      title: 'Your Academy at a Glance',
      image: '/images/site/2025-08-oxford-sales-academy-1.webp',
      imageAlt: '',
      tone: 'muted',
      items: [
        { title: 'Where You’ll Train', text: 'Beverly, MA • Madison, WI • Palm Beach Gardens, FL • Chandler, AZ • Cork, Ireland' },
        { title: 'How Long It Takes', text: '8 weeks of immersive, hands-on learning with live coaching and real-world simulations' },
        { title: 'When You Can Apply', text: 'Applications opening soon for motivated, driven future sales leaders' },
        { title: 'What Awaits You', text: 'For those who successfully complete the program, a job offer with Oxford and a clear path to launch your sales career' },
        { title: 'Why It’s Different', text: 'Oxford’s people-first culture ensures you’re not just starting a job – you’re joining a supportive team invested in your long-term success' },
      ],
    },
    {
      type: 'steps',
      id: 'career-path',
      title: 'Where It Takes You',
      intro: [
        'The Oxford Sales Academy isn’t a training program you finish…it’s the first step on a defined career path.',
        'Start as a Business Development Intern/Associate, learning the fundamentals. From there, you move into Business Development Rep, then Account Manager, Senior Account Manager, and Business Development Executive, each step bringing more ownership, bigger accounts, and greater earning potential.',
        'The ladder above is one route…Oxford also opens doors into leadership and Consulting Services. Your career path is yours to define, and we’ll be there every step of the way.',
      ],
      // Step titles are the career-path roles named in the source paragraph; no per-step text on the source.
      items: [
        { title: 'Business Development Intern/Associate', text: '' },
        { title: 'Business Development Rep', text: '' },
        { title: 'Account Manager', text: '' },
        { title: 'Senior Account Manager', text: '' },
        { title: 'Business Development Executive', text: '' },
      ],
    },
    {
      type: 'cta',
      id: 'apply',
      title: 'Apply Today!',
      body: ['Ready to learn, grow, and launch your sales career? Your future starts here — with the Oxford Sales Academy.'],
      primary: { label: 'Apply Now', to: APPLY_URL },
    },
  ],
}
