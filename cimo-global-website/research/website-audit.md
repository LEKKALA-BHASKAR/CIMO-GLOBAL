# Website audit

Audit of the three reference websites used to plan the CIMO Global site (researched 2026-10-24).

> **Project direction.** The brief began as a rebuild of oxfordcorp.com. Mid-project the owner
> clarified that the site is for **CIMO Global** and that Oxford is a *structural reference only*:
> no Oxford branding, copy, quotations, people, statistics or claims may appear on the site.
> Everything below describes what was learned from the references; none of their content ships.

## 1. Oxford Global Resources — oxfordcorp.com (structure reference)

**Access.** Fully accessible over HTTPS (WordPress + Divi). `robots.txt` allows crawling except
`/wp-admin/`, `/wp-json/` and `?s=` search. A Yoast sitemap index lists 316 page URLs, 432 insight
posts and 4 job sitemaps. Contact forms are HubSpot embeds rendered by JavaScript, so their fields
were captured with headless Chrome. Hero images are CSS backgrounds loaded from deferred stylesheets
and were also read from the rendered DOM.

**Information architecture (US site).**

| Area | Contents |
|---|---|
| Industries | 8: Life Sciences, Consumer & Industrial, Technology, Healthcare, Energy, Business Services, Government, Public Sector |
| What We Do → Solutions | 17 solutions in 5 families (Technology & Digital Enablement; Science & Technology; Operational Transformation; Healthcare Information & Analytics; Product & Innovation), plus an IoT landing page and an international-only Laboratory Services page |
| What We Do → Services | 3 engagement models: Staffing, Co-Managed, Fully Managed (with a Client / Shared / Provider responsibility matrix) |
| What We Do → Partners | AWS, Salesforce, SAP, Workday |
| Insights | 432 posts: 199 case studies, 176 blogs, 41 news, 12 industry commentary, 2 white papers, 2 webinars; filterable by industry/partner |
| About | Company story, figures, culture/values, recognition, CSR |
| Careers | Consultant careers, live job board (~128 openings), internal careers (external Workday), sales academy |
| Contact | Inquiry form with type selector, office lists by region, talent and hire-talent forms |
| Utility | Legal notice, privacy policy, applicant cybersecurity notice, regional language sites (EN-intl, NL, NL-BE, FR, DE, ES) |

**Page templates observed.** Home; industry (areas of focus → capabilities → solution families →
service models → leadership → CTA); solution (capabilities with icons → impact → why us → leadership →
CTA); service model (overview → benefits → differentiators → industries → process steps → CTA);
partner (expertise → figures → module lists → credentials → CTA); article (facts sidebar for case
studies: Industry / Services / Skills; Challenge → Solution → Result); legal (long-form prose).

**What CIMO Global adopted:** the breadth of the IA (industries × solution families × engagement
models × platforms), the template set, the engagement-model responsibility matrix concept, the
inquiry-type contact form, and the case-study/article structure.
**What was not adopted:** all wording, figures, people, testimonials, partner credentials, offices,
images, icons, legal text, regional sites and the 432 posts.

## 2. Robert Half — roberthalf.com/us/en (design/UX reference)

Accessible. Notable patterns: dark photographic hero with a two-path CTA (find a job / find talent);
deep mega menus organised by audience (job seekers / employers / consulting / insights); tabbed
"specialized talent" module; insight carousel; large statistic callouts; testimonial carousel;
four-column footer with resource links and region/language selector; generous whitespace and
pill-shaped primary buttons.

**Adopted as inspiration:** audience-split CTAs (hire talent / join talent network), mega menus with
descriptive industry entries, pill buttons, insight cards with type tags, four-column footer.

## 3. Quess Corp US — quesscorp.com/us-en (design/UX reference)

Accessible. Effectively a single long page with anchor navigation (who we are, staff augmentation,
RPO, blogs, contact) plus a blog. Patterns: bold gradient/curved hero shapes, dark service band with
benefit tiles, split "contact us" band, rounded cards.

**Adopted as inspiration:** a dark band for the solution families, rounded cards, a closing
two-action band. Its single-page structure was not adopted (the site needs deep, linkable pages).

## 4. Access limitations encountered

- Oxford job listings are a live feed and were not reproduced (stale postings would mislead).
- Oxford's HubSpot forms submit to HubSpot; the CIMO site ships validated demo forms instead.
- Stock-photo sources: Unsplash and StockSnap block automated access (not circumvented). Canva
  image generation produced 4 images before the account's credit quota ran out. As a result the
  photographic banners are **not yet supplied** — see `completion-report.md`.
- No public information about CIMO Global was found (search returned unrelated "CIMO" entities), so
  no company facts are stated on the site.

## 5. Source URL lists

`research/source/oxford-page-sitemap-urls.txt` and `oxford-insight-sitemap-urls.txt` keep the
discovered URLs for traceability. Scraped page text and image copies were deleted after the pivot.
