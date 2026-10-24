import { useId } from 'react'

/**
 * CIMO Global logo — an orbit "C" around a core, with a satellite node closing the gap.
 * The mark draws itself on first paint (CSS, see brand.css); `animate={false}` renders it static.
 * variant: 'light' (navy wordmark, for light backgrounds) | 'dark' (white wordmark).
 */
export function LogoMark({ size = 40, animate = true, className = '' }) {
  const id = 'cm' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg
      className={`cimo-mark${animate ? ' cimo-mark--animate' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`g-${id}`} x1="6" y1="6" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1f4fe0" />
          <stop offset="1" stopColor="#12c9a8" />
        </linearGradient>
      </defs>
      {/* faint full orbit */}
      <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
      {/* the C: 270° arc open to the right */}
      <path
        className="cimo-mark__arc"
        d="M37.43 10.57 A19 19 0 1 0 37.43 37.43"
        fill="none"
        stroke={`url(#g-${id})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        pathLength="100"
      />
      {/* globe core with a meridian */}
      <g className="cimo-mark__core">
        <circle cx="24" cy="24" r="7.5" fill={`url(#g-${id})`} />
        <ellipse cx="24" cy="24" rx="3" ry="7.5" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
        <path d="M16.5 24 H31.5" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
      </g>
      {/* satellite node travelling on the orbit */}
      <g className="cimo-mark__orbit">
        <circle className="cimo-mark__node" cx="43" cy="24" r="3.6" fill="#12c9a8" />
      </g>
    </svg>
  )
}

export default function Logo({ variant = 'light', animate = true, size = 40, className = '' }) {
  return (
    <span className={`cimo-logo cimo-logo--${variant}${animate ? ' cimo-logo--animate' : ''} ${className}`}>
      <LogoMark size={size} animate={animate} />
      <span className="cimo-logo__word" aria-hidden="true">
        <span className="cimo-logo__name">CIMO</span>
        <span className="cimo-logo__sub">GLOBAL</span>
      </span>
      <span className="visually-hidden">CIMO Global</span>
    </span>
  )
}
