// Scroll-reveal for content blocks. Works on the prerendered DOM without touching React-managed
// attributes: elements get data-rv / data-rv-in data attributes (React ignores attributes it doesn't
// render), so re-renders never re-hide content. Content visible on first paint is marked revealed
// instantly (no flicker); everything else fades/rises in as it scrolls into view. Disabled entirely
// for prefers-reduced-motion, and the hidden state only applies once JS has run (html.rv).
import { useEffect } from 'react'

const SELECTORS = [
  '.section-head', '.intro-band__text', '.intro-band__aside',
  '.card', '.industry-card', '.model-card', '.insight-card', '.step', '.feature', '.list-group',
  '.sol-group', '.sol-col', '.family__head', '.family-card', '.why__title', '.why__list li',
  '.split__text', '.split__media', '.features__head', '.faq__item', '.matrix', '.matrix__cta',
  '.cta-band', '.platform-list li', '.platforms-band > div:first-child', '.ind-tabs',
  '.audience__card', '.contact-aside__block', '.form', '.article-body', '.article-facts',
  '.search-result', '.related-band__grid > div', '.sitemap-col', '.stat', '.quote-card', '.marquee',
].join(',')

const STAGGER_MS = 80
const MAX_STAGGER = 6

export function useScrollReveal(rootRef) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = rootRef.current
    if (!root) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-rv-in', '')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    const tag = (el, instant) => {
      if (el.hasAttribute('data-rv')) {
        // already tagged by an earlier effect run (StrictMode/HMR): just resume observing
        if (!el.hasAttribute('data-rv-in')) io.observe(el)
        return
      }
      el.setAttribute('data-rv', '')
      // stagger siblings that are revealed together (card grids, lists)
      const parent = el.parentElement
      if (parent) {
        const sibs = [...parent.children].filter((c) => c.matches(SELECTORS))
        const i = Math.min(sibs.indexOf(el), MAX_STAGGER)
        if (i > 0) el.style.setProperty('--rv-delay', `${i * STAGGER_MS}ms`)
      }
      const r = el.getBoundingClientRect()
      if (instant && r.top < window.innerHeight && r.bottom > 0) {
        el.setAttribute('data-rv-in', '')
      } else {
        io.observe(el)
      }
    }

    root.querySelectorAll(SELECTORS).forEach((el) => tag(el, true))
    document.documentElement.classList.add('rv')

    // pick up content rendered later (navigation, filters, lazy routes)
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue
          if (n.matches(SELECTORS)) tag(n, false)
          n.querySelectorAll?.(SELECTORS).forEach((el) => tag(el, false))
        }
      }
    })
    mo.observe(root, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [rootRef])
}
