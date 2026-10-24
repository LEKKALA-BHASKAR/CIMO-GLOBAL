// Minimal head manager. During prerendering, page components register their tags in a
// collector that scripts/prerender.mjs serialises into <head>; in the browser, the same
// call updates document.title and meta tags after navigation.
import { createContext, useContext, useEffect } from 'react'
import { company } from '../data/site.js'

const HeadContext = createContext(null)
export const HeadProvider = HeadContext.Provider

export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
const DEFAULT_IMAGE = '/images/brand/og-default.jpg'

export function buildHead({ title, description, path = '/', image, type = 'website', noindex = false, jsonLd }) {
  const fullTitle = title ? (/Oxford/.test(title) ? title : `${title} | Oxford Global Resources`) : `${company.name}`
  const img = image || DEFAULT_IMAGE
  const abs = (u) => (SITE_URL ? SITE_URL + u : u)
  return {
    title: fullTitle,
    meta: [
      { name: 'description', content: description || company.description },
      { property: 'og:site_name', content: company.name },
      { property: 'og:type', content: type },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description || company.description },
      { property: 'og:image', content: abs(img) },
      ...(SITE_URL ? [{ property: 'og:url', content: SITE_URL + path }] : []),
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(noindex ? [{ name: 'robots', content: 'noindex, follow' }] : []),
    ],
    canonical: SITE_URL ? SITE_URL + path : null,
    jsonLd: jsonLd || null,
  }
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    el.setAttribute('data-head', '')
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useHead(opts) {
  const collector = useContext(HeadContext)
  const head = buildHead(opts)
  if (collector) collector.current = head
  const key = JSON.stringify(head)
  useEffect(() => {
    document.title = head.title
    document.head.querySelectorAll('meta[name="robots"][data-head]').forEach((n) => n.remove())
    for (const m of head.meta) {
      if (m.name) setMeta('name', m.name, m.content)
      else setMeta('property', m.property, m.content)
    }
    let link = document.head.querySelector('link[rel="canonical"]')
    if (head.canonical) {
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
      link.href = head.canonical
    } else if (link) link.remove()
    document.head.querySelectorAll('script[data-jsonld]').forEach((n) => n.remove())
    if (head.jsonLd) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.jsonld = ''
      s.textContent = JSON.stringify(head.jsonLd)
      document.head.appendChild(s)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

export function Head(props) {
  useHead(props)
  return null
}

export function serializeHead(head) {
  if (!head) return ''
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [`<title>${esc(head.title)}</title>`]
  for (const m of head.meta) {
    tags.push(m.name ? `<meta name="${m.name}" content="${esc(m.content)}" data-head>` : `<meta property="${m.property}" content="${esc(m.content)}" data-head>`)
  }
  if (head.canonical) tags.push(`<link rel="canonical" href="${esc(head.canonical)}">`)
  if (head.jsonLd) tags.push(`<script type="application/ld+json" data-jsonld>${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}
