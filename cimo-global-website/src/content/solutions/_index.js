// CIMO Global — Solutions index. Original copy; structure informed by a reference site.
export default {
  slug: '_index',
  title: 'Solutions',
  seo: {
    title: 'Technology & Operations Solutions | CIMO Global',
    description:
      'CIMO Global solutions span technology, operations, healthcare information, and life sciences, with expert teams and flexible ways to engage.',
  },
  summary:
    'CIMO Global organizes its work into solution families covering technology, operations, life sciences, healthcare information, and product innovation.',
  hero: {
    eyebrow: 'What We Do',
    title: 'Solutions',
    headline: 'Practical Solutions for the Work That Moves Your Business Forward',
    body: [
      'Every organization reaches a point where its systems, processes, or programs need to change. CIMO Global helps you make that change with a clear plan, the right specialists, and delivery you can track.',
      'Our solutions are grouped into families that mirror how enterprises actually operate. Pick the area that matches your priority, and we’ll shape an engagement around your goals, timeline, and team.',
    ],
    image: '/images/cimo/index-solutions.webp',
    imageAlt: 'Consultants reviewing project plans together around a conference table',
  },
  sections: [
    {
      type: 'solutionCatalog',
      id: 'solution-areas',
      eyebrow: 'Solution areas',
      title: 'Browse Our Solution Families',
      intro: 'Each family brings together related capabilities, so you can find the expertise you need and see how it connects to the rest of your program.',
      groups: [
        {
          id: 'technology-digital',
          description:
            'Capabilities that modernize platforms, connect data and applications, and harden the infrastructure your business runs on.',
          items: [
            { slug: 'artificial-intelligence', text: 'From choosing the first use cases to governing models in production, we help you put AI to work in ways your teams trust and actually use.' },
            { slug: 'cloud', text: 'We plan migrations, tune workloads, and bring financial and security discipline to cloud estates so they keep paying off after the move.' },
            { slug: 'cybersecurity', text: 'We build security programs around governance, identity, data protection, and response readiness, so risk is managed as a routine part of operations.' },
            { slug: 'data-center-mission-critical-solutions', text: 'We staff and support data center programs across design, construction, power, and IT, helping critical facilities come online and stay available.' },
            { slug: 'digital-operations-manufacturing', text: 'We link plant-floor technology with enterprise systems and data, giving operations leaders a clearer, more dependable view of production.' },
            { slug: 'enterprise-applications', text: 'We modernize, integrate, and support core business applications so information moves cleanly between functions and processes stay simple.' },
            { slug: 'technology-infrastructure', text: 'We reinforce networks, identity services, and day-to-day infrastructure operations so the systems behind your business stay stable and secure.' },
            { slug: 'iot-consulting-services', text: 'We help you plan, connect, and manage IoT devices and the data they produce, turning sensor networks into useful operational insight.' },
          ],
        },
        {
          id: 'science-technology',
          description:
            'Specialist support for life sciences organizations, from early development and clinical work through manufacturing, compliance, and post-market activity.',
          items: [
            { slug: 'clinical-operations', text: 'We help sponsors run clinical studies with clear oversight, coordinated teams, and the controls needed to protect quality and timelines.' },
            { slug: 'post-market-surveillance', text: 'We support vigilance and post-market monitoring programs that track product safety, keep reporting on schedule, and surface useful performance signals.' },
            { slug: 'product-development', text: 'We bring structure to development programs, aligning teams and documentation so products are ready for submission and launch.' },
            { slug: 'manufacturing-operations', text: 'We help regulated manufacturers tighten process control, connect quality to production, and scale output without losing compliance.' },
            { slug: 'regulatory-compliance', text: 'We design and maintain quality and regulatory frameworks that keep your products compliant and your teams prepared for inspection.' },
            { slug: 'laboratory-services', text: 'We provide laboratory professionals and program support that help research, testing, and quality labs keep work accurate and on schedule.' },
          ],
        },
        {
          id: 'operational-transformation',
          description:
            'Support for improving how work gets done, from digitizing field operations to helping people adopt new ways of working.',
          items: [
            { slug: 'field-service-automation', text: 'We digitize field service workflows, improve scheduling, and connect asset data so technicians spend more time fixing and less time waiting.' },
            { slug: 'organizational-change-management', text: 'We plan and guide change programs through stakeholder alignment, communication, training, and adoption tracking so new ways of working stick.' },
          ],
        },
        {
          id: 'healthcare-information',
          description:
            'Expertise that improves the accuracy, flow, and usefulness of health data for care teams, administrators, and finance leaders.',
          items: [
            { slug: 'health-information-management', text: 'We support coding, clinical documentation, and revenue cycle operations so records are accurate, compliant, and properly reimbursed.' },
            { slug: 'health-information-technology', text: 'We optimize EHR platforms, connect clinical systems, and build analytics that give providers a clearer picture of care and operations.' },
          ],
        },
        {
          id: 'product-innovation',
          description:
            'Delivery support for building, testing, and releasing products and software with confidence.',
          items: [
            { slug: 'product-and-software-development-testing', text: 'We support product and software teams from requirements and design through development, testing, validation, and release, in regulated and commercial settings alike.' },
          ],
        },
      ],
    },
    { type: 'relatedInsights' },
    {
      type: 'cta',
      title: 'Not Sure Where to Start?',
      body: [
        'Tell us what you’re trying to accomplish. We’ll help you identify the solution areas that fit, the expertise involved, and the engagement model that suits your team.',
      ],
      primary: { label: 'Talk to CIMO Global', to: '/contact/' },
    },
  ],
}
