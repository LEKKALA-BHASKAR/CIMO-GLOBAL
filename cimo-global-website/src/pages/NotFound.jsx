import { Link } from 'react-router'
import { Search } from 'lucide-react'
import { useHead } from '../lib/head.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  useHead({ title: 'Page not found | CIMO Global', description: 'The page you were looking for could not be found.', noindex: true })
  return (
    <section className="section not-found">
      <div className="container container--narrow">
        <p className="eyebrow">Error 404</p>
        <h1>We couldn’t find that page</h1>
        <p className="lead">The page may have moved, or the address may be mistyped. Try one of these destinations instead.</p>
        <div className="btn-row">
          <Button to="/">Go to the homepage</Button>
          <Button to="/search/" variant="outline" arrow={false}><Search aria-hidden="true" /> Search the site</Button>
        </div>
        <ul className="not-found__links" role="list">
          <li><Link to="/industries/">Industries</Link></li>
          <li><Link to="/solutions/">Solutions</Link></li>
          <li><Link to="/services/">Services</Link></li>
          <li><Link to="/insights/">Insights</Link></li>
          <li><Link to="/careers/consultant-careers/">Consultant careers</Link></li>
          <li><Link to="/contact/">Contact</Link></li>
        </ul>
      </div>
    </section>
  )
}
