import { hasImage } from '../../lib/images.js'

/** Image with sensible defaults: lazy + async decode unless marked priority (above the fold). */
export default function Img({ src, alt = '', priority = false, className, ...rest }) {
  if (!hasImage(src)) return null
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'auto' : 'async'}
      {...(priority ? { fetchPriority: 'high' } : {})}
      className={className}
      {...rest}
    />
  )
}
