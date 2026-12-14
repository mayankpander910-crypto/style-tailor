/**
 * Editorial "explore more" link: circled arrow + tracked uppercase label.
 * Renders as a button when `onClick` is given so navigation stays on-page.
 */
export default function ArrowLink({ href = '#', onClick, children, className = '', tone = 'default', ...rest }) {
  const cls = `link-arrow group ${tone === 'light' ? 'on-dark' : ''} ${className}`
  const inner = (
    <>
      <span className="link-arrow__ring" aria-hidden="true">
        <svg viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 5h13M10.2 1.2 14 5l-3.8 3.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="link-arrow__label">
        <span>{children}</span>
      </span>
    </>
  )
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cls} {...rest}>
        {inner}
      </button>
    )
  }
  return (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  )
}
