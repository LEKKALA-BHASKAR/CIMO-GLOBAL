import { useEffect, useRef, useState, Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ArrowUp } from 'lucide-react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useScrollReveal } from '../../lib/reveal.js'

function PageFallback() {
  return (
    <div className="page-loading" role="status">
      <span className="visually-hidden">Loading page…</span>
      <div className="page-loading__bar" />
    </div>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef(null)
  const first = useRef(true)
  // The first page load is shown as-is; every page reached by client navigation fades in.
  const initialPath = useRef(pathname)
  const hasNavigated = useRef(false)
  const animateRoute = hasNavigated.current || pathname !== initialPath.current
  useScrollReveal(mainRef)

  // On route change: scroll to top (or to the hash target) and move focus to the page heading
  // so screen-reader and keyboard users start at the new content.
  useEffect(() => {
    if (first.current) { first.current = false; return }
    hasNavigated.current = true
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
    const h1 = mainRef.current?.querySelector('h1')
    const target = h1 || mainRef.current
    if (target) {
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<PageFallback />}>
          {/* after the first client navigation, each new page fades in */}
          <div key={pathname} className={animateRoute ? 'route-enter' : undefined}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 1200)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button
      type="button"
      className={`back-to-top${show ? ' is-visible' : ''}`}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        document.querySelector('.brand')?.focus({ preventScroll: true })
      }}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <ArrowUp aria-hidden="true" />
      <span className="visually-hidden">Back to top</span>
    </button>
  )
}
