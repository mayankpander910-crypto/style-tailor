import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { brand, nav } from '../../data/content'
import Wordmark from '../ui/Wordmark'

/**
 * Two-layer editorial navigation:
 *  · a fixed top row (phone · wordmark · links · Enquire) that condenses into a
 *    plum bar once the hero scrolls away, and
 *  · an absolute row along the bottom edge of the hero (section links + menu).
 */
export default function Header() {
  const { ready, scrollTo, reduced } = useMotion()
  const barRef = useRef(null)
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!ready) return undefined
    const st = ScrollTrigger.create({
      start: 'top top-=70',
      end: 99999,
      onToggle: (self) => setSolid(self.isActive),
      onUpdate: (self) => setSolid(self.scroll() > 70),
    })
    const onScroll = () => setSolid(window.scrollY > 70)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      st.kill()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ready])

  useEffect(() => {
    const onMenu = (e) => setMenuOpen(Boolean(e.detail))
    window.addEventListener('st:menu', onMenu)
    return () => window.removeEventListener('st:menu', onMenu)
  }, [])

  // entrance: top bar drops in once the preloader is away
  useEffect(() => {
    if (!ready || !barRef.current || reduced) return undefined
    const tw = gsap.fromTo(
      barRef.current,
      { yPercent: -120, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', delay: 0.15 },
    )
    return () => tw.kill()
  }, [ready, reduced])

  const go = (e, href) => {
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('st:menu', { detail: false }))
    scrollTo(href)
  }

  return (
    <>
      {/* top row */}
      <header
        ref={barRef}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
          solid ? 'bg-plum/95 shadow-[0_1px_0_rgba(252,252,250,0.12)] backdrop-blur-[6px]' : 'bg-transparent'
        }`}
      >
        <div className="px-edge flex h-[3.25rem] items-center justify-between gap-2 text-ivory on-dark md:h-[4.5rem] md:gap-4">
          {/* left: phone / wordmark */}
          <div className="flex min-w-0 items-center gap-6">
            <a
              href={brand.phoneHref}
              className="type-label hidden shrink-0 text-ivory/90 transition-opacity duration-300 hover:opacity-70 xl:inline-block"
            >
              {brand.phone}
            </a>
            <a
              href="#top"
              onClick={(e) => go(e, '#top')}
              aria-label="Styles and Tailors — back to top"
              className="group flex shrink-0 items-center gap-2"
            >
              <Wordmark className="font-display text-[0.74rem] leading-none tracking-[0.13em] text-ivory transition-opacity duration-300 group-hover:opacity-75 min-[380px]:text-[0.86rem] min-[380px]:tracking-[0.17em] md:text-[1.05rem] md:tracking-[0.2em]" />
            </a>
          </div>

          {/* centre: desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-x-[clamp(1.1rem,2.2vw,2.4rem)] xl:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="type-label relative py-2 text-ivory/90 transition-colors duration-300 hover:text-ivory"
              >
                <span className="relative">
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:origin-left group-hover:scale-x-100" />
                </span>
              </a>
            ))}
          </nav>

          {/* right: enquire + menu */}
          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <a href="#enquire" onClick={(e) => go(e, '#enquire')} className="btn-pill px-3 text-[0.6rem] tracking-[0.14em] min-[380px]:px-4 min-[380px]:text-[0.66rem] md:px-5 md:text-[0.6875rem] md:tracking-[0.18em]">
              Enquire
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => window.dispatchEvent(new CustomEvent('st:menu', { detail: true }))}
              className="grid h-8 w-8 place-items-center rounded-full bg-ivory text-plum transition-transform duration-400 hover:scale-105 md:h-9 md:w-9"
            >
              <span className="flex flex-col gap-[0.28rem]" aria-hidden="true">
                <span className="block h-px w-[0.95rem] bg-current" />
                <span className="block h-px w-[0.95rem] bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

    </>
  )
}
