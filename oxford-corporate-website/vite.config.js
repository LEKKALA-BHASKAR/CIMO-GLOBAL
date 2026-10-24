import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Public deployment URL, used for canonical/OG URLs and sitemap.xml. Set SITE_URL explicitly, or
// let Netlify (URL) / Vercel (VERCEL_PROJECT_PRODUCTION_URL) provide it. Empty = omit absolute URLs.
const siteUrl = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
  },
  build: {
    target: 'es2022',
  },
  ssr: {
    noExternal: ['lucide-react'],
  },
})
