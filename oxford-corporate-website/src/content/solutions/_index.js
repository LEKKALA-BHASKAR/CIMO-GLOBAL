// Source: https://www.oxfordcorp.com/solutions/ (retrieved 2026-10-24)
// IoT Consulting Services and Laboratory Services are not listed on the source index; they are
// standalone/international pages on oxfordcorp.com and are appended to their families here using
// their own page summaries (see `appended`).
export default {
  slug: '_index',
  title: 'Solutions',
  sourceUrl: 'https://www.oxfordcorp.com/solutions/',
  seo: {
    title: 'Digital, Operational & Life Sciences Solutions | Oxford',
    description:
      'Explore Oxford transformation solutions across technology, operations, and life sciences. Modernize, optimize performance, and scale up.',
  },
  summary:
    'Focused capability areas across technology, operations, and life sciences that help organizations modernize, operate, and scale with confidence.',
  hero: {
    eyebrow: 'What We Do',
    title: 'Solutions',
    headline: 'Accelerate Transformation with Solutions Built for Growth',
    body: [
      'We help organizations deliver transformation with confidence by combining strategic insight, technical expertise, and practical delivery. Our solutions are organized into focused capability areas that reflect how modern organizations build, operate, and scale.',
      'Whether you are modernizing technology platforms, optimizing operations, advancing product development, or supporting regulated life sciences programs, we provide the expertise and delivery models needed to deliver measurable outcomes.',
    ],
    image: '/images/site/2026-04-solutions-2.webp',
    imageAlt: '',
  },
  sections: [
    {
      type: 'solutionCatalog',
      id: 'solution-areas',
      eyebrow: 'Solution areas',
      title: 'Explore Our Solution Areas',
      intro: 'Focused capabilities designed to help you modernize, operate, and scale with confidence.',
      groups: [
        {
          id: 'technology-digital',
          description:
            'Solutions that modernize and connect systems, platforms, and data to improve performance, strengthen resilience, and enable scalable growth.',
          items: [
            { slug: 'artificial-intelligence', text: 'We help organizations adopt AI with clarity, responsibility, and scale, from strategy and use-case prioritization through model development and governance, delivering practical solutions that drive efficiency, insight, and long-term value.' },
            { slug: 'cloud', text: 'We help organizations optimize and manage cloud environments across strategy, migration, automation, security, and financial governance, enabling scalable, secure, and cost-efficient cloud operations aligned with business goals.' },
            { slug: 'cybersecurity', text: 'We strengthen cybersecurity programs through governance, architecture, identity protection, data security, and incident response, reducing risk and embedding resilience across systems and operations.' },
            { slug: 'data-center-mission-critical-solutions', text: 'We support data center and mission-critical infrastructure programs across engineering and construction, energy and power, and IT and network, keeping facilities reliable, resilient, and performing from day one.' },
            { slug: 'digital-operations-manufacturing', text: 'We modernize operational technology environments by connecting IT, OT, and data across industrial and enterprise systems, improving visibility, reliability, and performance across connected operations.' },
            { slug: 'enterprise-applications', text: 'We help organizations modernize and integrate enterprise applications, improving data flow, reducing complexity, and enabling more agile, connected, and scalable business operations.' },
            { slug: 'technology-infrastructure', text: 'We strengthen core IT foundations by enhancing network performance, identity management, and infrastructure operations, ensuring stability, resilience, and reliable system performance.' },
            { slug: 'iot-consulting-services', appended: true },
          ],
        },
        {
          id: 'science-technology',
          description:
            'Specialized services supporting product development, clinical execution, regulatory compliance, and post-market performance across the life sciences lifecycle.',
          items: [
            { slug: 'clinical-operations', text: 'We strengthen clinical trial execution through structured operating models, oversight, and coordination, helping organizations maintain control, reduce risk, and deliver high-quality outcomes across studies and programs.' },
            { slug: 'post-market-surveillance', text: 'We support post-market monitoring and vigilance through structured surveillance models, helping organizations manage safety risks, maintain compliance, and generate ongoing insight into product performance.' },
            { slug: 'product-development', text: 'We help organizations strengthen product development models across the lifecycle, improving coordination, governance, and readiness for regulatory submission and commercialization.' },
            { slug: 'manufacturing-operations', text: 'We improve manufacturing performance and operational control through disciplined processes, quality integration, and scalable models that support compliance and production reliability.' },
            { slug: 'regulatory-compliance', text: 'We help organizations build and maintain regulatory and quality frameworks that ensure compliance, reduce risk, and support confident execution across the product lifecycle.' },
            { slug: 'laboratory-services', appended: true },
          ],
        },
        {
          id: 'operational-transformation',
          description:
            'Solutions that optimize processes, strengthen workforce capability, and improve operational performance to drive efficiency, resilience, and sustainable business outcomes.',
          items: [
            { slug: 'field-service-automation', text: 'We modernize field operations through workflow digitization, intelligent scheduling, connected asset data, and real-time visibility, improving productivity, service reliability, and operational efficiency.' },
            { slug: 'organizational-change-management', text: 'We help organizations plan, manage, and sustain change by aligning people, processes, and technology through structured strategy, communication, training, and adoption support that drives lasting transformation.' },
          ],
        },
        {
          id: 'healthcare-information',
          description:
            'Solutions that improve the quality, accessibility, and accuracy of health data to support better decision-making and patient outcomes.',
          items: [
            { slug: 'health-information-management', text: 'We support HIM operations across coding, documentation integrity, revenue cycle alignment, and operational performance to improve accuracy, compliance, and financial outcomes.' },
            { slug: 'health-information-technology', text: 'We support healthcare technology environments across EHR optimization, data integration, interoperability, analytics, and digital enablement to strengthen clinical and operational insight.' },
          ],
        },
        {
          id: 'product-innovation',
          description:
            'Solutions that support product strategy, software development, testing, and lifecycle management to accelerate innovation and deliver high-quality outcomes.',
          items: [
            { slug: 'product-and-software-development-testing', text: 'We support end-to-end product and software delivery across strategy, design, development, testing, validation, and release, helping organizations accelerate innovation while ensuring quality, reliability, and compliance across regulated and non-regulated environments.' },
          ],
        },
      ],
    },
    { type: 'relatedInsights' },
    {
      type: 'cta',
      title: 'Find the Right Solutions for Your Priorities',
      body: [
        'With a broad range of capabilities across technology, operations, and life sciences, we help you identify and apply the solutions that will deliver the greatest impact for your business.',
      ],
      primary: { label: 'Get in Touch', to: '/contact/' },
    },
  ],
}
