import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { brand, nav } from '../../data/content'
import Wordmark from '../ui/Wordmark'
import Picture from '../ui/Picture'

/**
 * Full-screen plum menu. Links glide in from the right, a portrait of the
 * atelier anchors the left; Escape, the close button or any link dismisses it.
 */
export default function MenuOverlay() {
  const { scrollTo, stop, start } = useMotion()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const tlRef = useRef(null)

  useEffect(() => {
    const onChange = (e) => setOpen(Boolean(e.detail))
    window.addEventListener('st:menu', onChange)
    return () => window.removeEventListener('st:menu', onChange)
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    if (open) {
      stop()
      document.body.style.overflow = 'hidden'
      if (prefersReduced()) {
        gsap.set(root, { autoAlpha: 1, yPercent: 0 })
        return undefined
      }
      const q = gsap.utils.selector(root)
      tlRef.current?.kill()
      tlRef.current = gsap
        .timeline({ defaults: { ease: 'power4.inOut' } })
        .set(root, { autoAlpha: 1 })
        .fromTo(root, { yPercent: -100 }, { yPercent: 0, duration: 0.95 })
        .fromTo(
          q('[data-menu-item]'),
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.85, stagger: 0.06, ease: 'power3.out' },
          '-=0.42',
        )
        .fromTo(
          q('[data-menu-meta]'),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' },
          '-=0.55',
        )
        .fromTo(
          q('[data-menu-photo]'),
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'power3.out' },
          '-=0.75',
        )
    } else {
      const close = () => {
        document.body.style.overflow = ''
        start()
        gsap.set(root, { autoAlpha: 0 })
      }
      if (prefersReduced() || !tlRef.current) {
        close()
        return undefined
      }
      tlRef.current.kill()
      tlRef.current = gsap
        .timeline({ defaults: { ease: 'power4.inOut' }, onComplete: close })
        .to(root, { yPercent: -100, duration: 0.7 })
    }
    return undefined
  }, [open, stop, start])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollTo(href), 650)
  }

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[90] flex flex-col bg-plum text-ivory on-dark"
      style={{ visibility: 'hidden' }}
    >
      <div className="px-edge flex h-[3.25rem] shrink-0 items-center justify-between md:h-[4.25rem]">
        <Wordmark className="font-display text-[0.95rem] leading-none tracking-[0.2em] md:text-[1.05rem]" />
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="grid h-8 w-8 place-items-center rounded-full bg-ivory text-plum transition-transform duration-400 hover:rotate-90 md:h-9 md:w-9"
        >
          <svg viewBox="0 0 14 14" className="h-3 w-3" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <div className="px-edge grid min-h-0 flex-1 grid-cols-1 items-center gap-10 pt-4 pb-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <nav aria-label="Menu" className="flex flex-col">
          {nav.map((item, i) => (
            <div key={item.href} className="overflow-hidden border-b border-ivory/12 last:border-b-0">
              <a
                data-menu-item
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="group flex items-baseline gap-4 py-[clamp(0.6rem,1.6vh,1.1rem)] font-display text-[clamp(2rem,4.6vw,3.75rem)] leading-none tracking-[-0.01em] text-ivory transition-colors duration-500"
              >
                <span className="type-label w-8 shrink-0 text-ivory/45">0{i + 1}</span>
                <span className="relative inline-block transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                  {item.label}
                </span>
              </a>
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <div data-menu-photo className="img-mask aspect-[4/5] w-full max-w-[26rem] justify-self-end">
            <Picture
              src="/images/atelier-workshop.webp"
              fallback="/images/atelier-workshop.jpg"
              alt="The head cutter at the atelier’s long bench."
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="block h-full w-full"
            />
          </div>
        </div>
      </div>

      <div className="px-edge flex shrink-0 flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-6">
        <a data-menu-meta href={brand.emailHref} className="type-label text-ivory/80 transition-opacity hover:opacity-70">
          {brand.email}
        </a>
        <a data-menu-meta href={brand.phoneHref} className="type-label text-ivory/80 transition-opacity hover:opacity-70">
          {brand.phone}
        </a>
        <p data-menu-meta className="type-label hidden text-ivory/55 md:block">
          {brand.address}
        </p>
      </div>
    </div>
  )
}
