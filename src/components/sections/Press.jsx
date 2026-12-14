import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { press } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import MaskWords from '../ui/MaskWords'

/**
 * ── Reputation / press ──────────────────────────────────────────────────────
 * A two-column editorial block: a sticky title and paragraph on the left, and a
 * hairline-outlined panel on the right that cycles through the house's press
 * mentions (set in type — no publication logos or emblems are reproduced).
 */
import { useEffect, useState } from 'react'

export default function Press() {
  const rootRef = useRef(null)
  const [active, setActive] = useState(0)
  const count = press.logos.length

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % count), 3800)
    return () => clearInterval(id)
  }, [count])

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 76%', once: true },
    })
    tl.fromTo(q('[data-p-head]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9 }).fromTo(
      q('[data-p-panel]'),
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5 },
      0.15,
    )
    return () => tl.kill()
  }, { scope: rootRef })

  return (
    <section ref={rootRef} className="relative bg-stone text-plum" aria-label="Reputation">
      <div className="px-edge-lg grid grid-cols-1 gap-x-12 gap-y-10 pt-[clamp(3.5rem,6.5vw,6.5rem)] pb-[clamp(4rem,7vw,7rem)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div data-p-head className="lg:sticky lg:top-[24vh]">
            <SectionLabel className="opacity-80">{press.eyebrow}</SectionLabel>
            <h2 data-split className="type-display mt-4 max-w-[9em]">
              <em>{press.titleItalic}</em>
              {press.titleAfter}
            </h2>
            <div className="measure mt-6 max-w-[28em] text-[clamp(1rem,0.95rem+0.22vw,1.16rem)] leading-[1.5] text-plum/85">
              <MaskWords text={press.body} />
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6">
          <div
            data-p-panel
            className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden border border-plum/20 sm:aspect-[16/9]"
          >
            {press.logos.map((logo, i) => (
              <div
                key={logo.name}
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.98)',
                }}
                aria-hidden={i !== active}
              >
                <span className="font-display text-[clamp(2.6rem,1.4rem+4.4vw,5.4rem)] leading-none font-medium tracking-[-0.02em] text-plum/85">
                  {logo.accent}
                </span>
                <span className="type-label mt-4 text-[0.62rem] text-plum/60">{logo.sub}</span>
              </div>
            ))}

            {/* index dots */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
              {press.logos.map((logo, i) => (
                <button
                  key={logo.name}
                  type="button"
                  aria-label={`Show ${logo.name}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-plum/70' : 'w-1.5 bg-plum/25 hover:bg-plum/45'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
