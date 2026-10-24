# Content inventory

What the CIMO Global site says, where it lives, and its factual status.

## Content status at a glance

| Category | Status | Notes |
|---|---|---|
| Service, solution, industry and platform copy | **Original CIMO Global marketing copy** | Written for this site; scope modeled on the reference. Owner should review for accuracy of offerings. |
| Company facts (phone, email, address, social) | **Not provided** | Empty in `src/data/site.js`; nothing renders until filled in. |
| Statistics, founding year, headcount, offices, clients | **None on site** | No verified figures supplied; none invented. |
| People (leaders, consultants), testimonials, awards | **None on site** | Removed with the Oxford material. |
| Platform pages (SAP, Salesforce, Workday, AWS) | Expertise descriptions only | No partnership, certification or badge claims. Product names are used descriptively. Confirm before launch. |
| Insights | 9 original perspective articles | No case studies or client results; no research statistics. |
| Legal: Terms of Use, Privacy Policy | Original drafts | Flagged on-page for legal review. Privacy text is accurate for the current static build (no tracking, forms don't transmit). |
| Recruitment fraud notice | Original guidance | Refers candidates to the contact page. |

## Inventory by area

### Home (`src/content/home.js`)
Hero ("Talent and Delivery for the Work That Matters Most"), three engagement-model value strip,
industries grid, solution families, service models, "Our Approach" (Define → Match → Deliver),
platform expertise tiles, latest insights with topic filter, careers entry points, closing CTA.

### Industries (8) — `src/content/industries/`
Each: hero + intro, areas of focus (icon cards), capability groups (lists), solution families,
service models, related insights, CTA. Life Sciences, Consumer & Industrial, Technology, Healthcare,
Energy (adds a digital-transformation split), Business Services, Government, Public Sector.

### Solutions (19) — `src/content/solutions/`
Technology & Digital Enablement: Artificial Intelligence (with FAQ), Cloud, Cybersecurity, Data Center
& Mission-Critical (with FAQ), Digital Operations & Manufacturing, Enterprise Applications, Technology
Infrastructure, IoT Consulting. Science & Technology: Clinical Operations, Post-Market Surveillance,
Product Development, Manufacturing & Operations, Regulatory & Compliance, Laboratory Services.
Operational Transformation: Field Service & Automation, Organizational Change Management.
Healthcare Information & Analytics: Health Information Management, Health Information Technology.
Product & Innovation: Product and Software Development & Testing.
Each: capabilities (icon cards), "The CIMO Global Impact" outcomes, "Why CIMO Global", related
insights, related capabilities, CTA.

### Services (3 + landing) — `src/content/services/`
Staffing, Co-Managed, Fully Managed: overview, benefits, differentiators, industries, delivery steps,
CTA. Landing page includes the Client / Shared / CIMO Global responsibility matrix (15 rows).

### Platforms (4 + landing) — `src/content/platforms/`
SAP, Salesforce, Workday, AWS: capability and module lists, how CIMO Global supports each platform.

### Company, careers, legal — `src/content/pages/`
About Us (who we are, values, approach, industries, responsible business), Consultant Careers,
Careers at CIMO Global (with a generic equal-opportunity statement), Job Opportunities (recruiter-led,
no live board), Terms of Use, Privacy Policy, Recruitment Fraud Notice.

### Forms — `src/components/forms/Forms.jsx`
Inquiry form (types: business need / talent network / general question / careers; fields adapt) and
talent form (name, email, phone, location, area of expertise, resume upload, LinkedIn). Client-side
validation only; the success message states clearly that nothing is transmitted.

## Items the owner should supply or confirm

1. Contact details, legal entity name and social profiles → `src/data/site.js`.
2. Whether every listed solution/industry reflects real CIMO Global capability (remove any that don't).
3. Platform relationships (if CIMO holds official partner status, it can be added with evidence).
4. Banner photography (51 slots, see `page-inventory.md`).
5. A form/CRM endpoint for the contact and talent forms, then update the privacy policy.
6. Legal review of Terms of Use and Privacy Policy.
