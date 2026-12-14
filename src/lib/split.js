/**
 * Line-level text splitting for editorial headings.
 * Wraps every word in a clip box + inner span and returns the inner spans so
 * GSAP can slide each line up from below its own mask. Re-splits on resize.
 */
export function splitLines(el) {
  if (!el) return []
  if (el.dataset.splitDone === '1') {
    el.querySelectorAll('.split-line__inner').forEach((n) => {
      const line = n.parentElement
      if (line && line.parentElement) line.replaceWith(...n.childNodes)
    })
    el.dataset.splitDone = ''
  }
  const nodes = Array.from(el.childNodes)
  const frag = document.createDocumentFragment()
  const pieces = []

  const wrapWords = (node, emph) => {
    const text = node.textContent
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(' '))
        return
      }
      const box = document.createElement('span')
      box.className = 'split-line'
      box.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.1em;margin-bottom:-.1em;'
      const inner = document.createElement('span')
      inner.className = 'split-line__inner'
      inner.style.cssText = 'display:inline-block;will-change:transform;'
      if (emph) inner.style.fontStyle = 'italic'
      inner.textContent = part
      box.appendChild(inner)
      frag.appendChild(box)
      pieces.push(inner)
    })
  }

  nodes.forEach((node) => {
    if (node.nodeType === 3) {
      wrapWords(node, false)
    } else if (node.nodeType === 1) {
      if (node.tagName === 'BR') {
        frag.appendChild(node.cloneNode())
      } else if (node.tagName === 'EM' || node.tagName === 'I') {
        wrapWords(node, true)
      } else {
        // plain inline element: keep it, split inside
        wrapWords(node, false)
      }
    }
  })

  el.replaceChildren(frag)
  el.dataset.splitDone = '1'
  return pieces
}
