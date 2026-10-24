import '@fontsource-variable/inter'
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
    // Prerendered HTML is generated for the bare URL; query-driven views (filters, search) render fresh.
    if (container.firstElementChild && !window.location.search) hydrateRoot(container, app)
    else createRoot(container).render(app)
  })
