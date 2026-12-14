import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { atelier } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import MaskWords from '../ui/MaskWords'

/**
 * ── The Atelier ─────────────────────────────────────────────────────────────
 * A gallery wall that drifts at two speeds: the section header holds the left
 * while two staggered columns of photographs travel past at different rates
 * (parallax). Each frame wipes open with a clip-path reveal on entry.
 */
export default function AtelierGallery() {
  const rootRef = useRef(null)

  useScene(() => {
    const q = gsap.utils.selector(rootRef)

    // clip-path wipe-in for every plate
    q('[data-g-plate]').forEach((plate) => {
      gsap.fromTo(
        plate,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.35,
          ease: 'power4.out',
          scrollTrigger: { trigger: plate, start: 'top 88%', once: true },
        },
      )
      gsap.fromTo(
        plate.querySelector('img'),
        { scale: 1.3 },
        { scale: 1.02, duration: 1.9, ease: 'power3.out', scrollTrigger: { trigger: plate, start: 'top 88%', once: true } },
      )
    })

    // two-speed parallax on desktop
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        q('[data-g-col="a"]'),
        { yPercent: 2 },
        { yPercent: -7, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.fromTo(
        q('[data-g-col="b"]'),
        { yPercent: -3 },
        { yPercent: 7, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
    return () => mm.revert()
  }, { scope: rootRef })

  const [c1, c2] = [atelier.gallery.filter((_, i) => i % 2 === 0), atelier.gallery.filter((_, i) => i % 2 === 1)]

  const Plate = ({ item, ratio }) => (
    <figure data-g-plate className="img-mask w-full" style={{ aspectRatio: ratio }}>
      <Picture
        src={item.image}
        fallback={item.fallback}
        alt={item.alt}
        sizes="(min-width: 768px) 34vw, 100vw"
        className="block h-full w-full"
        imgClassName="h-full w-full scale-[1.02] object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#140d0f]/70 to-transparent px-4 pt-10 pb-3 text-ivory">
        <span className="type-label text-[0.6rem] text-ivory/85">{item.caption}</span>
      </figcaption>
    </figure>
  )

  return (
    <section ref={rootRef} id="atelier" className="relative bg-stone text-plum" aria-label="The atelier">
      <div className="px-edge-lg pt-[clamp(4.5rem,8.5vw,8rem)] pb-[clamp(4rem,7.5vw,7rem)]">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          {/* sticky header column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[22vh]">
              <SectionLabel className="opacity-80">{atelier.eyebrow}</SectionLabel>
              <h2 data-split className="type-display mt-4 max-w-[10em]">
                {atelier.titleBefore}
                <em>{atelier.titleItalic}</em>
              </h2>
              <div className="measure mt-6 max-w-[28em] text-[clamp(1rem,0.95rem+0.22vw,1.16rem)] leading-[1.5]">
                <MaskWords text={atelier.body} />
              </div>

              <dl className="mt-10 grid max-w-[26rem] grid-cols-2 gap-x-6 gap-y-6">
                {atelier.stats.map((s) => (
                  <div key={s.label} className="border-t border-plum/18 pt-3">
                    <dt className="font-display text-[clamp(2rem,3vw,2.9rem)] leading-none font-light">{s.value}</dt>
                    <dd className="type-label mt-2 text-[0.6rem] leading-[1.5] text-plum/70">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* two drifting columns of plates */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-8 lg:gap-7">
            <div data-g-col="a" className="flex flex-col gap-4 pt-0 sm:gap-5 lg:gap-7">
              <Plate item={c1[0]} ratio="4 / 5" />
              <Plate item={c1[1]} ratio="4 / 3" />
              <Plate item={c1[2]} ratio="3 / 4" />
              <Plate item={c1[3]} ratio="5 / 4" />
            </div>
            <div data-g-col="b" className="flex flex-col gap-4 pt-10 sm:gap-5 lg:gap-7 lg:pt-24">
              <Plate item={c2[0]} ratio="3 / 4" />
              <Plate item={c2[1]} ratio="4 / 5" />
              <Plate item={c2[2]} ratio="1 / 1" />
              <Plate item={c2[3]} ratio="4 / 3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
