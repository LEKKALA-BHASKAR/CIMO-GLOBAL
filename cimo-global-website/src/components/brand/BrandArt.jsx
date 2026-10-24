/**
 * Animated orbit-network artwork used behind heroes (and as the hero when a page has no photo).
 * Pure SVG + CSS; motion pauses for users who prefer reduced motion.
 */
const NODES = [
  [120, 140], [260, 90], [420, 160], [560, 110], [700, 190], [180, 300], [340, 260], [500, 330], [640, 300], [780, 360],
  [100, 460], [270, 430], [450, 480], [600, 450], [760, 520],
]
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6], [2, 7], [3, 8], [4, 8], [4, 9], [5, 6], [6, 7], [7, 8], [8, 9], [5, 10], [6, 11], [7, 12], [8, 13], [9, 14], [10, 11], [11, 12], [12, 13], [13, 14]]

export default function BrandArt({ className = '' }) {
  return (
    <svg className={`brand-art ${className}`} viewBox="0 0 880 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ba-glow" cx="70%" cy="40%" r="60%">
          <stop offset="0" stopColor="#1f4fe0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#08162e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ba-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f4fe0" />
          <stop offset="1" stopColor="#12c9a8" />
        </linearGradient>
      </defs>
      <rect width="880" height="600" fill="url(#ba-glow)" />
      <g className="brand-art__orbits" fill="none" stroke="url(#ba-line)">
        <circle cx="640" cy="260" r="150" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="640" cy="260" r="230" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 10" />
        <circle cx="640" cy="260" r="320" strokeOpacity="0.18" strokeWidth="1" />
        <ellipse cx="640" cy="260" rx="150" ry="52" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="640" cy="260" rx="56" ry="150" strokeOpacity="0.35" strokeWidth="1" />
      </g>
      <g className="brand-art__spin">
        <circle cx="790" cy="260" r="7" fill="#12c9a8" />
        <circle cx="640" cy="30" r="4" fill="#5b8bff" />
      </g>
      <g className="brand-art__net" stroke="#5b8bff" strokeOpacity="0.28" strokeWidth="1">
        {LINKS.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      <g className="brand-art__nodes">
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.6 : 2.4} fill={i % 4 === 0 ? '#12c9a8' : '#8fb0ff'} style={{ animationDelay: `${(i % 7) * 0.45}s` }} />
        ))}
      </g>
    </svg>
  )
}
