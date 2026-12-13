// CIMO Global — Life Sciences. Original copy; structure informed by a reference site.
export default {
  slug: 'life-sciences',
  title: 'Life Sciences',
  seo: {
    title: 'Life Sciences Consulting & Talent | CIMO Global',
    description:
      'Clinical, regulatory, quality, manufacturing, and digital specialists for pharma, biotech, and medtech teams, from early research to post-market.',
  },
  summary:
    'Across pharma, biotech, and medtech, CIMO Global covers every lifecycle stage, from research and clinical to regulatory, quality, manufacturing, and post-market, with specialists for each.',
  iconName: 'Dna',
  cardText:
    'Scientific, regulatory, quality, and digital expertise for pharma, biotech, and medtech teams, from discovery through post-market.',
  hero: {
    eyebrow: 'Industries',
    title: 'Life Sciences',
    headline: 'All Life Sciences, From Lab Bench to Patient',
    body: [
      'Life sciences companies are asked to develop faster, document more, and launch into tighter regulatory scrutiny, all at the same time.',
      'CIMO Global supplies the practitioners and delivery support that pharmaceutical, biotechnology, and medical technology organizations need at each stage of the product lifecycle.',
      'We help sharpen R&D, run clinical programs efficiently, prepare for inspections and submissions, and update the digital systems behind it all, so your scientists can stay focused on the work that helps patients.',
    ],
    image: '/images/cimo/industry-life-sciences.webp',
    imageAlt: 'Scientists working with samples in a modern research laboratory',
  },
  sections: [
    {
      type: 'cards',
      id: 'areas-of-focus',
      eyebrow: 'Where we work',
      title: 'Areas of Focus',
      intro:
        'Our teams work across the life sciences value chain. They combine scientific, clinical, regulatory, and technical depth, and they adapt to the pace and controls of regulated environments.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Pharmaceuticals',
          icon: 'Pill',
          body: [
            'Drug makers face rising expectations from regulators and patients alike. We support development, quality, compliance, manufacturing, and supply chain work so programs keep moving at each milestone.',
            'Our specialists help refine R&D processes, plan submission strategy, stand up quality systems, prepare for audits, and modernize the technology that supports it.',
          ],
        },
        {
          title: 'Biotechnology',
          icon: 'Dna',
          text: 'From emerging biotechs to established biopharma, we help teams advance complex biologics, scale up production, and work through changing regulatory pathways. Scientific, operational, and digital specialists join your programs from early development through post-market monitoring, helping you keep momentum and stay compliant as you grow.',
        },
        {
          title: 'Medical Technology',
          icon: 'Activity',
          text: 'Device and diagnostics makers rely on us for design support, validation, regulatory work, and post-market performance. Our engineering, quality, and digital practitioners help you meet device regulations across markets, scale manufacturing, strengthen test methods, and keep compliance current over the life of each product.',
        },
      ],
    },
    {
      type: 'lists',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Our Capabilities',
      intro:
        'Bring in one expert or a fully staffed project team. Either way, our practitioners cover the scientific, operational, regulatory, and digital work that life sciences programs depend on.',
      columns: 3,
      tone: 'muted',
      groups: [
        {
          title: 'Clinical Operations & Biometrics',
          items: ['Clinical Trial Operations', 'Biostatistics & Data Management', 'Medical & Regulatory Writing', 'Bioinformatics', 'Medical Affairs Support', 'Statistical Programming', 'Clinical Data Visualization'],
        },
        {
          title: 'Research & Development',
          items: ['Analytical Chemistry', 'Product Development', 'Tech Transfer & Scale-Up', 'Design Specification Authoring & Review', 'Mechanical & Electrical Engineering', 'SOP Development', 'Process Development'],
        },
        {
          title: 'Regulatory Affairs',
          items: ['EU MDR & IVDR Readiness', 'Global Submissions', 'Post-Market Regulatory Support', 'Regulatory Strategy', 'Alignment With International Standards', 'Risk Assessment', 'QMS Modernization'],
        },
        {
          title: 'Manufacturing & Process Validation',
          items: ['Process & Equipment Validation', 'Technology Transfer', 'Commissioning, Qualification & Validation (CQV)', 'Manufacturing Operations Support', 'Test Method Validation', 'Cleaning Validation'],
        },
        {
          title: 'Digital Manufacturing',
          items: ['MES Deployment & Tuning', 'Manufacturing Systems Integration', 'Automation & Robotics', 'Production Digital Twins', 'Live Plant Monitoring', 'Smart Factory & Industry 4.0 Programs', 'Equipment Connectivity & IoT', 'Advanced Process Control'],
        },
        {
          title: 'Quality Assurance & Quality Control',
          items: ['Compliance & Risk Assessment', 'Investigations & CAPA', 'Product & Microbiology Testing', 'Stability Programs', 'Nonconformance Management', 'Post-Market CAPA'],
        },
        {
          title: 'Post-Market Surveillance & Risk',
          items: ['Complaint Handling', 'Audit & Inspection Preparation', 'Risk Mitigation & Remediation', 'Surveillance Reporting', 'Corrective Action Programs', 'Supplier Audits', 'Regulatory Readiness Reviews'],
        },
        {
          title: 'Data Management & Bioinformatics',
          items: ['Data Integrity & Governance', 'Clinical Data Management', 'Bioinformatics Platforms', 'Analytics & Reporting', 'Data Migration', 'Validation Scripting'],
        },
        {
          title: 'Enterprise Applications',
          items: ['SAP', 'Oracle', 'Workday', 'Microsoft Dynamics 365', 'JD Edwards', 'Infor', 'NetSuite', 'Salesforce', 'PeopleSoft'],
        },
        {
          title: 'AI & Automation',
          items: ['Machine Learning & Predictive Models', 'Intelligent Automation & Robotics', 'Computer Vision', 'Natural Language Processing', 'Digital Twins', 'Operational Agility Programs'],
        },
        {
          title: 'Cloud & Infrastructure',
          items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Oracle Cloud', 'IBM Cloud', 'Hybrid Cloud Integration', 'Infrastructure Optimization'],
        },
        {
          title: 'Cybersecurity & Data Integrity',
          items: ['Secure Architecture Design', 'Endpoint Protection', 'Threat Modeling', 'Network & Cloud Security', 'Encryption', 'Connected Device Security', 'Data Privacy'],
        },
      ],
    },
    {
      type: 'solutionGroups',
      id: 'solutions',
      eyebrow: 'Solutions',
      title: 'Our Solutions',
      intro:
        'Our solutions are built for regulated product companies. They combine scientific, regulatory, operational, and digital skills to keep programs compliant, efficient, and moving.',
      groups: ['science-technology', 'technology-digital', 'operational-transformation'],
    },
    { type: 'serviceModels' },
    { type: 'relatedInsights', tags: ['Life Sciences'] },
    {
      type: 'cta',
      title: 'Let’s Talk About Your Next Life Sciences Program',
      body: [
        'Whether you are preparing a submission, scaling a process, or modernizing quality systems, CIMO Global can help you plan and deliver it.',
        'Reach out to start a conversation with our life sciences team.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [
      'clinical-operations',
      'product-development',
      'regulatory-compliance',
      'manufacturing-operations',
      'post-market-surveillance',
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'data-center-mission-critical-solutions',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
      'field-service-automation',
      'organizational-change-management',
    ],
    industries: ['healthcare', 'consumer-industrial'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: ['sap', 'workday', 'salesforce', 'aws'],
  },
  insightTags: ['Life Sciences'],
}
