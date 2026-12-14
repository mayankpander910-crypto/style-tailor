import { useEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { hero } from '../../data/content'
import Picture from '../ui/Picture'

/**
 * ── Hero ────────────────────────────────────────────────────────────────────
 * A full-bleed lookbook frame inset by the page gutter. The brand wordmark is
 * split across the outer edges (STYLES ── TAILORS) with a small italic line
 * drifting in the gap. On scroll the frame shrinks inside its own ratio, the
 * image counter-scales (parallax) and the type drifts up — the signature move
 * of the editorial reference.
 */
export default function HeroMedia() {
  const { ready, reduced } = useMotion()
  const rootRef = useRef(null)
  const frameRef = useRef(null)
  const mediaRef = useRef(null)
  const wordLRef = useRef(null)
  const wordRRef = useRef(null)
  const kickerRef = useRef(null)
  const lineRef = useRef(null)
  const metaRef = useRef(null)
  const hintRef = useRef(null)

  // intro choreography, fired when the preloader releases the page
  useEffect(() => {
    if (!ready || !rootRef.current) return undefined
    const root = rootRef.current

    if (reduced) {
      gsap.set(root.querySelectorAll('[data-hero-media], [data-hero-line], [data-hero-kicker], [data-hero-word], [data-hero-meta]'), {
        autoAlpha: 1,
        clearProps: 'transform',
      })
      return undefined
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.05 })
    tl.set(frameRef.current, { autoAlpha: 1 })
      .fromTo(
        mediaRef.current,
        { scale: 1.22, yPercent: 4 },
        { scale: 1.04, yPercent: 0, duration: 1.9, ease: 'power3.out' },
      )
      .fromTo(
        [wordLRef.current, wordRRef.current],
        { yPercent: 118 },
        { yPercent: 0, duration: 1.35, ease: 'power4.out', stagger: 0.08, delay: -1.6 },
      )
      .fromTo(
        kickerRef.current,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.9 },
        '-=0.85',
      )
      .fromTo(
        gsap.utils.toArray(root.querySelectorAll('[data-hero-line]')),
        { yPercent: 110 },
        { yPercent: 0, duration: 1.15, ease: 'power4.out', stagger: 0.08 },
        '-=0.75',
      )
      .fromTo(
        metaRef.current ? [metaRef.current, hintRef.current] : [],
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 },
        '-=0.6',
      )

    return () => tl.kill()
  }, [ready, reduced])

  // scroll scene: parallax image, frame condensation, type drift
  useEffect(() => {
    if (!ready || reduced || !rootRef.current) return undefined
    const q = gsap.utils.selector(rootRef)
    const ctx = gsap.context(() => {
      // the page gutter, measured once per refresh, drives the frame condensation
      const gutterPx = () => {
        const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--spacing-gutter'))
        return Number.isFinite(v) ? v : 24
      }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      tl.to(mediaRef.current, { yPercent: 9, scale: 1.16, ease: 'none' }, 0)
        .to(
          frameRef.current,
          {
            scaleX: () => Math.max(0.88, 1 - (2 * gutterPx()) / window.innerWidth),
            scaleY: () => Math.max(0.88, 1 - (2 * gutterPx()) / rootRef.current.offsetHeight),
            ease: 'none',
          },
          0,
        )
        .to(q('[data-hero-word-l]'), { xPercent: -12, ease: 'none' }, 0)
        .to(q('[data-hero-word-r]'), { xPercent: 12, ease: 'none' }, 0)
        .to(q('[data-hero-type]'), { yPercent: -36, autoAlpha: 0, ease: 'none' }, 0)
        .to(q('[data-hero-meta]'), { autoAlpha: 0, ease: 'none' }, 0)

      // subtle pointer drift on desktop for depth
      if (window.matchMedia('(pointer: fine)').matches) {
        const xTo = gsap.quickTo(mediaRef.current, 'x', { duration: 1.2, ease: 'power2.out' })
        const yTo = gsap.quickTo(mediaRef.current, 'y', { duration: 1.2, ease: 'power2.out' })
        const onMove = (e) => {
          const rx = e.clientX / window.innerWidth - 0.5
          const ry = e.clientY / window.innerHeight - 0.5
          xTo(rx * -26)
          yTo(ry * -18)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      }
      return undefined
    }, rootRef)
    return () => ctx.revert()
  }, [ready, reduced])

  return (
    <section ref={rootRef} className="relative h-[100svh] min-h-[34rem] w-full overflow-hidden bg-[#1d1517]" aria-label="Styles and Tailors — bespoke tailoring">
      {/* full-bleed media frame */}
      <div
        ref={frameRef}
        data-hero-media
        className="absolute inset-[0.425rem] overflow-hidden md:inset-[0.9rem]"
        style={{ willChange: 'transform' }}
      >
        <div ref={mediaRef} className="absolute inset-0 will-change-transform" style={{ transform: 'scale(1.05)' }}>
          <Picture
            src={hero.image}
            fallback={hero.imageFallback}
            alt={hero.imageAlt}
            priority
            sizes="100vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover object-[74%_22%] md:object-[72%_34%]"
          />
        </div>
        {/* legibility scrims — kept feather-light, just enough for the type */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-[#140d0f]/72 via-[#140d0f]/22 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[22%] bg-linear-to-b from-[#140d0f]/42 to-transparent" />
      </div>

      {/* giant split wordmark */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(3.1rem,7.2vh,5.4rem)] z-20 flex items-center justify-between gap-[clamp(0.5rem,1.6vw,1.6rem)] px-[clamp(0.75rem,2vw,2.2rem)] text-ivory on-dark">
        <div className="overflow-hidden pb-[0.06em]">
          <h1 className="sr-only">
            Styles &amp; Tailors — hand-cut bespoke tailoring since 1974
          </h1>
          <span
            ref={wordLRef}
            data-hero-word
            data-hero-word-l
            aria-hidden="true"
            className="block font-display text-[clamp(1.85rem,8.3vw,10.5rem)] leading-[0.8] font-light tracking-[-0.028em]"
          >
            {hero.wordLeft}
          </span>
        </div>

        <div data-hero-type className="hidden shrink-0 flex-col items-center gap-[0.7em] text-center md:flex">
          <div ref={lineRef} className="flex flex-col items-center">
            {hero.words.map((line, i) => (
              <span key={line} className="overflow-hidden pb-[0.08em]">
                <span
                  data-hero-line
                  className="block font-display text-[clamp(0.95rem,1.05vw,1.2rem)] leading-[1.12] tracking-[0.005em] text-ivory/95 italic"
                >
                  {line}
                </span>
              </span>
            ))}
          </div>
          <span ref={kickerRef} data-hero-kicker className="type-label mt-1 text-[0.58rem] text-ivory/70 md:text-[0.62rem]">
            {hero.kicker.join(' ')}
          </span>
        </div>

        <div className="overflow-hidden pb-[0.06em]">
          <span
            ref={wordRRef}
            data-hero-word
            data-hero-word-r
            aria-hidden="true"
            className="block font-display text-[clamp(1.85rem,8.3vw,10.5rem)] leading-[0.8] font-light tracking-[-0.028em]"
          >
            {hero.wordRight}
          </span>
        </div>
      </div>

      {/* bottom meta rail */}
      <div
        ref={metaRef}
        data-hero-meta
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 px-[var(--spacing-gutter)] pb-[clamp(1.1rem,2.2vh,1.8rem)] text-ivory/85 on-dark"
      >
        <p className="type-label text-[0.58rem] text-ivory/70 md:text-[0.65rem]">
          The Collection — Vol. IV
        </p>
        <div ref={hintRef} className="flex items-center gap-3 text-ivory/70">
          <span className="type-label text-[0.58rem] text-ivory/70 md:text-[0.65rem]">{hero.scrollHint}</span>
          <span className="relative block h-9 w-px overflow-hidden bg-ivory/25">
            <span
              className="absolute inset-x-0 top-0 h-full origin-top bg-ivory"
              style={{ animation: 'scroll-line 2.6s cubic-bezier(0.65,0,0.35,1) infinite' }}
            />
          </span>
        </div>
      </div>
    </section>
  )
}
