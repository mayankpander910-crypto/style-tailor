/**
 * Editorial section title that mixes roman + italic serif:
 * <Title before="Our " italic="Exclusive" after=" Suits" />
 */
export default function Title({ before = '', italic = '', after = '', as: Tag = 'h2', className = '', split = true }) {
  return (
    <Tag className={`type-display ${className}`} data-split={split ? '' : undefined}>
      {before}
      {italic ? <em>{italic}</em> : null}
      {after}
    </Tag>
  )
}
