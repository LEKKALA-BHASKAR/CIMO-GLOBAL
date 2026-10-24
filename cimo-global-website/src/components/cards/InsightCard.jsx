import { Link } from 'react-router'
import { Clock } from 'lucide-react'
import Img from '../ui/Img.jsx'
import BrandArt from '../brand/BrandArt.jsx'
import { hasImage } from '../../lib/images.js'
import { formatDate } from '../../lib/format.js'
import { insightTypes } from '../../data/taxonomy.js'

export const insightPath = (e) => `/insights/${e.type}/${e.slug}/`
export const typeLabel = (t) => insightTypes.find((x) => x.id === t)?.singular || t

export default function InsightCard({ entry, headingLevel = 3, priority = false, showExcerpt = true }) {
  const H = `h${headingLevel}`
  return (
    <article className="insight-card">
      <div className="insight-card__media">
        {hasImage(entry.image) ? (
          <Img src={entry.image} alt="" priority={priority} />
        ) : (
          <div className="insight-card__placeholder" aria-hidden="true"><BrandArt /></div>
        )}
        <span className="insight-card__type tag tag--accent">{typeLabel(entry.type)}</span>
      </div>
      <div className="insight-card__body">
        <H className="insight-card__title">
          <Link to={insightPath(entry)} className="stretched-link">{entry.title}</Link>
        </H>
        {showExcerpt && entry.excerpt && <p className="insight-card__excerpt">{entry.excerpt}</p>}
        <p className="insight-card__meta">
          <time dateTime={entry.date}>{formatDate(entry.date, { short: true })}</time>
          <span aria-hidden="true">·</span>
          <span><Clock aria-hidden="true" /> {entry.readMins} min read</span>
        </p>
      </div>
    </article>
  )
}
