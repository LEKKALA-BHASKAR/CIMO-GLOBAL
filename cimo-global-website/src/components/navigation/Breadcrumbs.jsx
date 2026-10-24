import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'

export function breadcrumbJsonLd(items, siteUrl) {
  if (!siteUrl) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, ...(it.to ? { item: siteUrl + it.to } : {}) })),
  }
}

export default function Breadcrumbs({ items }) {
  if (!items?.length) return null
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1
          return (
            <li key={it.label + i}>
              {last || !it.to ? (
                <span aria-current={last ? 'page' : undefined}>{it.label}</span>
              ) : (
                <Link to={it.to}>{it.label}</Link>
              )}
              {!last && <ChevronRight aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
