// CIMO Global — Healthcare. Original copy; structure informed by a reference site.
export default {
  slug: 'healthcare',
  title: 'Healthcare',
  seo: {
    title: 'Healthcare IT & Operations Consulting | CIMO Global',
    description:
      'Healthcare IT, revenue cycle, and HIM specialists who help hospitals and clinics modernize systems and improve the patient experience.',
  },
  summary:
    'From clinical systems and health information management to revenue cycle and compliance, CIMO Global supports every part of healthcare operations so clinicians can focus on care.',
  iconName: 'HeartPulse',
  cardText:
    'Systems modernization, workflow improvement, and data quality support for hospitals, clinics, and health systems.',
  hero: {
    eyebrow: 'Industries',
    title: 'Healthcare',
    headline: 'All Healthcare. Every Role That Keeps Care Moving.',
    body: [
      'Care delivery depends on accurate records, reliable systems, and processes that work for clinicians and patients. Small gaps add up quickly.',
      'CIMO Global provides healthcare organizations with specialists who improve operations, strengthen data management, and move digital programs forward. That frees your teams to spend more time on patient outcomes.',
    ],
    image: '/images/cimo/industry-healthcare.webp',
    imageAlt: 'Clinician reviewing patient information on a tablet in a hospital',
  },
  sections: [
    {
      type: 'lists',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Our Capabilities',
      intro:
        'Our practitioners understand care delivery, clinical operations, digital health, and healthcare regulation. These are the capabilities healthcare clients ask us for most.',
      columns: 4,
      groups: [
        {
          title: 'Clinical & Operational Performance',
          items: ['EHR Implementation & Optimization', 'Clinical Workflow Design & Improvement', 'Patient Access, Scheduling & Revenue Cycle', 'Quality & Compliance Programs'],
        },
        {
          title: 'Health Information & Data',
          items: ['Coding, CDI, Audits & Advisory', 'Data Integrity & Governance', 'Clinical Analytics & Reporting', 'Data Migration & Systems Integration'],
        },
        {
          title: 'Digital Health & Technology',
          items: ['Cloud Infrastructure & Application Support', 'Cybersecurity & Compliance Risk', 'AI & Automation for Clinical and Back-Office Work', 'Interoperability & Integration'],
        },
        {
          title: 'Program Management & Advisory',
          items: ['Project & Change Management', 'Regulatory & Accreditation Readiness', 'Strategic Planning & System Optimization', 'Training & End-User Adoption'],
        },
      ],
    },
    {
      type: 'cards',
      id: 'areas-of-focus',
      eyebrow: 'Where we work',
      title: 'Areas of Focus',
      intro:
        'We work across the healthcare landscape, combining clinical, operational, and technical knowledge. Our support helps organizations improve outcomes, strengthen systems, and stay compliant.',
      variant: 'icon',
      columns: 2,
      tone: 'muted',
      items: [
        {
          title: 'Hospitals & Health Systems',
          icon: 'Hospital',
          body: [
            'We help health systems modernize care delivery through health IT and mid-revenue cycle work. That includes clinical system optimization, better care coordination, and full EHR and ERP implementations, along with data migration and complex integrations planned to limit disruption.',
            'When organizations merge or consolidate, we assess technology landscapes and help unify platforms while keeping adoption strong across the enterprise. The aim is cleaner workflows and better patient outcomes.',
          ],
        },
        {
          title: 'Specialty Clinics',
          icon: 'Stethoscope',
          text: 'Specialty practices rely on us to put technology in place that improves patient management, automates routine work, and keeps data accurate. We tailor each engagement so operations run smoothly, systems perform well, and compliance stays intact.',
        },
        {
          title: 'Physician Practices',
          icon: 'ClipboardCheck',
          text: 'Practices of every size use our help to update infrastructure and administrative processes. We improve documentation accuracy, simplify scheduling, and support interoperability, giving staff the tools and guidance to deliver efficient, high-quality care.',
        },
        {
          title: 'Health Information Management',
          icon: 'FileText',
          text: 'From targeted coding help to fully outsourced programs and advisory work, CIMO Global adapts to what your HIM team needs. We support CDI, registries, external audits, and interim management roles, with a focus on stronger clinical and financial results across the revenue cycle.',
        },
      ],
    },
    {
      type: 'solutionGroups',
      id: 'solutions',
      eyebrow: 'Solutions',
      title: 'Our Solutions',
      intro:
        'Our healthcare solutions help you keep care quality high as requirements change. Scalable services and delivery models fit around your operating goals and transformation plans.',
      groups: ['healthcare-information', 'technology-digital'],
    },
    { type: 'serviceModels' },
    { type: 'relatedInsights', tags: ['Healthcare'] },
    {
      type: 'cta',
      title: 'Let’s Improve How Care Gets Delivered',
      body: [
        'CIMO Global can help you modernize systems, improve efficiency, and support better patient outcomes.',
        'Contact our healthcare team to discuss your next project or technology initiative.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [
      'health-information-management',
      'health-information-technology',
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'data-center-mission-critical-solutions',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
    ],
    industries: ['life-sciences', 'public-sector'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
  insightTags: ['Healthcare'],
}
