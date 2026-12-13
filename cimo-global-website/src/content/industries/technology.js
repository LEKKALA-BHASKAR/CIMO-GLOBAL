// CIMO Global — Technology. Original copy; structure informed by a reference site.
export default {
  slug: 'technology',
  title: 'Technology',
  seo: {
    title: 'Technology Consulting & Engineering | CIMO Global',
    description:
      'Software, hardware, semiconductor, cloud, and data specialists who help technology companies build products and modernize infrastructure.',
  },
  summary:
    'From software and cloud to data, AI, cybersecurity, and infrastructure, CIMO Global covers the full technology landscape with specialists who deliver across every layer of your stack.',
  iconName: 'Cpu',
  cardText:
    'Product engineering, software, cloud, data, and modernization expertise for companies across the technology sector.',
  hero: {
    eyebrow: 'Industries',
    title: 'Technology',
    headline: 'All Technology. One Partner.',
    body: [
      'Technology companies operate on short cycles. New architectures, new chips, and new customer expectations arrive constantly, and teams need to keep up without losing quality.',
      'CIMO Global provides skilled practitioners who combine technical depth with hands-on delivery experience. We support product design, platform modernization, AI adoption, and custom software, helping you ship work that moves the business forward.',
    ],
    image: '/images/cimo/industry-technology.webp',
    imageAlt: 'Engineers reviewing circuit designs and code on large monitors',
  },
  sections: [
    {
      type: 'cards',
      id: 'areas-of-focus',
      eyebrow: 'Where we work',
      title: 'Areas of Focus',
      intro:
        'We support both product engineering and enterprise IT across the technology sector. Our teams bring strong technical skills and an understanding of how your market works, so they can help you reach goals sooner.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Semiconductors & Advanced Manufacturing',
          icon: 'CircuitBoard',
          text: 'We work with fabs, fabless design houses, foundries, and equipment and materials suppliers. Our process engineering, advanced packaging, and yield specialists help you ramp production in a sector that moves very quickly.',
        },
        {
          title: 'Software & Platforms',
          icon: 'CodeXml',
          text: 'Software and platform companies use our teams to build, modernize, and scale core applications. We cover full-stack development, cloud migration, DevOps, and test automation, and we align the work to your product roadmap.',
        },
        {
          title: 'Hardware, Electronics & Embedded Systems',
          icon: 'Cpu',
          text: 'Our engineers support board and chip design, embedded systems, and connected products. That includes ASIC and IC design, FPGA and PCB engineering, and firmware work aimed at faster launches and more reliable products.',
        },
        {
          title: 'Networking & Telecommunications',
          icon: 'Antenna',
          text: 'Carriers, equipment makers, and connectivity providers bring us in for network engineering, 5G, wireless, and fiber work. We help you meet growing demand for bandwidth, speed, and mobile coverage.',
        },
        {
          title: 'Data Centers & Digital Infrastructure',
          icon: 'Server',
          text: 'Hyperscale operators, colocation providers, and infrastructure-heavy firms rely on us to modernize critical systems. Our support spans cloud architecture, power, facilities, and cybersecurity for infrastructure that holds up at scale.',
        },
        {
          title: 'Technology Services & Consulting',
          icon: 'Handshake',
          text: 'Consulting firms, systems integrators, and enterprise software vendors use CIMO Global to add delivery capacity for client projects. Our specialists help with implementation, integration, migration, and managed services on platforms such as Salesforce, AWS, SAP, and Workday.',
        },
      ],
    },
    {
      type: 'lists',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Our Capabilities',
      intro:
        'Our technology work covers software, hardware, semiconductors, data, and digital systems. Here are the core areas where we most often support technology clients.',
      columns: 3,
      tone: 'muted',
      groups: [
        {
          title: 'Software & Application Development',
          items: ['Full-Stack Engineering', 'Cloud Migration & App Modernization', 'Native Mobile & Web Development', 'Agile Delivery, DevOps & CI/CD'],
        },
        {
          title: 'Product Design & Engineering',
          items: ['Embedded Systems & Firmware', 'Electronics & Hardware Design (FPGA, PCB)', 'ASIC & IC Design, Verification & Test (Analog, Digital, RF, Mixed Signal)', 'Product Lifecycle & Reliability Engineering'],
        },
        {
          title: 'Semiconductor Process Engineering',
          items: ['Metrology & Inspection', 'Wet & Dry Etch', 'Deposition (CVD, ALD, PVD)', 'Chemical Mechanical Planarization (CMP)', 'Advanced Packaging'],
        },
        {
          title: 'Fab Facilities & Automation',
          items: ['Power Distribution & Substations', 'Cleanroom Systems (HVAC, CDA)', 'Vacuum & Environmental Controls', 'Chemical Delivery & Wastewater Treatment', 'Installation & Commissioning', 'EHS Compliance (SEMI & Regulatory Standards)'],
        },
        {
          title: 'Telecommunications & Connectivity',
          items: ['Network Planning & Optimization', '5G, Wireless & Fiber Engineering', 'Systems Integration & Field Deployment', 'Telecom Infrastructure Maintenance'],
        },
        {
          title: 'Cloud & Infrastructure',
          items: ['Network & Systems Engineering', 'Cloud Architecture', 'Data Center & Infrastructure Operations'],
        },
        {
          title: 'Data & Digital Transformation',
          items: ['Data Engineering & Analytics', 'AI & Machine Learning', 'Digital Twin Modeling & Simulation', 'ERP & Enterprise Platform Integration', 'Process Automation & Digital Strategy', 'Computer Vision & Defect Detection'],
        },
        {
          title: 'Enterprise Applications & Managed Delivery',
          items: ['Salesforce, AWS, SAP & Workday Expertise', 'Implementation, Migration, Configuration & Testing'],
        },
        {
          title: 'Cybersecurity & Risk',
          items: ['Security Architecture & Risk Reduction', 'Product & Enterprise Security', 'Supply Chain Security & Resilience'],
        },
      ],
    },
    {
      type: 'solutionGroups',
      id: 'solutions',
      eyebrow: 'Solutions',
      title: 'Our Solutions',
      intro:
        'Our solutions help technology organizations innovate faster and lower delivery risk. Flexible engagement models keep your technology plans tied to business goals.',
      groups: ['technology-digital', 'operational-transformation', 'product-innovation'],
    },
    { type: 'serviceModels' },
    { type: 'relatedInsights', tags: ['Technologies'] },
    {
      type: 'cta',
      title: 'Have a Technology Initiative in Motion?',
      body: [
        'CIMO Global can help you speed up product work, harden your systems, and deliver digital programs that last.',
        'Talk with our technology team about your next project.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: [
      'artificial-intelligence',
      'cloud',
      'cybersecurity',
      'digital-operations-manufacturing',
      'enterprise-applications',
      'technology-infrastructure',
      'field-service-automation',
      'organizational-change-management',
      'product-and-software-development-testing',
    ],
    industries: ['consumer-industrial', 'business-services'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: ['salesforce', 'aws', 'sap', 'workday'],
  },
  insightTags: ['Technologies'],
}
