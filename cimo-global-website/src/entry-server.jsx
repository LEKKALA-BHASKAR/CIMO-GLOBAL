// Build-time renderer used by scripts/prerender.mjs (not shipped to browsers).
import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from './routes.jsx'
import { HeadProvider, serializeHead } from './lib/head.jsx'
import { preloadForPath, catalog, loadInsightsIndex } from './lib/content.js'

const handler = createStaticHandler(routes)

async function streamToString(stream) {
  const chunks = []
  for await (const c of stream) chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c))
  return Buffer.concat(chunks).toString('utf8')
}

export async function render(url) {
  await preloadForPath(new URL(url, 'http://localhost').pathname)
  const context = await handler.query(new Request(new URL(url, 'http://localhost')))
  if (context instanceof Response) throw new Error(`Unexpected redirect for ${url}`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const headRef = { current: null }
  const errors = []
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <HeadProvider value={headRef}>
        <StaticRouterProvider router={router} context={context} hydrate={false} />
      </HeadProvider>
    </StrictMode>,
    { onError: (err) => { errors.push(err) } }
  )
  const html = await streamToString(prelude)
  if (errors.length) throw new Error(`render error on ${url}: ${errors[0]?.stack || errors[0]}`)
  return { html, head: serializeHead(headRef.current), status: context.statusCode }
}

export { catalog, loadInsightsIndex }
