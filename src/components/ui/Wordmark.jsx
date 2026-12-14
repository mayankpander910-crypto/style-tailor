/**
 * The brand wordmark is plain text only — never a logo, icon or emblem.
 */
export default function Wordmark({ className = '', as: Tag = 'span' }) {
  return (
    <Tag className={className}>
      STYLES <span className="font-normal">&amp;</span> TAILORS
    </Tag>
  )
}
