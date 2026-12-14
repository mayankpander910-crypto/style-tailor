import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useMotion } from '../context/MotionContext'
import { splitLines } from '../lib/split'

/**
 * Global heading engine: every [data-split] heading is split into word masks
 * and its words rise in when the heading scrolls into view. Re-splits and
 * re-measures on breakpoint changes via ScrollTrigger.refresh().
 */
export default function useSplitTitles() {
  const { ready, reduced } = useMotion()

  useEffect(() => {
    if (!ready || reduced) return undefined
    let triggers = []

    const build = () => {
      triggers.forEach((t) => t.kill())
      triggers = []
      document.querySelectorAll('[data-split]').forEach((el) => {
        const pieces = splitLines(el)
        if (!pieces.length) return
        const tw = gsap.fromTo(
          pieces,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 1.15,
            ease: 'power4.out',
            stagger: 0.045,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
        if (tw.scrollTrigger) triggers.push(tw.scrollTrigger)
        // eagerly trigger headings already in view (hero / above the fold)
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
          tw.scrollTrigger?.kill()
          tw.play(0)
        }
      })
    }

    build()
    const mq = window.matchMedia('(min-width: 768px)')
    let t
    const onResize = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        build()
        ScrollTrigger.refresh()
      }, 240)
    }
    // only re-split when crossing breakpoints (line counts change)
    const onChange = () => onResize()
    mq.addEventListener('change', onChange)

    return () => {
      clearTimeout(t)
      mq.removeEventListener('change', onChange)
      triggers.forEach((tr) => tr.kill())
    }
  }, [ready, reduced])
}
