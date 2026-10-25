import '@fontsource-variable/manrope'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes.jsx'
import { preloadForPath } from './lib/content.js'

const router = createBrowserRouter(routes)
const container = document.getElementById('root')
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Load the current page's content chunk before hydrating so the client's first render matches
// the prerendered HTML exactly (no suspended boundaries, no flash).
preloadForPath(window.location.pathname)
  .catch(() => {})
  .then(() => {
    // Hydrate only when this HTML was prerendered for exactly this URL. Query-driven views (filters,
    // search) and host fallbacks (e.g. 404.html or an SPA rewrite) render fresh instead.
    const path = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/'
    const matches = container.dataset.route === path && !window.location.search
    if (container.firstElementChild && matches) hydrateRoot(container, app)
    else createRoot(container).render(app)
  })
