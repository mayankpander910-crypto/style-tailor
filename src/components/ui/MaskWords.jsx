import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'

/**
 * Word-by-word masked reveal. Each word sits in its own clipping box and is
 * pushed up from below the baseline as the trigger enters the viewport.
 * Emphasis words (wrapped in *asterisks*) are rendered in serif italic.
 */
export default function MaskWords({ text, as: Tag = 'p', className = '', delay = 0, stagger = 0.016, start = 'top 95%', ...rest }) {
  const ref = useRef(null)

  useScene(() => {
    const el = ref.current
    if (!el) return undefined
    const words = el.querySelectorAll('[data-mw-word]')
    const tw = gsap.fromTo(
      words,
      { y: '0.42em', autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      },
    )
    return () => tw.kill()
  }, { scope: ref })

  const parts = String(text).split(/(\*[^*]+\*)/g).filter(Boolean)
  const tokens = []
  parts.forEach((part) => {
    const emph = part.startsWith('*') && part.endsWith('*')
    const clean = emph ? part.slice(1, -1) : part
    clean.split(/\s+/).forEach((w, i, arr) => {
      if (!w) return
      tokens.push({ word: w, emph, space: i < arr.length - 1 })
    })
  })

  return (
    <Tag ref={ref} className={className} {...rest}>
      {tokens.map((t, i) => (
        <span key={`${t.word}-${i}`}>
          <span data-mw-word className={`inline-block will-change-transform ${t.emph ? 'italic' : ''}`}>
            {t.word}
          </span>
          {t.space ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
