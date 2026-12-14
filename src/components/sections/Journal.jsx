import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { journal } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import ArrowLink from '../ui/ArrowLink'
import { useMotion } from '../../context/MotionContext'

/**
 * ── Journal ─────────────────────────────────────────────────────────────────
 * Editorial stories on warm ivory. Header left (eyebrow, serif title, intro,
 * circled link), with thin prev / next rules on the right, as in the reference.
 * A horizontal filmstrip of story cards runs beneath: image plate, date, serif
 * headline, circled link. Drag-free prev/next buttons nudge the strip.
 */
export default function Journal() {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const { scrollTo } = useMotion()

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 76%', once: true },
    })
    tl.fromTo(q('[data-j-head] > *'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }).fromTo(
      q('[data-j-card]'),
      { autoAlpha: 0, y: 46 },
      { autoAlpha: 1, y: 0, duration: 1.05, stagger: 0.09, ease: 'power3.out' },
      0.25,
    )
    // gentle image parallax inside the filmstrip
    q('[data-j-card] img').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: img.closest('[data-j-card]'), start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => tl.kill()
  }, { scope: rootRef })

  const nudge = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('[data-j-card]')
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.6
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const go = (e) => {
    e.preventDefault()
    scrollTo('#journal')
  }

  return (
    <section ref={rootRef} id="journal" className="relative overflow-hidden bg-stone text-plum" aria-label="The journal">
      <div className="px-edge-lg pt-[clamp(4.5rem,8.5vw,8rem)] pb-[clamp(4rem,7vw,6.5rem)]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <div data-j-head className="max-w-[38rem]">
            <SectionLabel className="opacity-80">{journal.eyebrow}</SectionLabel>
            <h2 className="type-display mt-4">
              {journal.titleBefore}
              <em>{journal.titleItalic}</em>
            </h2>
            <p className="measure mt-6 max-w-[32em] text-[clamp(1rem,0.95rem+0.22vw,1.16rem)] leading-[1.5] text-plum/85">{journal.body}</p>
            <div className="mt-8">
              <ArrowLink href={journal.cta.href} onClick={go}>
                {journal.cta.label}
              </ArrowLink>
            </div>
          </div>

          {/* prev / next rules */}
          <div className="flex shrink-0 items-center gap-3 md:pb-1">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous stories"
              className="group flex h-9 w-16 items-center"
            >
              <span className="relative block h-px w-full bg-plum/25 transition-colors group-hover:bg-plum">
                <span className="absolute top-1/2 left-0 h-[7px] w-[7px] -translate-y-1/2 rotate-45 border-t border-l border-plum/70 transition-transform duration-500 group-hover:-translate-x-1" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next stories"
              className="group flex h-9 w-16 items-center"
            >
              <span className="relative block h-px w-full bg-plum/25 transition-colors group-hover:bg-plum">
                <span className="absolute top-1/2 right-0 h-[7px] w-[7px] -translate-y-1/2 rotate-45 border-t border-r border-plum/70 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* filmstrip */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-[var(--spacing-gutter-lg)] px-edge-lg pb-[clamp(4rem,7vw,6.5rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-8"
      >
        {journal.posts.map((post) => (
          <article
            key={post.titleItalic + post.date}
            data-j-card
            className="group w-[82vw] shrink-0 snap-start sm:w-[56vw] md:w-[38vw] lg:w-[30vw]"
          >
            <figure className="img-mask aspect-[16/10] w-full overflow-hidden">
              <Picture
                src={post.image}
                fallback={post.fallback}
                alt={post.alt}
                sizes="(min-width: 1024px) 32vw, (min-width: 768px) 40vw, 84vw"
                className="block h-full w-full"
                imgClassName="h-full w-full scale-[1.06] object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.12]"
              />
            </figure>
            <p className="type-label mt-5 text-[0.6rem] text-plum/60">{post.date}</p>
            <h3 className="mt-3 max-w-[22em] font-display text-[clamp(1.35rem,1.1rem+0.7vw,1.8rem)] leading-[1.14] font-normal">
              {post.titleBefore}
              <em>{post.titleItalic}</em>
              {post.titleAfter}
            </h3>
            <a href="#journal" onClick={go} className="link-arrow mt-5 text-plum">
              <span className="link-arrow__ring" aria-hidden="true">
                <svg viewBox="0 0 16 10" fill="none">
                  <path d="M1 5h13M10.2 1.2 14 5l-3.8 3.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="link-arrow__label">
                <span>Explore more</span>
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
