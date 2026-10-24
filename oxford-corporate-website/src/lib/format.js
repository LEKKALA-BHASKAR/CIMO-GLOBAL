const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Deterministic date formatting (identical on server and client — no locale/timezone drift). */
export function formatDate(iso, { short = false } = {}) {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  const month = MONTHS[m - 1]
  return `${short ? month.slice(0, 3) : month} ${d}, ${y}`
}

export const isExternal = (href = '') => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:')

export const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v])

export function slugify(s) {
  return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
