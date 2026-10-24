# CIMO Global content brief

This site is for **CIMO Global**, a professional services and talent solutions company. An earlier
draft of these content modules was adapted from oxfordcorp.com (Oxford Global Resources), which is
now a **structural reference only**. Every module must be rewritten so that nothing of Oxford's brand,
wording, people, numbers, or claims remains.

## Hard rules

1. **Original wording.** Rewrite every sentence in fresh words. Do not keep Oxford sentences or
   close paraphrases; restructure ideas, change sentence openings, vary lists. Keep the same
   *topics/capability areas* (that scope is what CIMO Global offers), but describe them in CIMO's
   own voice. Never mention Oxford, Oxford Global Resources, or oxfordcorp.com.
2. **No fabricated facts.** CIMO Global has supplied no figures, so do NOT write: years in business,
   founding dates, employee/consultant/office/client/project counts, percentages, awards,
   certifications, partner tiers, named clients, client results, named people, testimonials, or
   locations. Qualitative claims ("experienced practitioners", "flexible engagement models") are fine.
3. **Delete these section types entirely:** `leaders`, `quote`, `stats`, and any `logos` section that
   shows partner badges. Delete Oxford slogans such as "The Right Talent. Right Now." and
   "Meeting your Objective is our Objective". Rename "The Oxford Impact" style headings to
   "The CIMO Global Impact" or similar.
4. **Platforms (SAP, Salesforce, Workday, AWS):** describe CIMO Global's *expertise with* the platform.
   Never claim an official partnership, partner status, certification, or badge. Remove `logo`/`logoAlt`.
5. **Images.** Remove every `/images/site/...` path. Use only the new paths below (files will exist).
   - `hero.image`: `/images/cimo/<key>.webp` with the key given for the page (see your task).
   - Any other image (`split`, `features`, `cards` variant `image`, `cardImage`): choose from the pool:
     `pool-team-collaboration`, `pool-consulting-workshop`, `pool-engineering-site`, `pool-lab-research`,
     `pool-healthcare-technology`, `pool-datacenter`, `pool-factory-automation`, `pool-remote-collaboration`,
     `pool-recruiter-conversation`, `pool-city-skyline` → `/images/cimo/pool-<name>.webp`.
     Use at most one pool image per page, and prefer `features`/`split` without an image when not needed.
   - Set every `imageAlt` to a short, accurate description of what that photo shows (they are
     generated photos of the scene the filename describes), or `''` if decorative.
6. **Icons instead of icon images.** For `cards` items that had an icon image, delete `image`/`imageAlt`
   and add `icon: '<Name>'` using ONLY names from this list:
   Brain Cloud ShieldCheck Shield Server Factory AppWindow Network Cpu Wifi Microscope FlaskConical Pill
   Stethoscope HeartPulse ClipboardCheck FileCheck Scale Gauge Wrench Truck Users UserCheck Handshake Target
   Rocket Lightbulb ChartLine ChartBar ChartPie Database Lock KeyRound Eye Radar Bug CodeXml
   TestTubeDiagonal Layers Workflow Settings2 Zap Sun Wind Fuel Atom Building2 Landmark GraduationCap
   Briefcase Globe MapPin Clock CalendarCheck MessageSquare Award Sparkles Leaf Recycle HardHat Boxes
   ShoppingCart Smartphone Monitor Headphones BookOpen Compass RefreshCw ArrowLeftRight Hospital Dna
   Activity Puzzle Route Battery Antenna CircuitBoard BadgeCheck Search FileText Megaphone Container
   GitBranch Bot Cog Hammer Plug Siren Plane Package Store Warehouse ScanLine Fingerprint ServerCog CloudCog
   Industry "areas of focus" cards that used photos become `variant: 'icon'` cards with an `icon`.
   Steps items: remove `image`/`imageAlt`.
7. **Links.** Partner routes are now `/platforms/<slug>/` (was `/partners/`); `related.partners` is now
   `related.platforms`. Allowed internal routes: see SCHEMA.md, plus `/platforms/`. Removed pages (do not
   link): `/oxford-sales-academy/`, `/modern-slavery-statement/`, `/global/`, `/contact-i-am-talent/`.
   `/legal-notice/` is now `/terms-of-use/`. Remove links to oxfordcorp.com, Oxford's Workday careers site,
   ClearlyRated, Oxford social accounts, YouTube, etc.
8. **Metadata.** First line comment becomes `// CIMO Global — <page name>. Original copy; structure
   informed by a reference site.` Delete `sourceUrl`, `region`, `effective`. Write new `seo.title`
   (`<Topic> | CIMO Global`, ≤ 60 chars) and `seo.description` (≤ 155 chars), and a fresh `summary`.
   `cardText`, `cardBody`: rewrite.
9. **Keep the schema** in SCHEMA.md (section types and fields), `slug`, `title`, `group`, `related`,
   `insightTags` (keep the tag values as-is; they drive filtering). Keep each page substantive: the
   same number of capability items as before is a good target, but in new words.
10. **Voice.** Confident, plain, specific, enterprise-grade. Short paragraphs. American English.
    Avoid hype words (revolutionary, cutting-edge, world-class, synergy, seamless) and avoid em-dash overuse.
    Use typographic apostrophes (’) inside single-quoted strings.

## Verify

From the project root, for each file: `node -e "import('./src/content/<dir>/<file>.js').then(m=>console.log(Object.keys(m.default)))"`.
Then `grep -niE "oxford|/images/site|oxfordcorp|right talent|leaders|testimon" <files>` must print nothing.
