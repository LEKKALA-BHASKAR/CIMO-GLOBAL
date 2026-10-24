import { toArray } from '../../lib/format.js'

export default function SectionHeader({ eyebrow, title, intro, align = 'left', as: H = 'h2', id, children }) {
  if (!title && !eyebrow && !intro) return null
  const cls = ['section-head', align === 'center' && 'section-head--center', children && 'section-head--split'].filter(Boolean).join(' ')
  const body = (
    <>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <H id={id}>{title}</H>}
      {toArray(intro).map((p, i) => (
        <p key={i} className="section-head__intro">{p}</p>
      ))}
    </>
  )
  return children ? (
    <div className={cls}>
      <div>{body}</div>
      {children}
    </div>
  ) : (
    <div className={cls}>{body}</div>
  )
}
