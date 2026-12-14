import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotion } from '../../context/MotionContext'
import { commissions } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import ArrowLink from '../ui/ArrowLink'
import MaskWords from '../ui/MaskWords'

/**
 * ── Signature commissions ───────────────────────────────────────────────────
 * The heart of the reference: a deep plum panel with an editorial header, a
 * hairline rule, then a tall stack of full-width collection cards. Each card is
 * sticky, so the next slides up over the last like plates in a press. Media
 * scales gently inside its frame while pinned; the title sits bottom-left with
 * a circular "explore" link, and the turnaround chip sits top-right.
 */
export default function Commissions() {
  const { ready, reduced, scrollTo } = useMotion()
  const rootRef = useRef(null)

  useEffect(() => {
    if (!ready || !rootRef.current) return undefined
    const root = rootRef.current

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-card]')

      // header reveal
      gsap
        .timeline({ defaults: { ease: 'power4.out' }, scrollTrigger: { trigger: '[data-comm-head]', start: 'top 78%', once: true } })
        .fromTo('[data-comm-eyebrow]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
        .fromTo('[data-comm-rule]', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 1.5, ease: 'power2.inOut' }, 0.2)
        .fromTo('[data-comm-cta]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.4)

      // each card: inner media scales while the card is pinned / overlapped
      cards.forEach((card, i) => {
        const img = card.querySelector('[data-card-img]')
        const inner = card.querySelector('[data-card-inner]')
        const fromScale = 1.16
        gsap.fromTo(
          img,
          { scale: fromScale, yPercent: 3 },
          {
            scale: 1.02,
            yPercent: -2,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
        // later cards slide over earlier ones — a subtle lift on entry
        gsap.fromTo(
          inner,
          { yPercent: 4 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 45%', scrub: true },
          },
        )
        // caption enters when the card becomes the top plate
        gsap.fromTo(
          card.querySelectorAll('[data-card-cap] > *'),
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.95,
            stagger: 0.07,
            ease: 'power4.out',
            scrollTrigger: { trigger: card, start: 'top 38%', once: true },
          },
        )
      })

      ScrollTrigger.refresh()
    }, root)

    return () => ctx.revert()
  }, [ready])

  const go = (e, href) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <section ref={rootRef} id="commissions" className="relative bg-plum pt-[clamp(4.5rem,8.5vw,8rem)] text-ivory on-dark">
      {/* header */}
      <div data-comm-head className="px-edge-lg">
        <div className="grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            <SectionLabel data-comm-eyebrow className="text-ivory/72">
              {commissions.eyebrow}
            </SectionLabel>
            <h2 data-comm-title data-split className="type-display mt-4">
              {commissions.titleBefore}
              <em>{commissions.titleItalic}</em>
              {commissions.titleAfter}
            </h2>
          </div>
          <div className="md:col-span-5 md:pt-14">
            <MaskWords
              text={commissions.body}
              className="measure max-w-[31em] text-[clamp(1rem,0.94rem+0.22vw,1.16rem)] leading-[1.5] text-ivory/85"
              start="top 86%"
            />
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between gap-8 md:mt-12">
          <span className="type-label text-[0.6rem] text-ivory/50">{commissions.hint}</span>
          <div data-comm-cta className="on-dark">
            <ArrowLink href={commissions.cta.href} onClick={(e) => go(e, commissions.cta.href)} tone="light">
              {commissions.cta.label}
            </ArrowLink>
          </div>
        </div>
        <div data-comm-rule className="mt-8 h-px w-full bg-ivory/25" />
      </div>

      {/* card stack */}
      <div className="relative mt-0">
        {commissions.items.map((item, i) => (
          <article
            key={`card-${i}`}
            data-card
            className="sticky top-0 h-[100svh] w-full overflow-hidden"
            style={{ zIndex: i + 1 }}
            aria-label={`${item.before}${item.italic}${item.after}`}
          >
            <div data-card-inner className="relative h-full w-full overflow-hidden">
              <div data-card-img className="absolute inset-0 will-change-transform">
                <Picture
                  src={item.image}
                  fallback={item.fallback}
                  alt={item.alt}
                  sizes="100vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              {/* scrims for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(20,13,15,0.8)_0%,rgba(20,13,15,0.28)_38%,rgba(20,13,15,0.05)_62%,rgba(20,13,15,0.22)_100%)]" />

              {/* top row: index + chips */}
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-edge pb-6 pt-[clamp(4.6rem,8vw,6.2rem)]">
                <span className="type-label text-[0.62rem] text-ivory/70">
                  {String(i + 1).padStart(2, '0')} / {String(commissions.items.length).padStart(2, '0')}
                </span>
                <div data-card-cap className="flex items-center gap-2 overflow-hidden">
                  {item.chipNew && <span className="chip-blue">NEW</span>}
                  <span className="chip-orange">{item.chip}</span>
                </div>
              </div>

              {/* caption bottom-left */}
              <div className="absolute inset-x-0 bottom-0 px-edge pb-[clamp(2rem,4.6vw,3.6rem)]">
                <div data-card-cap className="max-w-[52rem]">
                  <h3 className="font-display text-[clamp(1.65rem,2.5vw,2.75rem)] leading-[1.06] font-normal tracking-[-0.008em]">
                    {item.before}
                    <em className="italic">{item.italic}</em>
                    {item.after}
                  </h3>
                  <p className="measure mt-3 max-w-[40rem] text-[0.95rem] leading-[1.5] text-ivory/82 md:text-[1.02rem]">{item.blurb}</p>
                  <a
                    key={`link-${item.titleItalic || item.before}`}
                    href="#disciplines"
                    onClick={(e) => go(e, '#disciplines')}
                    className="link-arrow mt-6 text-ivory"
                  >
                    <span className="link-arrow__ring" aria-hidden="true">
                      <svg viewBox="0 0 16 10" fill="none">
                        <path d="M1 5h13M10.2 1.2 14 5l-3.8 3.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="link-arrow__label">
                      <span>Explore more</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
