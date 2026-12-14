import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { testimonials } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'

/**
 * ── Client testimonials ─────────────────────────────────────────────────────
 * Warm grey-stone panel. One quote is shown at a time: a small portrait plate
 * crops from the top, a large serif quote sits beside it, and the list
 * auto-advances while in view. Progress ticks double as manual controls.
 */
import { useEffect, useState } from 'react'

export default function Testimonials() {
  const rootRef = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.items.length

  // auto-advance whenever the section is on screen
  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setActive((i) => (i + 1) % count), 6200)
    return () => clearInterval(id)
  }, [paused, count])

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 76%', once: true },
    })
    tl.fromTo(q('[data-t-eyebrow]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }).fromTo(
      q('[data-t-plate]'),
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4 },
      0.1,
    )
    return () => tl.kill()
  }, { scope: rootRef })

  // animate the quote swap
  const quoteRef = useRef(null)
  useEffect(() => {
    if (!quoteRef.current) return
    gsap.fromTo(
      quoteRef.current.querySelectorAll('[data-t-line]'),
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07, ease: 'power3.out' },
    )
  }, [active])

  const item = testimonials.items[active]

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-stone text-plum"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="px-edge-lg pt-[clamp(4.5rem,8vw,7.5rem)] pb-[clamp(4.5rem,8vw,7.5rem)]">
        <div data-t-eyebrow>
          <SectionLabel className="opacity-80">{testimonials.eyebrow}</SectionLabel>
          <h2 className="type-display mt-4">
            {testimonials.titleBefore}
            <em>{testimonials.titleItalic}</em>
          </h2>
        </div>

        <div className="mt-[clamp(2.4rem,5vw,4.4rem)] grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-12">
          {/* portrait plate */}
          <div data-t-plate className="img-mask col-span-1 aspect-[4/3] w-full max-w-[22rem] min-w-0 sm:aspect-[16/10] md:col-span-4 md:aspect-[4/3] md:max-w-none">
            {testimonials.items.map((t, i) => (
              <Picture
                key={t.author}
                src={t.image}
                fallback={t.fallback}
                alt={t.alt}
                sizes="(min-width: 768px) 32vw, 90vw"
                className="absolute inset-0 block h-full w-full transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                imgClassName="h-full w-full object-cover"
                style={{ opacity: i === active ? 1 : 0 }}
              />
            ))}
          </div>

          {/* quote */}
          <figure className="col-span-1 flex min-w-0 flex-col justify-center md:col-span-7 md:col-start-6">
            <blockquote ref={quoteRef} className="font-display text-[clamp(1.4rem,1rem+1.5vw,2.15rem)] leading-[1.22] font-light tracking-[-0.006em]">
              {item.quote.split('. ').map((sentence, i, arr) => (
                <span key={i} data-t-line className="inline">
                  {sentence}
                  {i < arr.length - 1 ? '. ' : ''}{' '}
                </span>
              ))}
            </blockquote>
            <figcaption className="type-label mt-7 flex items-center gap-3 text-[0.64rem] opacity-80">
              <span className="inline-block h-px w-8 bg-current opacity-60" />
              {item.author}
            </figcaption>

            {/* progress ticks */}
            <div className="mt-9 flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
              {testimonials.items.map((t, i) => (
                <button
                  key={t.author}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}: ${t.author}`}
                  onClick={() => setActive(i)}
                  className="group h-5 py-2"
                >
                  <span
                    className={`block h-px transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === active ? 'w-14 bg-plum' : 'w-6 bg-plum/30 group-hover:bg-plum/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
