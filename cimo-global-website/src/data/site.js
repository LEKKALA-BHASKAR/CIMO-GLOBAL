// CIMO Global company settings — the single place to add verified company details.
// Fields left empty ('' or []) are simply not rendered anywhere on the site. Do not add values
// that CIMO Global has not confirmed.

export const company = {
  name: 'CIMO Global',
  legalName: 'CIMO Global', // e.g. 'CIMO Global, Inc.' once confirmed
  tagline: 'Talent and delivery for the work that matters most',
  description:
    'CIMO Global provides specialized talent, co-managed delivery, and fully managed services to help organizations deliver complex technical and business work.',
  // Contact details — fill these in to show them in the header, footer, contact page and forms.
  phone: '', // e.g. '+1 555 010 0000'
  email: '', // e.g. 'hello@cimoglobal.com'
  address: null, // e.g. { street: '', city: '', region: '', postalCode: '', country: '' }
  social: [], // e.g. [{ name: 'LinkedIn', href: 'https://www.linkedin.com/company/…' }]
}

export const phoneHref = company.phone ? `tel:${company.phone.replace(/[^\d+]/g, '')}` : ''

export const serviceModelsIntro =
  'Every organization needs a different level of support. CIMO Global offers three engagement models, from individual specialists to shared delivery to complete program ownership, so you can choose the balance of control and capacity that fits the work.'
