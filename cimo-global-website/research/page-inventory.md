# Page inventory

Every route of the CIMO Global site, the reference page that informed its structure, the content
module that holds its copy, and its banner image slot. Banner files go in `public/images/cimo/`;
until a file exists, the page shows the animated brand artwork instead.

| Route | Template | Content module | Banner image | Structure reference (oxfordcorp.com) |
|---|---|---|---|---|
| `/` | Home | `src/content/home.js` | `home-hero.webp` | `/` |
| `/about-us/` | Content page | `pages/about-us.js` | `page-about.webp` | `/about-us/` |
| `/industries/` | Landing | `industries/_index.js` | `index-industries.webp` | `/industries/` |
| `/industries/<slug>/` ×8 | Detail | `industries/<slug>.js` | `industry-<slug>.webp` | `/industries/<slug>/` |
| `/solutions/` | Landing (solution catalog) | `solutions/_index.js` | `index-solutions.webp` | `/solutions/` |
| `/solutions/<slug>/` ×19 | Detail | `solutions/<slug>.js` | `solution-<slug>.webp` | `/solutions/<slug>/`, `/iot-consulting-services/`, `/en/solutions/laboratory-services/` |
| `/services/` | Landing (with responsibility matrix) | `services/_index.js` | `index-services.webp` | `/services/` |
| `/services/<slug>/` ×3 | Detail | `services/<slug>.js` | `service-<slug>.webp` | `/services/<slug>/` |
| `/platforms/` | Landing | `platforms/_index.js` | `index-platforms.webp` | `/partners/` (empty on source) |
| `/platforms/<slug>/` ×4 (sap, salesforce, workday, aws) | Detail | `platforms/<slug>.js` | `platform-<slug>.webp` | `/partners/<slug>/` |
| `/insights/` | Insights library (filters, search, pagination) | `src/data/insights/index.json` | `index-insights.webp` | `/insights/` |
| `/insights/<type>/<slug>/` ×9 | Article | `src/data/insights/posts/<slug>.json` | uses pool images | `/insights/<type>/<slug>/` |
| `/careers/consultant-careers/` | Content page | `pages/consultant-careers.js` | `page-consultant-careers.webp` | `/careers/consultant-careers/` |
| `/careers/careers/` | Content page | `pages/internal-careers.js` | `page-internal-careers.webp` | `/careers/careers/` |
| `/all-jobs/` | Content page | `pages/jobs.js` | `page-jobs.webp` | `/all-jobs/` |
| `/join-our-network/` | Form page (talent form) | `src/pages/ContactPages.jsx` | brand artwork | `/join-our-network/`, `/contact-i-am-talent/` |
| `/contact/` | Form page (inquiry form) | `src/pages/ContactPages.jsx` | brand artwork | `/contact/` |
| `/contact/hire-talent/` | Form page | `src/pages/ContactPages.jsx` | brand artwork | `/contact/hire-talent/` |
| `/terms-of-use/` | Legal | `pages/terms-of-use.js` | none | `/legal-notice/` |
| `/privacy-policy/` | Legal | `pages/privacy-policy.js` | none | `/privacy-policy/` |
| `/hiring-notice-cybersecurity-tips-for-consultants/` | Legal | `pages/applicant-cybersecurity.js` | none | same path |
| `/search/` | Site search (noindex) | `src/pages/SearchPage.jsx` | none | — |
| `/sitemap/` | HTML sitemap | `src/pages/SitemapPage.jsx` | none | — |
| `404.html` | Not found | `src/pages/NotFound.jsx` | none | — |

**Totals:** 61 prerendered routes + 404.

## Reference pages deliberately not carried over

| Oxford page | Reason |
|---|---|
| `/oxford-sales-academy/` | Oxford-specific program |
| `/en/modern-slavery-statement/` | Oxford's legal statement (CIMO must publish its own if required) |
| Regional sites `/en/`, `/nl/`, `/nl-d/`, `/fr/`, `/de/`, `/es/` | CIMO Global has no regional sites |
| `/jobs/<id>/` (job sitemaps) | Live job feed; not reproducible statically |
| 432 insight posts | Oxford's articles and client case studies; replaced by 9 original articles |
| `/interview-form/`, `/job-opportunities/`, `/careers/`, `/partners/` | Thin/utility pages without content |

## Image slots

Detail and landing pages: one banner each (keys above). Shared pool (used inside sections and
articles): `pool-team-collaboration`, `pool-consulting-workshop`, `pool-engineering-site`,
`pool-lab-research`, `pool-healthcare-technology`, `pool-datacenter`, `pool-factory-automation`,
`pool-remote-collaboration`, `pool-recruiter-conversation`, `pool-city-skyline`.
Run `npm run catalog` to list which referenced images are still missing.
