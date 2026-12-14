/**
 * <Picture> — art-directed, lazy by default, with a WebP source, JPEG fallback
 * and async decode so photos never block the main thread.
 */
export default function Picture({
  src,
  fallback,
  alt = '',
  className = '',
  imgClassName = '',
  sizes = '100vw',
  priority = false,
  style,
  ...rest
}) {
  return (
    <picture className={`block ${className}`} style={style}>
      <source srcSet={src} type="image/webp" sizes={sizes} />
      <img
        src={fallback || src.replace(/\.webp$/i, '.jpg')}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable="false"
        className={imgClassName}
        {...rest}
      />
    </picture>
  )
}
