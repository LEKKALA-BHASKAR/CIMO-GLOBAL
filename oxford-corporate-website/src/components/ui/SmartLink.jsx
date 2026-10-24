import { Link } from 'react-router'
import { isExternal } from '../../lib/format.js'

/** Internal paths use client-side routing; external URLs open in a new tab and say so to screen readers. */
export default function SmartLink({ to, href, children, newTab, ...rest }) {
  const target = to ?? href ?? '/'
  if (isExternal(target)) {
    const isWeb = /^(https?:)?\/\//.test(target)
    const blank = newTab ?? isWeb
    return (
      <a href={target} {...(blank ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
        {blank && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link to={target} {...rest}>
      {children}
    </Link>
  )
}
