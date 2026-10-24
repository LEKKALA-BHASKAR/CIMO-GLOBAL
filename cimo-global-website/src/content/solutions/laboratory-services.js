// CIMO Global — Laboratory Services. Original copy; structure informed by a reference site.
export default {
  slug: 'laboratory-services',
  title: 'Laboratory Services',
  group: 'science-technology',
  seo: {
    title: 'Laboratory Services and Lab Staffing | CIMO Global',
    description:
      'CIMO Global supports regulated labs with scientific talent, FSP teams, LIMS and automation projects, and quality support that keeps labs audit-ready.',
  },
  summary:
    'CIMO Global provides scientific talent and focused lab services, including LIMS, automation, and quality support, so regulated laboratories stay productive and ready for audit.',
  hero: {
    eyebrow: 'Science & Technology',
    title: 'Laboratory Services',
    headline: 'Lab Talent and Services That Keep Your Science Moving',
    body: [
      'Today’s laboratories run on data, systems, and strict quality rules as much as on bench science. Keeping pace takes the right people and the right digital foundations.',
      'CIMO Global supports lab organizations with skilled scientific professionals and targeted services. We add depth in LIMS, lab automation, and quality assurance, helping your lab stay productive, resilient, and audit-ready.',
    ],
    image: '/images/cimo/solution-laboratory-services.webp',
    imageAlt: 'Laboratory scientist working with samples and automated lab instruments',
  },
  sections: [
    {
      type: 'cards',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'How We Support Laboratories',
      intro:
        'Choose individual specialists, dedicated teams, or complete project delivery, depending on what your lab needs.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Lab Staffing Support',
          text: 'We place skilled lab professionals in QC, R&D, manufacturing support, validation, and lab operations. Careful technical screening and quick onboarding keep routine work and change programs staffed without gaps.',
          icon: 'UserCheck',
        },
        {
          title: 'Functional Service Provider (FSP) Teams',
          text: 'Dedicated FSP teams work inside your lab processes and regulated workflows. They add steady capacity for ongoing tasks such as LIMS use, data integrity work, and QA-driven operations.',
          icon: 'Users',
        },
        {
          title: 'End-to-End Lab Projects',
          text: 'We run lab projects from start to finish, including LIMS rollouts and upgrades, data migration, automation, workflow redesign, and QA remediation. Your scientists stay focused on their core analytical work.',
          icon: 'Workflow',
        },
        {
          title: 'Lab Setup, Expansion, and Relocation',
          text: 'Opening, growing, or moving a lab brings system, equipment, documentation, and validation work. We plan and coordinate it so operations continue and the new space meets regulatory and digital requirements.',
          icon: 'Building2',
        },
        {
          title: 'Quality and Compliance Support',
          text: 'We help labs strengthen QMS processes, data integrity, documentation, and audit readiness. Typical tasks include writing SOPs, remediation, validation documentation, and change management under GxP.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Digital and System Enablement',
          text: 'We support LIMS, lab automation, ERP interfaces, and instrument integration. Reliable, compliant data flows improve traceability and reporting and help the lab scale efficiently.',
          icon: 'CircuitBoard',
        },
      ],
    },
    {
      type: 'features',
      id: 'impact',
      eyebrow: 'Capabilities',
      title: 'What We Bring to the Lab',
      intro:
        'Flexible talent, cross-functional project skills, and systems knowledge help laboratories run reliably.',
      image: '/images/cimo/pool-lab-research.webp',
      imageAlt: 'Researchers working at a laboratory bench with scientific equipment',
      items: [
        { title: 'Skilled Scientific Talent', text: 'Lab professionals from technician to PhD level who support daily work, project peaks, and changing needs.' },
        { title: 'Cross-Functional Project Skills', text: 'Know-how across quality, validation, data management, IT, and lab systems for implementations, automation, and ongoing improvement.' },
        { title: 'Stable Operations', text: 'Flexible staffing and project teams that keep throughput steady during transitions and system changes.' },
        { title: 'Modern, Compliant Labs', text: 'Help with system modernization, automation, and GxP-aligned processes that raise data integrity and audit readiness.' },
      ],
    },
    {
      type: 'cards',
      id: 'why-cimo',
      eyebrow: 'Why CIMO Global',
      title: 'Why Labs Choose CIMO Global',
      intro:
        'We combine scientific understanding, lab systems knowledge, and flexible delivery for laboratories that face regulatory scrutiny.',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        { title: 'Technically Grounded Recruiting', text: 'Candidate screening informed by subject matter experts, so placements fit your lab’s technical and system needs.', icon: 'Search' },
        { title: 'Cross-Functional Specialists', text: 'Access to QA, regulatory, validation, IT, automation, and lab systems expertise for connected lab operations.', icon: 'Network' },
        { title: 'Quality and Reliability', text: 'Structured delivery and scientific rigor that protect data integrity and keep workflows compliant.', icon: 'BadgeCheck' },
        { title: 'Broad Laboratory Scope', text: 'Support for pharmaceutical, biotech, food, chemical, cosmetics, and contract testing laboratories.', icon: 'TestTubeDiagonal' },
        { title: 'Flexible Engagement Models', text: 'From a single specialist to co-managed teams or full project delivery, scaled to your operational and compliance needs.', icon: 'Handshake' },
        { title: 'Full-Service Lab Support', text: 'One provider for lab modernization, LIMS programs, automation, and end-to-end lab transformation.', icon: 'Microscope' },
      ],
    },
    { type: 'relatedInsights', tags: ['Life Sciences', 'Consumer & Industrial'] },
    {
      type: 'cta',
      title: 'Give Your Laboratory the Support It Needs',
      body: [
        'Whether you need extra hands at the bench or a partner for a LIMS project, CIMO Global can help. Contact us to discuss your lab environment and goals.',
      ],
      primary: { label: 'Contact Us', to: '/contact/' },
    },
  ],
  related: {
    solutions: ['regulatory-compliance', 'manufacturing-operations', 'product-development'],
    industries: ['life-sciences', 'consumer-industrial'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
  insightTags: ['Life Sciences'],
}
