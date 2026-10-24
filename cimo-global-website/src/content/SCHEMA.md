# Content schema

Every content-driven page is a plain JavaScript module that `export default`s one page object.
Pages are rendered by shared templates (`src/pages/*`) through the section renderer
(`src/components/sections/SectionRenderer.jsx`). Copy is original CIMO Global writing (see
REWRITE-BRIEF.md). Do not invent statistics, clients, certifications, people or other factual claims;
add verified company facts to `src/data/site.js`.

## Page object

```js
export default {
  slug: 'cybersecurity',               // URL segment
  title: 'Cybersecurity',              // short name used in nav, cards, breadcrumbs
  group: 'technology-digital',         // solutions only: see groups below
  seo: { title: 'Cybersecurity Services | CIMO Global', description: '...' }, // ≤ 60 / ≤ 155 chars
  summary: 'One or two sentences used on index cards and in search results.',
  icon: '/images/site/....webp',      // optional: small icon (industries)
  hero: {
    eyebrow: 'Solutions',               // optional small label above H1
    title: 'Cybersecurity',             // H1
    headline: 'Protect Your Business with Modern and Resilient Cybersecurity Solutions',
    body: ['paragraph', 'paragraph'],
    image: '/images/site/2026-03-cybersecurity.webp', // local path from img-map.json
    imageAlt: 'Short description of the image', // '' if purely decorative
  },
  sections: [ /* see section types */ ],
  related: {                            // cross links (slugs only; validated at build)
    solutions: ['cloud', 'technology-infrastructure'],
    industries: ['technology', 'healthcare'],
    services: ['staffing-services'],
    platforms: [],
  },
  insightTags: ['Technologies'],        // optional: insight keywords used to pull related insights
}
```

## Section types (`sections[]`)

Every section may carry `id` (anchor), `eyebrow`, `title`, `intro` (string or string[]), and
`tone: 'light' | 'muted' | 'dark'` (background treatment; renderer alternates sensibly if omitted).

| type | extra fields | renders as |
|---|---|---|
| `split` | `body: string[]`, `image`, `imageAlt`, `imageSide: 'left'|'right'`, `bullets?: string[]`, `cta?: {label,to}` | Text beside an image |
| `cards` | `items: [{title, text?, body?: string[], list?: string[], icon?, image?, imageAlt?, to?}]`, `columns?: 2|3|4`, `variant?: 'icon'|'plain'|'image'|'outcome'` | Card grid |
| `steps` | `items: [{title, text}]` | Numbered process |
| `lists` | `groups: [{title, items: string[]}]`, `columns?: 2|3|4` | Capability columns with bullet lists |
| `stats` | `items: [{value, label}]`, `note?` | Verified figures only (copy them exactly) |
| `features` | `items: [{title, text}]`, `image?`, `imageAlt?` | Image + stacked feature list |
| `quote` | `items: [{quote, attribution}]` | Testimonials (only real ones from source) |
| `faq` | `items: [{q, a: string | string[]}]` | Accordion |
| `prose` | `blocks: [{t:'h'|'p'|'ul'|'ol', x?, l?, items?}]` | Long-form text (legal pages) |
| `leaders` | `items: [{name, role, bio: string[], image?}]` | Practice leaders named on source |
| `logos` | `items: [{name, image, to?}]` | Partner badges |
| `cta` | `body: string[]`, `primary: {label, to}`, `secondary?: {label, to}` | Closing call to action band |
| `serviceModels` | – | Shared block: Staffing / Co-Managed / Fully Managed cards |
| `solutionGroups` | `groups?: string[]` (group ids to show; default all) | Shared block: solution families with links |
| `industryGrid` | – | Shared block: 8 industry cards |
| `relatedInsights` | `tags?: string[]`, `limit?` | Shared block: latest insights matching tags |

## Ids and routes (use these exact slugs in `related` and `to`)

- Industries `/industries/:slug/`: life-sciences, consumer-industrial, technology, healthcare, energy,
  business-services, government, public-sector
- Solutions `/solutions/:slug/`: artificial-intelligence, cloud, cybersecurity,
  data-center-mission-critical-solutions, digital-operations-manufacturing, enterprise-applications,
  technology-infrastructure, clinical-operations, post-market-surveillance, product-development,
  manufacturing-operations, regulatory-compliance, field-service-automation,
  organizational-change-management, health-information-management, health-information-technology,
  product-and-software-development-testing, iot-consulting-services, laboratory-services
- Solution groups: `technology-digital` (Technology & Digital Enablement), `science-technology`
  (Science & Technology), `operational-transformation`, `healthcare-information` (Healthcare
  Information & Analytics), `product-innovation` (Product & Innovation)
- Services `/services/:slug/`: staffing-services, co-managed-services, fully-managed-services
- Platforms `/platforms/:slug/`: aws, salesforce, sap, workday
- Other: `/about-us/`, `/contact/`, `/contact/hire-talent/`, `/join-our-network/`,
  `/careers/consultant-careers/`, `/careers/careers/` (internal careers),
  `/all-jobs/`, `/insights/`, `/terms-of-use/`, `/privacy-policy/`, `/platforms/`,
  `/hiring-notice-cybersecurity-tips-for-consultants/`, `/search/`

Internal links use `to: '/path/'` (trailing slash). External links use full `https://` URLs.

## Images

Images live in `public/images/cimo/`. A referenced image that is not present yet falls back to the
animated brand artwork, so pages never show broken images. Card icons use `icon: '<LucideName>'`
(see `src/components/ui/Icon.jsx` for the available names).
