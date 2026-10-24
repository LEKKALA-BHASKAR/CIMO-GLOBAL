// CIMO Global — Energy. Original copy; structure informed by a reference site.
export default {
  slug: 'energy',
  title: 'Energy',
  seo: {
    title: 'Energy Engineering & Operations Support | CIMO Global',
    description:
      'Engineering, IT, and compliance specialists who help utilities and energy producers modernize assets, improve reliability, and stay compliant.',
  },
  summary:
    'CIMO Global supports utilities, power producers, and energy suppliers with engineering, IT, and operations expertise that strengthens reliability and resilience.',
  iconName: 'Zap',
  cardText:
    'Engineering, operations, and environmental expertise that helps energy organizations run safe, reliable, and efficient assets.',
  hero: {
    eyebrow: 'Industries',
    title: 'Energy',
    headline: 'Reliable Expertise for a Changing Energy Landscape',
    body: [
      'Energy organizations must keep the lights on while they upgrade aging infrastructure, modernize IT, and respond to tighter regulatory and sustainability demands.',
      'CIMO Global provides utilities, power producers, and energy suppliers with engineering, IT, operations, and modernization support that improves performance and builds systems ready for what comes next.',
    ],
    image: '/images/cimo/industry-energy.webp',
    imageAlt: 'Power transmission lines and substation equipment at dusk',
  },
  sections: [
    {
      type: 'cards',
      id: 'areas-of-focus',
      eyebrow: 'Where we work',
      title: 'Areas of Focus',
      intro:
        'Our work spans the energy value chain, from nuclear and hydro generation to utilities, grid upgrades, and oil and gas infrastructure. Our teams combine engineering depth, operating experience, and regulatory knowledge to keep critical programs on track.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Commercial Nuclear Power',
          icon: 'Atom',
          text: 'We support utilities and EPC firms working with major reactor designs, including light water reactors and CANDU systems. Our engineers help with life extension and uprate programs, outages and refueling, safety system upgrades, and regulatory and environmental compliance.',
        },
        {
          title: 'Small & Micro Modular Reactors',
          icon: 'Boxes',
          text: 'Next-generation reactors promise flexible, distributed power. We help bring them online with design and integration support, modular construction planning, balance-of-plant engineering, and digital twin models that improve performance over the asset’s life.',
        },
        {
          title: 'Nuclear Fuel Supply Chain',
          icon: 'Route',
          text: 'A strong domestic fuel cycle supports energy independence. We provide engineering and operations expertise for mining and milling, conversion and enrichment, fuel fabrication, quality assurance, and other critical supply chain activities.',
        },
        {
          title: 'Hydroelectric Generation',
          icon: 'Gauge',
          text: 'Our engineering and modernization work helps hydro facilities run more efficiently and reliably. Typical projects include turbine and generator upgrades, monitoring and automation improvements, and structural engineering for dam safety and compliance.',
        },
        {
          title: 'Fossil Fuel Generation',
          icon: 'Fuel',
          text: 'Coal and natural gas plants use our engineering and consulting support to improve performance, meet compliance obligations, and lower environmental impact. We work on plant modernization, emissions controls, turbine and boiler tuning, and asset management supported by digital twins.',
        },
        {
          title: 'Utilities & Grid Modernization',
          icon: 'Zap',
          text: 'We help utilities build a stronger, more reliable grid. Our support covers grid planning and protection, SCADA and EMS upgrades, cybersecurity, transmission and distribution engineering, and the integration of distributed energy resources and electrification infrastructure.',
        },
        {
          title: 'Oil & Gas: Midstream, Downstream & Refining',
          icon: 'Factory',
          text: 'We deliver engineering and technical support for pipeline upgrades for hydrogen blending and renewable natural gas, LNG facilities and export terminals, refinery modernization, emissions reduction, and performance optimization using digital twins.',
        },
      ],
    },
    {
      type: 'split',
      id: 'digital-transformation',
      eyebrow: 'Digital',
      title: 'Digital Transformation in Energy',
      body: [
        'Reliability and efficiency in energy now depend heavily on digital systems. CIMO Global helps utilities and energy providers build data-driven operations by bringing IoT, automation, robotics, AI, cybersecurity, and real-time analytics into critical environments.',
        'We align people, processes, and technology so modernization holds up in daily operations and leaves you with infrastructure that can adapt.',
      ],
      image: '/images/cimo/pool-engineering-site.webp',
      imageAlt: 'Engineers in safety gear reviewing plans at an industrial site',
      imageSide: 'right',
      tone: 'muted',
    },
    {
      type: 'lists',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Our Capabilities',
      intro:
        'Designing, running, upgrading, and maintaining energy systems takes hands-on engineering and disciplined project execution. Our capabilities cover the full operating lifecycle with regulatory requirements built in.',
      columns: 3,
      groups: [
        {
          title: 'Mechanical & Process Engineering',
          items: ['Plant Maintenance & Reliability', 'Mechanical Integrity & Pressure Vessel Design', 'Quality & Manufacturing Engineering', 'Fire Protection & Safety', 'Process Engineering & System Modeling'],
        },
        {
          title: 'Electrical & Controls Engineering',
          items: ['Process Controls (PLC, DCS, HMI, SCADA)', 'Instrumentation Engineering', 'Electrical Design & Drafting', 'System Walkdowns & Field Support'],
        },
        {
          title: 'Project Delivery & Management',
          items: ['EPC Support & Project Controls', 'Planning, Scheduling & Estimating', 'Outages, Shutdowns & Turnarounds', 'Construction & Field Engineering', 'Enterprise Systems Support (Primavera, Maximo, SAP, Passport)'],
        },
        {
          title: 'Digital & Data',
          items: ['Industrial IoT & Smart Grid Integration', 'Predictive Maintenance & Analytics', 'Operational Dashboards & Insights', 'Cloud Platforms & Cybersecurity'],
        },
        {
          title: 'Regulatory & Environmental Compliance',
          items: ['Health, Safety & Environmental Programs', 'Permitting & Compliance Reporting', 'Environmental Monitoring', 'Sustainability & Risk Reduction'],
        },
      ],
    },
    {
      type: 'solutionGroups',
      id: 'solutions',
      eyebrow: 'Solutions',
      title: 'Our Solutions',
      intro:
        'Our energy solutions help you operate safely, manage risk, and get more from your assets. We support modernization without losing sight of reliability and compliance.',
      groups: ['technology-digital', 'operational-transformation', 'product-innovation'],
    },
    { type: 'serviceModels' },
    { type: 'relatedInsights', tags: ['Energy'] },
    {
      type: 'cta',
      title: 'Planning an Energy Project?',
      body: [
        'CIMO Global can help you strengthen operations, upgrade infrastructure, and stay compliant across generation, transmission, and supply.',
        'Contact our energy team to discuss your next project or technology initiative.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'data-center-mission-critical-solutions',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
      'field-service-automation',
      'organizational-change-management',
      'product-and-software-development-testing',
    ],
    industries: ['consumer-industrial', 'government'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: ['sap'],
  },
  insightTags: ['Energy'],
}
