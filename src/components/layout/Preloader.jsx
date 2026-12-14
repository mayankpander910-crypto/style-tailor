import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { brand } from '../../data/content'

/**
 * Curtain preloader: brand wordmark (plain text), a hairline progress rule,
 * then the whole panel lifts away and hands the stage to the hero.
 * Shown once per session; skipped entirely for reduced-motion users.
 */
export default function Preloader() {
  const { markReady, stop, start } = useMotion()
  const [done, setDone] = useState(false)
  const rootRef = useRef(null)
  const barRef = useRef(null)
  const wordRef = useRef(null)
  const subRef = useRef(null)

  useEffect(() => {
    const seen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('st-intro')
    if (prefersReduced() || seen) {
      setDone(true)
      document.documentElement.classList.remove('js-motion')
      markReady()
      return undefined
    }

    stop()
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'

    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        document.body.style.overflow = ''
        document.documentElement.classList.remove('js-motion')
        try {
          sessionStorage.setItem('st-intro', '1')
        } catch {
          /* private mode — no-op */
        }
        start()
        markReady()
        setDone(true)
      },
    })

    tl.set(rootRef.current, { autoAlpha: 1 })
      .fromTo(
        q('[data-pl-word]'),
        { yPercent: 115, rotate: 3 },
        { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.07 },
      )
      .fromTo(subRef.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '-=0.5')
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: 'power1.inOut' }, '-=0.45')
      .to([wordRef.current, subRef.current], { autoAlpha: 0, y: -18, duration: 0.5, stagger: 0.05 }, '+=0.1')
      .to(
        rootRef.current,
        { yPercent: -100, duration: 1.05, ease: 'power4.inOut' },
        '-=0.15',
      )

    return () => {
      tl.kill()
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (done) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-plum text-ivory on-dark"
      style={{ visibility: 'hidden' }}
      aria-hidden="true"
    >
      <div ref={wordRef} className="px-edge text-center">
        <div className="overflow-hidden pb-[0.1em]">
          <span
            data-pl-word
            className="block font-display text-[clamp(1.9rem,5.6vw,4rem)] leading-none tracking-[0.16em] uppercase whitespace-nowrap"
          >
            {brand.name}
          </span>
        </div>
      </div>
      <div ref={subRef} className="type-label mt-5 text-ivory/70">
        Bespoke Tailoring — Est. 1974
      </div>
      <div className="mt-9 h-px w-[min(52vw,20rem)] overflow-hidden bg-ivory/20">
        <span ref={barRef} className="block h-full w-full origin-left bg-flame" />
      </div>
    </div>
  )
}
