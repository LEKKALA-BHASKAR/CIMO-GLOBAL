// Source: https://www.oxfordcorp.com/careers/careers/ (retrieved 2026-10-24)
// International variant https://www.oxfordcorp.com/en/careers/internal-careers/ differs: it shows only
// 5 of the 8 employee testimonials, replaces the US EEO/benefits paragraph with a link to the
// "Republic of Ireland Gender Pay Gap Report" (PDF), and omits the Oxford Sales Academy section.
const WORKDAY = 'https://oxfordcorp.wd108.myworkdayjobs.com/Oxford_Careers'

export default {
  slug: 'careers',
  title: 'Internal Careers',
  sourceUrl: 'https://www.oxfordcorp.com/careers/careers/',
  seo: {
    // Source <title> reads "Internal Internal Careers - Oxford Global Resources" (duplicated word).
    title: 'Internal Careers - Oxford Global Resources',
    description:
      'If you join the Oxford team, you will quickly see how we work together towards one common goal: delivering The Right Talent. Right Now.',
  },
  summary:
    'If you join the Oxford team, you will quickly see how we work together towards one common goal: delivering The Right Talent. Right Now.',
  hero: {
    eyebrow: 'Internal Careers',
    title: 'Join Our Winning Team Today.',
    body: [
      'At Oxford, everything is built on solid relationships. If you join the Oxford team, you will quickly see how we work together towards one common goal: delivering The Right Talent. Right Now. We lead with passion, positivity, and accountability through our words and actions, creating an environment where those we work with can think big, have fun, and know they make a difference.',
    ],
    image: '/images/site/2026-04-internal-careers-2.webp',
    imageAlt: '',
    ctas: [
      { label: 'Open Positions', to: WORKDAY },
      { label: 'Our Culture', to: '/about-us/' },
    ],
  },
  sections: [
    {
      type: 'cards',
      id: 'benefits',
      eyebrow: 'Why work here',
      title: 'Benefits of Working at Oxford',
      intro:
        'Experience a world where your contributions are celebrated beyond your employment. Unlock the potential of uncapped commissions, seize boundless professional growth opportunities, and immerse yourself in an unrivaled culture that nurtures success. Oxford guarantees an unparalleled platform to launch your next deeply fulfilling career. Step into the extraordinary and make your mark with us.',
      variant: 'icon',
      columns: 4,
      items: [
        {
          title: 'Earning Potential',
          text: 'Each individual determines their earning potential by the strength of their drive for success. Uncapped commissions in addition to a base salary for sales and recruiting related positions along with growth opportunities across the organization, make for a substantially rewarding career.',
          image: '/images/site/2023-06-earning_potential.svg',
          imageAlt: '',
        },
        {
          title: 'Ongoing Professional Development',
          text: 'Oxford’s training program extends way beyond new hire orientation; it’s designed to educate and help employees at each stage of their career path. Expect a robust and varied learning experience, including classes, webinars, online training, leadership, and on-the-job learning.',
          image: '/images/site/2023-08-people-1.webp',
          imageAlt: '',
        },
        {
          title: 'Career Advancement',
          text: 'The majority of the roles at Oxford start on a Recruiter or Account Manager career path. We support your work with great programs to help you learn and thrive. Promotions at Oxford are based on performance, not tenure, so you can trust that your hard work will offer many opportunities to grow your career on the path you choose.',
          image: '/images/site/2023-08-career_advancement.svg',
          imageAlt: '',
        },
        {
          title: 'Emerging Leaders Program',
          text: 'We strive to promote from within. Oxford’s Emerging Leaders’ Program is focused on developing future leaders for our business. The program is made up of courses and activities designed to enhance the skills of the participants around our specific business and leadership competencies.',
          image: '/images/site/2023-08-training_icon.svg',
          imageAlt: '',
        },
        {
          title: 'Rewards & Recognition',
          text: 'Milestone celebrations, our annual President’s Club incentive trip, and special quarterly competitions will help drive your competitive spirit! Oxford is a fast-paced environment and strives to make each day fun.',
          image: '/images/site/2023-08-hands-1.webp',
          imageAlt: '',
        },
        {
          title: 'Health & Wellness Programs',
          text: 'We are committed to helping you maintain a healthy balance between work and life outside the office. Many of our locations have gym facilities onsite, or offer discounted memberships, and all provide programs to support a strong body and mind.',
          image: '/images/site/2023-08-process-2.webp',
          imageAlt: '',
        },
        {
          title: 'Culture Club',
          text: 'Culture is important to us. We have a committee of employees across our offices to create a great environment both in and out of the office.',
          image: '/images/site/2023-08-emerging_leaders_program.svg',
          imageAlt: '',
        },
        {
          title: 'Oxford Cares',
          text: 'We pride ourselves on giving back to the communities we call home. Oxford Cares highlights our employees’ philanthropic activities and creates initiatives to prioritize volunteering and fundraising for organizations both locally and nationally.',
          image: '/images/site/2023-08-oxford_cares.svg',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'quote',
      id: 'testimonials',
      title: 'Hear From Our Team',
      tone: 'muted',
      // Section title is redesign copy; the source shows these quotes in an untitled carousel.
      items: [
        {
          quote: 'Oxford’s culture is fantastic. We truly care and focus on what is best for all: our clients, our consultants, and each other.',
          attribution: 'Michele V., Director, Consulting Services',
        },
        {
          quote: 'The entrepreneurship environment that is Oxford, is what I enjoy the most working here. You truly are compensated both directly from a financial perspective, as well intangibly from a self-fulfillment perspective. I want to succeed for myself and my family, and getting paid uncapped commission to do so is priceless.',
          attribution: 'Christopher G., Recruiting Executive, IT',
        },
        {
          quote: 'Oxford is one of those great companies who doesn’t tell you or force you to fit a certain mold because it’s best for their business. Oxford hires Individuals and helps us to shine and become successful while remaining true to ourselves.',
          attribution: 'Scott D., Recruiter, Engineering',
        },
        {
          quote: 'One of my favourite things about working at Oxford is the opportunity to succeed here and being part of a high-performance culture. There really isn’t anything holding you back from earning and being successful. The opportunity is yours for the taking.',
          attribution: 'Colin W. Director Business Development',
        },
        {
          quote: 'Working at Oxford has been an unparalleled experience for me. The feeling of being compensated for your hard work is truly refreshing, and having a supportive team behind you is an added bonus. Personally, I love working at Oxford and would highly recommend it to anyone who isn’t afraid to put the work in – the rewards are out of this world.',
          attribution: 'Kimberly R, Business Development Executive',
        },
        {
          quote: 'During my tenure of over 10 years at Oxford, I have been performing the same role but vastly different from when I first started. Oxford’s embracement of technology, ideas, and feedback to improve processes and procedures for all our stakeholders is refreshing. It truly allows our teams to challenge the status quo by not being afraid to share ideas, thoughts, and experiences to promote positive change for our consultants and clients.',
          attribution: 'Christopher S. Sr. Director, Consultant Support Services',
        },
        {
          quote: 'Oxford is a truly empowering workplace that fosters continuous growth and success. The collaborative atmosphere, combined with endless learning opportunities, ensures that every individual can flourish and achieve their fullest potential.',
          attribution: 'Camila S. Sr. Manager of Learning and Development',
        },
        {
          quote: 'Despite being at Oxford for almost 20 years, Oxford continues to support, train and guide me towards greater success every single day. I am grateful not only for the supportive management team, but also for the opportunity to learn and grow from my own employees every day.',
          attribution: 'Erin G. Sr. Director, Recruiting',
        },
      ],
    },
    {
      type: 'cards',
      id: 'dei',
      eyebrow: 'Belonging',
      title: 'Creating Opportunities for Diversity, Equity, and Inclusion',
      intro:
        'Our commitment to diversity, equity, and inclusion is evident through our efforts to create a workplace that fosters equal opportunities for individuals from all backgrounds. By implementing inclusive hiring practices, promoting diverse leadership, and providing comprehensive training programs, we actively cultivate an environment where everyone can thrive.',
      variant: 'image',
      columns: 3,
      items: [
        {
          title: 'Diversity',
          text: 'We believe our differences enable us to be a better team – a team that makes better decisions, drives innovation, and delivers better business results.',
          image: '/images/site/2023-07-diversity-1.webp',
          imageAlt: '',
        },
        {
          title: 'Equity',
          text: 'Our goal is to ensure each individual employee is given access to the resources and support they need to become a success.',
          image: '/images/site/2023-07-equity-1.webp',
          imageAlt: '',
        },
        {
          title: 'Inclusion',
          text: 'We fully embrace the unique skills, experiences, and talents of our global workforce.',
          image: '/images/site/2023-07-inclusion-1-1.webp',
          imageAlt: '',
        },
      ],
    },
    {
      type: 'prose',
      id: 'eeo',
      // Verbatim EEO / benefits statement shown beneath the DEI cards on the source.
      blocks: [
        {
          t: 'p',
          x: 'Oxford is an Equal Employment Opportunity Employer. All qualified applications will receive consideration for employment without regard to race, color, religion, age, sex, sexual orientation, gender identity, national origin, disability, protected veteran status, or any other characteristic protected by law. Oxford will consider qualified applicants with criminal histories in a manner consistent with the requirements of applicable law. Oxford provides supplemental medical (we do not offer major medical), dental, vision, life, and disability benefit plans along with a 401(k) Retirement Savings Plan. Paid holidays based on eligibility and paid sick leave for applicable jurisdiction, as required. Oxford is committed to working with and providing reasonable accommodation to individuals with physical and mental disabilities. If you need special assistance or an accommodation while seeking employment, please email oxfordbenefitsgroup@oxfordcorp.com. We will make a determination on your request for reasonable accommodation on a case-by-case basis.',
          links: [{ text: 'oxfordbenefitsgroup@oxfordcorp.com', to: 'mailto:oxfordbenefitsgroup@oxfordcorp.com' }],
        },
      ],
    },
    {
      type: 'split',
      id: 'sales-academy',
      title: 'Oxford Sales Academy – Your Path to a Sales Career at Oxford',
      body: [
        'At Oxford, we believe in developing talent from day one. The Oxford Sales Academy is our dedicated training program designed to equip you with the skills, confidence, and knowledge to thrive in a sales career. Whether you’re just starting out or looking to accelerate your growth, the Academy offers hands-on training, mentorship, and a supportive environment to help you succeed.',
      ],
      image: '/images/site/2026-05-oxford-sales-academy.webp',
      imageAlt: '',
      imageSide: 'right',
      cta: { label: 'Learn More', to: '/oxford-sales-academy/' },
    },
    {
      type: 'cta',
      id: 'apply',
      title: 'The Right Opportunity. Right Now.',
      body: ['Ready to transform your future? Take the next step and apply to join us now.'],
      primary: { label: 'Join Our Team Today', to: WORKDAY },
    },
  ],
}
