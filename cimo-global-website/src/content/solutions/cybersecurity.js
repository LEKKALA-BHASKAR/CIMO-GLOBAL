// CIMO Global — Cybersecurity. Original copy; structure informed by a reference site.
export default {
  slug: 'cybersecurity',
  title: 'Cybersecurity',
  group: 'technology-digital',
  seo: {
    title: 'Cybersecurity Consulting | CIMO Global',
    description:
      'CIMO Global builds risk-based security programs covering governance, architecture, identity, data protection, testing, and incident response.',
  },
  summary:
    'Risk-based security programs spanning strategy, governance, architecture, identity, data protection, testing, and incident response.',
  hero: {
    eyebrow: 'Technology & Digital Enablement',
    title: 'Cybersecurity',
    headline: 'Security That Keeps Pace with Your Business',
    body: [
      'Every new platform, partner connection, and connected device widens the surface you have to defend. Security has to grow with the business, not trail behind it.',
      'CIMO Global helps you build security programs that are grounded in business risk and built into enterprise, cloud, and operational technology environments. The result is protection that supports transformation instead of stalling it.',
    ],
    image: '/images/cimo/solution-cybersecurity.webp',
    imageAlt: 'Security analyst reviewing threat monitoring screens in a security operations center',
  },
  sections: [
    {
      type: 'cards',
      id: 'capabilities',
      eyebrow: 'What we deliver',
      title: 'Cybersecurity Capabilities',
      intro:
        'Our security work brings strategy, governance, architecture, and day-to-day protection together in one program. It reflects how threats work today, where identity, cloud, and operational systems matter as much as the traditional perimeter.',
      variant: 'icon',
      columns: 3,
      items: [
        {
          title: 'Security Strategy and Roadmaps',
          text: 'We set a security direction that reflects your business goals, risk appetite, regulatory obligations, and change programs, so each investment has a clear purpose and a way to measure it.',
          icon: 'Compass',
        },
        {
          title: 'Governance, Risk, and Compliance',
          text: 'We write and refresh policies, map controls to the frameworks you answer to, and run ongoing risk reviews, improving accountability and making audits easier to prepare for.',
          icon: 'Scale',
        },
        {
          title: 'Secure Architecture and Engineering',
          text: 'We design applications, infrastructure, and cloud environments to be secure by default, applying Zero Trust and threat-informed principles as you retire legacy systems and adopt new ones.',
          icon: 'Layers',
        },
        {
          title: 'Identity, Access, and Endpoints',
          text: 'We tighten identity governance, access policies, and endpoint protection across IT and OT, making it harder for anyone to reach systems they shouldn’t.',
          icon: 'Fingerprint',
        },
        {
          title: 'Application and Data Security',
          text: 'We support secure coding practices, data classification, and encryption so sensitive information stays protected from creation through archive.',
          icon: 'Lock',
        },
        {
          title: 'Threat Detection and Response',
          text: 'We strengthen monitoring, incident response plans, and escalation paths so threats are spotted early, investigated quickly, and contained before they disrupt the business.',
          icon: 'Radar',
        },
        {
          title: 'Vulnerability Testing and Validation',
          text: 'We run vulnerability assessments and penetration tests across applications, infrastructure, cloud, and operational systems, then turn the findings into a ranked remediation plan.',
          icon: 'Bug',
        },
      ],
    },
    {
      type: 'features',
      id: 'impact',
      eyebrow: 'Outcomes',
      title: 'The CIMO Global Impact',
      intro:
        'Good security work shows up as fewer surprises, faster recovery, and smoother audits. We help you connect security activity to the business results executives care about.',
      items: [
        { title: 'Consistent Protection Everywhere', text: 'Security controls extend across infrastructure, applications, cloud, and operations instead of stopping at departmental lines.' },
        { title: 'Smaller Attack Surface', text: 'Sound architecture, tighter controls, and better governance close common gaps and lower the chance of an incident.' },
        { title: 'Quicker Containment', text: 'Clearer visibility and practiced response steps help teams isolate threats before they cause extended downtime.' },
        { title: 'Smoother Audits', text: 'Documented governance and repeatable processes make it easier to show regulators and auditors what you do and why.' },
        { title: 'Steadier Operations', text: 'Systems, data, and services stay available as threats change, supporting continuity for critical work.' },
      ],
    },
    {
      type: 'cards',
      id: 'why-cimo',
      eyebrow: 'Why CIMO Global',
      title: 'Why Work with CIMO Global',
      intro: 'We pair experienced security practitioners with a practical, business-minded way of delivering.',
      variant: 'icon',
      columns: 3,
      tone: 'muted',
      items: [
        { title: 'Security and Industry Knowledge', text: 'Our practitioners bring experience in regulated sectors such as life sciences, healthcare, financial services, technology, energy, and manufacturing.', icon: 'Briefcase' },
        { title: 'Whole-Environment View', text: 'We understand how security touches enterprise applications, cloud platforms, operational technology, and transformation programs.', icon: 'Network' },
        { title: 'Structured Delivery', text: 'Defined methods keep execution consistent, governance clear, and progress easy to measure.', icon: 'ClipboardCheck' },
        { title: 'Risk-First Thinking', text: 'We build governance and risk capabilities that can expand as your business and technology change.', icon: 'ShieldCheck' },
        { title: 'Flexible Engagement Models', text: 'Engage us for staffing, a co-managed team, or a fully managed program, depending on what the work needs.', icon: 'Handshake' },
        { title: 'Built to Last', text: 'We aim for security programs your team can sustain and improve long after an engagement ends.', icon: 'Shield' },
      ],
    },
    { type: 'relatedInsights', tags: ['Technologies', 'Government'] },
    {
      type: 'cta',
      title: 'Strengthen Your Security Posture',
      body: [
        'Customers, regulators, and partners all expect you to protect what they entrust to you. We can help you build a security program that anticipates threats and supports your business goals.',
        'Talk with our team about your priorities and where you feel most exposed.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
  related: {
    solutions: ['cloud', 'technology-infrastructure', 'artificial-intelligence'],
    industries: ['technology', 'government', 'healthcare', 'energy'],
    services: ['staffing-services', 'co-managed-services', 'fully-managed-services'],
    platforms: [],
  },
  insightTags: ['Technologies'],
}
