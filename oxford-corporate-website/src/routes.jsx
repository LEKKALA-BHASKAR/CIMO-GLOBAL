import { lazy } from 'react'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import DetailPage from './pages/DetailPage.jsx'
import ContentPage from './pages/ContentPage.jsx'
import NotFound from './pages/NotFound.jsx'

// Less-visited templates are split into their own chunks.
const InsightsIndex = lazy(() => import('./pages/InsightsIndex.jsx'))
const InsightDetail = lazy(() => import('./pages/InsightDetail.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPages.jsx').then((m) => ({ default: m.ContactPage })))
const HireTalentPage = lazy(() => import('./pages/ContactPages.jsx').then((m) => ({ default: m.HireTalentPage })))
const JoinNetworkPage = lazy(() => import('./pages/ContactPages.jsx').then((m) => ({ default: m.JoinNetworkPage })))
const GlobalPage = lazy(() => import('./pages/GlobalPage.jsx'))
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'))
const SitemapPage = lazy(() => import('./pages/SitemapPage.jsx'))

const landing = (kind, label) => ({
  index: true,
  element: <ContentPage kind={kind} name="_index" path={`/${kind}/`} />,
  handle: { label },
})
const page = (path, name, parent) => ({ path, element: <ContentPage kind="pages" name={name} path={`/${path}/`} parent={parent} /> })
const careers = { label: 'Careers', to: '/careers/consultant-careers/' }

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      ...['industries', 'solutions', 'services', 'partners'].map((kind) => ({
        path: kind,
        children: [landing(kind), { path: ':slug', element: <DetailPage kind={kind} /> }],
      })),
      page('about-us', 'about-us'),
      page('careers/consultant-careers', 'consultant-careers', careers),
      page('careers/careers', 'internal-careers', careers),
      page('oxford-sales-academy', 'sales-academy', careers),
      page('all-jobs', 'jobs', careers),
      page('legal-notice', 'legal-notice'),
      page('privacy-policy', 'privacy-policy'),
      page('hiring-notice-cybersecurity-tips-for-consultants', 'applicant-cybersecurity'),
      page('modern-slavery-statement', 'modern-slavery-statement'),
      { path: 'insights', element: <InsightsIndex /> },
      { path: 'insights/:type/:slug', element: <InsightDetail /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'contact/hire-talent', element: <HireTalentPage /> },
      { path: 'join-our-network', element: <JoinNetworkPage /> },
      // Oxford's legacy talent-contact URL resolves to the same recruiter form
      { path: 'contact-i-am-talent', element: <JoinNetworkPage /> },
      { path: 'global', element: <GlobalPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'sitemap', element: <SitemapPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
