import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { film } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'

/**
 * ── The house film ──────────────────────────────────────────────────────────
 * Full-width pinned media window, straight from the reference: the section is
 * ~190vh of scroll tall, an inner stage sticks to the viewport, and the media
 * inside expands from a ~62%-wide window to a full-bleed 100vw × 100vh frame as
 * you scroll (scrubbed). The atelier loop only plays while on screen and never
 * for reduced-motion users — they get the still frame.
 */
export default function AtelierFilm() {
  const { ready, reduced } = useMotion()
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const mediaRef = useRef(null)
  const videoRef = useRef(null)
  const captionRef = useRef(null)
  const statRef = useRef(null)

  // pinned + scrubbed expansion
  useEffect(() => {
    if (!ready || reduced || !rootRef.current) return undefined
    const ctx = gsap.context(() => {
      const isDesktop = () => window.matchMedia('(min-width: 768px)').matches
      const distance = () => window.innerHeight * (isDesktop() ? 1.9 : 1.15)

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: stageRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      })

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          mediaRef.current,
          { scale: () => (isDesktop() ? 0.62 : 0.7) },
          { scale: 1, ease: 'power1.inOut' },
        )
        .to(captionRef.current, { autoAlpha: 0, y: -34, duration: 0.28, ease: 'power1.in' }, 0.72)
        .to(statRef.current, { autoAlpha: 0, duration: 0.22, ease: 'power1.in' }, 0.74)
    }, rootRef)
    return () => ctx.revert()
  }, [ready, reduced])

  // lazy-load the loop: sources are injected only when the stage approaches
  // the viewport, then playback follows visibility. Nothing renders (or shows a
  // browser placeholder) until the footage is actually ready.
  useEffect(() => {
    const v = videoRef.current
    const stage = stageRef.current
    if (!v || !stage || reduced) return undefined
    let loaded = false

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!loaded) {
            loaded = true
            film.sources.forEach((s) => {
              const el = document.createElement('source')
              el.src = s.src
              if (s.media) el.media = s.media
              el.type = 'video/mp4'
              v.appendChild(el)
            })
            v.load()
          }
          const p = v.play()
          if (p && p.catch) p.catch(() => {})
        } else {
          v.pause()
        }
      },
      { rootMargin: '25% 0px', threshold: 0.05 },
    )
    io.observe(stage)
    return () => io.disconnect()
  }, [reduced])

  return (
    <section ref={rootRef} className="relative bg-plum text-ivory on-dark" aria-label="The house film">
      <div ref={stageRef} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        {/* the expanding media window */}
        <div ref={mediaRef} className="relative h-full w-full overflow-hidden will-change-transform">
          <Picture
            src={film.posterWebp}
            fallback={film.poster}
            alt="The tailor working at his sewing machine in the atelier."
            sizes="100vw"
            className="absolute inset-0 block h-full w-full"
            imgClassName="h-full w-full scale-[1.04] object-cover object-[54%_46%]"
          />
          {!reduced && (
            <video
              ref={videoRef}
              className="absolute inset-0 block h-full w-full object-cover object-[54%_46%]"
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              onCanPlay={(e) => { e.currentTarget.style.opacity = 1 }}
              style={{ opacity: 0, transition: 'opacity 0.9s ease' }}
            />
          )}
          {/* soft vignette so captions hold against the frame */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_40%,rgba(18,12,14,0.5)_100%)]" />
        </div>

        {/* stage-level scrims: independent of the media scale, so type always reads */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[52%] bg-linear-to-t from-[#241a1d] via-[#241a1d]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[24%] bg-linear-to-b from-[#241a1d]/85 to-transparent" />

        {/* caption block (bottom-left) */}
        <div
          ref={captionRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-edge pb-[clamp(1.6rem,4.4vw,3.4rem)] text-ivory on-dark"
        >
          <div className="max-w-[40rem]">
            <SectionLabel className="text-ivory/70">{film.eyebrow}</SectionLabel>
            <h2 className="type-display mt-3">
              {film.titleBefore}
              <em>{film.titleItalic}</em>
            </h2>
            <p className="measure mt-4 text-[0.98rem] leading-[1.5] text-ivory/85 md:text-[1.05rem]">{film.caption}</p>
          </div>
        </div>

        {/* stat block (top-right) */}
        <div ref={statRef} className="pointer-events-none absolute top-0 right-0 z-20 px-edge pt-[clamp(5.4rem,9vw,7rem)] text-right text-ivory on-dark">
          <div className="flex flex-col items-end">
            <span className="font-display text-[clamp(3rem,6vw,5.2rem)] leading-[0.85] font-light">{film.stat.value}</span>
            <span className="type-label mt-1 text-ivory/70">{film.stat.unit}</span>
            <span className="mt-2 h-px w-10 bg-ivory/45" />
            <span className="type-label mt-2 max-w-[9rem] text-[0.6rem] leading-relaxed text-ivory/70">{film.stat.label}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
