import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SmartLink from './SmartLink.jsx'
import { isExternal } from '../../lib/format.js'

export default function Button({ to, variant = 'primary', size, arrow = true, className = '', children, ...rest }) {
  const cls = ['btn', variant !== 'primary' && `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ')
  const ext = isExternal(to) && /^https?:/.test(to)
  const Icon = ext ? ArrowUpRight : ArrowRight
  return (
    <SmartLink to={to} className={cls} {...rest}>
      <span>{children}</span>
      {arrow && <Icon aria-hidden="true" className="icon-arrow" />}
    </SmartLink>
  )
}

export function ArrowLink({ to, children, className = '', ...rest }) {
  const ext = isExternal(to) && /^https?:/.test(to)
  const Icon = ext ? ArrowUpRight : ArrowRight
  return (
    <SmartLink to={to} className={`link-arrow ${className}`} {...rest}>
      <span>{children}</span>
      <Icon aria-hidden="true" />
    </SmartLink>
  )
}
