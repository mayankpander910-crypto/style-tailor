import { useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { faq } from '../../data/content'

/**
 * ── Questions gentlemen ask ─────────────────────────────────────────────────
 * Dark plum accordion. Each row is a hairline-separated question with a plus
 * that rotates to a minus; panels open with a scrubbed-free GSAP height tween.
 * First item is open by default, mirroring the reference's collapsed teaser.
 */
export default function Faq() {
  const rootRef = useRef(null)
  const [open, setOpen] = useState(-1)
  const panels = useRef(new Map())

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 82%', once: true },
    })
    tl.fromTo(q('[data-f-row]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 })
    return () => tl.kill()
  }, { scope: rootRef })

  const toggle = (i) => {
    const next = open === i ? -1 : i
    const prevEl = panels.current.get(open)
    const nextEl = panels.current.get(i)

    if (prevEl) {
      gsap.to(prevEl, { height: 0, autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' })
    }
    if (nextEl && next !== -1) {
      gsap.set(nextEl, { height: 'auto', autoAlpha: 1 })
      gsap.from(nextEl, { height: 0, duration: 0.6, ease: 'power2.out' })
      gsap.fromTo(nextEl.querySelector('p'), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.1, ease: 'power3.out' })
    }
    setOpen(next)
  }

  return (
    <section ref={rootRef} className="relative bg-plum text-ivory on-dark" aria-label="Frequently asked questions">
      <div className="px-edge-lg pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(4rem,7vw,7rem)]">
        <p className="type-label text-ivory/70">{faq.label}</p>
        <ul className="mt-7 border-t border-ivory/18">
          {faq.items.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q} data-f-row className="border-b border-ivory/18">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-6 py-[clamp(1.1rem,2.1vw,1.7rem)] text-left"
                >
                  <span className="font-display text-[clamp(1.25rem,1rem+0.85vw,1.85rem)] leading-[1.15] font-normal transition-colors duration-500 group-hover:text-flame">
                    {item.q}
                  </span>
                  <span className="relative mt-1 grid h-6 w-6 shrink-0 place-items-center" aria-hidden="true">
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span
                      className="absolute h-3.5 w-px bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: isOpen ? 'rotate(90deg) scaleY(0)' : 'none' }}
                    />
                  </span>
                </button>
                <div
                  className="overflow-hidden"
                  ref={(el) => {
                    if (el) panels.current.set(i, el)
                  }}
                  style={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                >
                  <p className="measure max-w-[44em] pb-7 text-[1.02rem] leading-[1.55] text-ivory/75">{item.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
