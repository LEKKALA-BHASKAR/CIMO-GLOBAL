/**
 * CIMO Global logo: a ruby monogram tile (a "C" drawn as an open arc, with a node at its opening:
 * one firm reaching around the client) beside the CIMO Global wordmark.
 * The tile animates in on first paint (see brand.css); pass animate={false} for a static logo.
 * variant: 'light' (dark wordmark) | 'dark' (white wordmark, for dark backgrounds).
 */
export function LogoMark({ size = 40, animate = true, className = '' }) {
  return (
    <svg
      className={`cimo-mark${animate ? ' cimo-mark--animate' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="cimo-mark__tile" width="40" height="40" rx="10" fill="#9b1b30" />
      <g className="cimo-mark__glyph">
        <path
          className="cimo-mark__arc"
          d="M27.07 12.93 A10 10 0 1 0 27.07 27.07"
          fill="none"
          stroke="#fff"
          strokeWidth="4.2"
          strokeLinecap="round"
          pathLength="100"
        />
        <circle className="cimo-mark__node" cx="30.5" cy="20" r="2.6" fill="#fff" />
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
        <span className="cimo-logo__sub">Global</span>
      </span>
      <span className="visually-hidden">CIMO Global</span>
    </span>
  )
}
