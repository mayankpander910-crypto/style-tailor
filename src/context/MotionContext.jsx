import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/gsap'

const MotionContext = createContext({ ready: false, reduced: false, ctx: {} })

export const useMotion = () => useContext(MotionContext)

/**
 * Owns the smooth-scroll instance (Lenis) and the "ready" flag that the
 * preloader releases so every scroll scene starts in sync.
 */
export function MotionProvider({ children }) {
  const reduced = useMemo(() => prefersReduced(), [])
  const [ready, setReady] = useState(false)
  const [scroll] = useState(() => ({ lenis: null }))

  useEffect(() => {
    if (reduced) {
      setReady(true)
      return undefined
    }
    document.documentElement.classList.add('js-motion')

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      lerp: 0.09,
    })
    scroll.lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      scroll.lenis = null
      document.documentElement.classList.remove('js-motion')
    }
  }, [reduced, scroll])

  const value = useMemo(
    () => ({
      ready,
      reduced,
      markReady: () => {
        setReady(true)
        requestAnimationFrame(() => ScrollTrigger.refresh())
      },
      scrollTo: (target, opts = {}) => {
        const { lenis } = scroll
        if (lenis) {
          lenis.scrollTo(target, { offset: 0, duration: 1.45, ...opts })
        } else {
          const el = typeof target === 'string' ? document.querySelector(target) : target
          el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
        }
      },
      stop: () => scroll.lenis?.stop(),
      start: () => scroll.lenis?.start(),
    }),
    [ready, reduced, scroll],
  )

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}
