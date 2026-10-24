// Company facts used across the site. Every value is taken from oxfordcorp.com (retrieved 2026-10-24);
// the source page is noted next to each group. Do not add values that are not published by Oxford.

export const company = {
  name: 'Oxford Global Resources',
  shortName: 'Oxford',
  legalName: 'Oxford Global Resources, LLC', // homepage Organization JSON-LD + footer copyright
  foundingYear: 1984, // homepage Organization JSON-LD; /contact/ "First office opened in 1984"
  tagline: 'Professional Services That Power Business Transformation', // homepage H1
  description:
    'Oxford Global Resources delivers flexible professional services, from specialized talent to fully managed solutions, helping organizations solve complex business and technical challenges.', // homepage meta description
  phone: '844-600-3395', // global footer
  phoneHref: 'tel:+18446003395',
  headquarters: {
    // homepage Organization JSON-LD
    street: '900 Cummings Center #326T',
    city: 'Beverly',
    region: 'MA',
    postalCode: '01915',
    country: 'United States',
  },
  myOxfordUrl: 'https://www.myoxfordcorp.com/psp/OGR/?cmd=login&languageCd=ENG&site=usa&', // utility bar "My Oxford"
  internalJobsUrl: 'https://oxfordcorp.wd108.myworkdayjobs.com/Oxford_Careers', // Careers menu "Open Positions"
  liveJobBoardUrl: 'https://www.oxfordcorp.com/all-jobs/',
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/oxford-global-resources/' },
    { name: 'Instagram', href: 'https://www.instagram.com/oxfordglobalresources/' },
  ],
}

// /about-us/ "Oxford by the Numbers"
export const companyStats = [
  { value: '900+', label: 'Employees worldwide' },
  { value: '40+', label: 'Years’ experience' },
  { value: '28', label: 'Offices globally' },
  { value: '75,000+', label: 'Projects completed' },
  { value: '50,000+', label: 'Companies supported with professional services' },
  { value: '3,400+', label: 'Consultants currently working' },
]

// /contact/ "Our Locations"
export const regions = [
  {
    id: 'us',
    name: 'United States',
    facts: [
      { value: '17', label: 'Offices' },
      { value: '578', label: 'Employees' },
      { value: '40,000+', label: 'Clients supported' },
      { value: '1984', label: 'First office opened' },
    ],
    offices: [
      { area: 'Arizona', cities: ['Chandler'] },
      { area: 'California', cities: ['San Jose', 'San Diego'] },
      { area: 'Florida', cities: ['Palm Beach Gardens'] },
      { area: 'Illinois', cities: ['Chicago'] },
      { area: 'Massachusetts', cities: ['Andover', 'Beverly'] },
      { area: 'Minnesota', cities: ['Minneapolis'] },
      { area: 'Ohio', cities: ['Cincinnati', 'Cleveland', 'Columbus'] },
      { area: 'Pennsylvania', cities: ['Pittsburgh'] },
      { area: 'Texas', cities: ['Fort Worth'] },
      { area: 'District of Columbia', cities: ['Washington, DC'] },
      { area: 'Wisconsin', cities: ['Madison', 'Milwaukee'] },
    ],
  },
  {
    id: 'europe',
    name: 'Europe',
    facts: [
      { value: '11', label: 'Offices' },
      { value: '229', label: 'Employees' },
      { value: '10,000+', label: 'Clients supported' },
      { value: '1994', label: 'First office opened' },
    ],
    offices: [
      { area: 'Belgium', cities: ['Antwerp', 'Mont-Saint-Guibert', 'Mechelen'] },
      { area: 'Germany', cities: ['Düsseldorf', 'Ibbenbueren'] },
      { area: 'Ireland', cities: ['Cork'] },
      { area: 'Netherlands', cities: ['Schiphol'] },
      { area: 'Spain', cities: ['Barcelona', 'Madrid'] },
      { area: 'Switzerland', cities: ['Zug'] },
      { area: 'United Kingdom', cities: ['London'] },
    ],
  },
]

// Utility-bar language/region switcher on oxfordcorp.com. These are Oxford's own regional sites,
// linked externally (they are not rebuilt in this project).
export const regionalSites = [
  { label: 'United States', lang: 'en-US', href: 'https://www.oxfordcorp.com/', current: true },
  { label: 'English (International)', lang: 'en', href: 'https://www.oxfordcorp.com/en/' },
  { label: 'Nederlands', lang: 'nl', href: 'https://www.oxfordcorp.com/nl/' },
  { label: 'Nederlands (België)', lang: 'nl-BE', href: 'https://www.oxfordcorp.com/nl-d/' },
  { label: 'Français', lang: 'fr', href: 'https://www.oxfordcorp.com/fr/' },
  { label: 'Deutsch', lang: 'de', href: 'https://www.oxfordcorp.com/de/' },
  { label: 'Español', lang: 'es', href: 'https://www.oxfordcorp.com/es/' },
]

// Homepage "Explore Our Service Models"
export const serviceModelsIntro =
  'Oxford offers three flexible service models designed to support your organization at every stage of delivery. From staffing individual specialists to collaborative project execution or fully managed programs, each model provides the expertise, structure, and scalability needed to achieve your goals.'
