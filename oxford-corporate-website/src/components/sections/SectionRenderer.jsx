import { Suspense } from 'react'
import * as C from './ContentSections.jsx'
import { ServiceModels, SolutionGroups, IndustryGrid, RelatedInsights, SolutionCatalog } from './SharedSections.jsx'

const registry = {
  split: C.Split,
  cards: C.Cards,
  steps: C.Steps,
  lists: C.Lists,
  stats: C.Stats,
  features: C.Features,
  quote: C.Quotes,
  faq: C.Faq,
  prose: C.Prose,
  leaders: C.Leaders,
  logos: C.Logos,
  matrix: C.Matrix,
  cta: C.CtaBand,
  serviceModels: ServiceModels,
  solutionGroups: SolutionGroups,
  industryGrid: IndustryGrid,
  relatedInsights: RelatedInsights,
  solutionCatalog: SolutionCatalog,
}

// Default tones give long pages a steady light/muted rhythm; dark is reserved for emphasis.
const defaultTone = { stats: 'dark', cta: 'cta' }

/** Renders a page's sections in order, alternating background tones when a section doesn't set one. */
export default function SectionRenderer({ sections = [], after = 'muted' }) {
  let last = after
  return sections.map((s, i) => {
    const Comp = registry[s.type]
    if (!Comp) {
      if (import.meta.env.DEV) console.warn(`Unknown section type "${s.type}"`)
      return null
    }
    let tone = s.tone || defaultTone[s.type]
    if (!tone) tone = last === 'light' ? 'muted' : 'light'
    if (tone !== 'cta') last = tone
    const narrow = s.type === 'prose'
    const content = (
      <Comp s={s} />
    )
    const wrapped = s.type === 'relatedInsights' ? <Suspense fallback={<div className="skeleton-row" />}>{content}</Suspense> : content
    return (
      <SectionFrame key={s.id || `${s.type}-${i}`} id={s.id} tone={tone} type={s.type} narrow={narrow}>
        {wrapped}
      </SectionFrame>
    )
  })
}

export function SectionFrame({ id, tone = 'light', type, narrow, children, className = '' }) {
  if (tone === 'cta') {
    return (
      <section id={id} className={`section section--cta ${className}`} aria-label="Next steps">
        <div className="container">{children}</div>
      </section>
    )
  }
  return (
    <section id={id} className={`section section--${type} tone-${tone} ${className}`}>
      <div className={`container${narrow ? ' container--narrow' : ''}`}>{children}</div>
    </section>
  )
}
