export default function SectionLabel({ children, className = '', ...rest }) {
  return (
    <p className={`type-label ${className}`} {...rest}>
      {children}
    </p>
  )
}
