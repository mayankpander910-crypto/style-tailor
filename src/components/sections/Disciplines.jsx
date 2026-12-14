import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { disciplines } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import ArrowLink from '../ui/ArrowLink'
import MaskWords from '../ui/MaskWords'

/**
 * ── Disciplines ─────────────────────────────────────────────────────────────
 * A horizontally-travelling showcase pinned to the viewport: five tall cards
 * slide across as the page scrolls vertically (scrub). The panel colour grades
 * card by card — ivory → mauve → sage → plum → charcoal — exactly like the
 * reference's wipe. On small screens the pin is released and the cards become a
 * native swipe track with scroll-snap.
 */
export default function Disciplines() {
  const { ready, reduced, scrollTo } = useMotion()
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (!ready || reduced || !rootRef.current) return undefined
    const root = rootRef.current
    const mm = gsap.matchMedia()

    // desktop + tablet: pinned horizontal travel
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const pin = pinRef.current
      const panels = gsap.utils.toArray('[data-disc-panel]')
      const getDistance = () => track.scrollWidth - pin.offsetWidth
      if (getDistance() <= 0) return

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.35}`,
          pin: pin,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1)))
            root.dataset.theme = panels[idx].dataset.theme
          },
        },
      })

      // register custom property transitions for the panel colour
      gsap.utils.toArray('[data-theme]').forEach(() => {})
      return () => tween.kill()
    })

    // small screens: no pin — cards swipe with snap
    mm.add('(max-width: 767px)', () => {})

    return () => mm.revert()
  }, [ready, reduced])

  const go = (e, href) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <section
      ref={rootRef}
      id="disciplines"
      data-theme="ivory"
      className="relative overflow-hidden bg-ivory text-plum transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      aria-label="The house disciplines"
      data-disciplines
    >
      {/* colour layer that follows the active card */}
      <style>{`
        [data-disciplines][data-theme="ivory"] { background-color: #f8f7f4; color: #3e2a2e; }
        [data-disciplines][data-theme="mauve"]  { background-color: #a89393; color: #fcfcfa; }
        [data-disciplines][data-theme="sage"]   { background-color: #97a48f; color: #f8f7f4; }
        [data-disciplines][data-theme="plum"]   { background-color: #3e2a2e; color: #fcfcfa; }
        [data-disciplines][data-theme="ink"]    { background-color: #232120; color: #fcfcfa; }
      `}</style>

      <div ref={pinRef} className="relative flex h-auto min-h-0 flex-col justify-center overflow-hidden md:h-[100svh]">
        <div className="px-edge-lg flex items-end justify-between gap-8 pt-[clamp(4.5rem,8vw,7rem)] pb-8 md:pt-0 md:pb-10">
          <div>
            <SectionLabel className="opacity-80">{disciplines.items[0].eyebrow}</SectionLabel>
            <h2 className="type-display mt-3 max-w-[16em]">
              Five disciplines, <em>one pair of hands</em>
            </h2>
          </div>
          <div className="hidden md:block">
            <ArrowLink href={disciplines.cta.href} onClick={(e) => go(e, disciplines.cta.href)}>
              {disciplines.cta.label}
            </ArrowLink>
          </div>
        </div>

        {/* track */}
        <div className="w-full overflow-hidden">
          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-edge-lg pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:snap-none md:overflow-visible md:pb-0"
            style={{ willChange: 'transform' }}
          >
            {disciplines.items.map((item) => (
              <li
                key={item.index}
                data-disc-panel
                data-theme={item.theme}
                className="flex w-[84vw] shrink-0 snap-center flex-col gap-5 sm:w-[62vw] md:w-[min(26.5vw,23rem)] md:flex-row md:items-stretch md:gap-0"
              >
                {/* vertical index / running title along the card edge (desktop) */}
                <span
                  className="type-label order-2 hidden shrink-0 items-center justify-center whitespace-nowrap opacity-75 md:order-1 md:flex md:w-9"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                  {item.index} — {item.titleItalic}
                </span>

                <div className="order-1 flex min-w-0 flex-1 flex-col md:order-2 md:pl-6">
                  <figure className="img-mask aspect-[4/5] w-full md:aspect-auto md:h-[min(52vh,29rem)] md:w-[min(17.5vw,15.5rem)] md:shrink-0">
                    <Picture
                      src={item.image}
                      fallback={item.fallback}
                      alt={item.alt}
                      sizes="(min-width: 768px) 34vw, 84vw"
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </figure>
                  <div className="mt-6 md:mt-auto md:flex md:flex-1 md:flex-col md:justify-end md:pl-2">
                    <h3 className="font-display text-[clamp(1.6rem,2.1vw,2.15rem)] leading-[1.05] md:max-w-[15em]">
                      {item.titleBefore}
                      <em>{item.titleItalic}</em>
                      {item.titleAfter}
                    </h3>
                    <MaskWords
                      text={item.body}
                      className="measure mt-3 max-w-[33em] text-[0.97rem] leading-[1.5] opacity-85 md:text-[1rem]"
                      start="top 92%"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-edge-lg pb-8 md:hidden">
          <ArrowLink href={disciplines.cta.href} onClick={(e) => go(e, disciplines.cta.href)}>
            {disciplines.cta.label}
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
