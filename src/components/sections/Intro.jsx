import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { intro } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import Title from '../ui/Title'
import MaskWords from '../ui/MaskWords'

/**
 * ── Editorial introduction ──────────────────────────────────────────────────
 * Asymmetric two-column spread on warm ivory: a sticky text column on the left
 * (eyebrow → serif title → two paragraphs → three circular "seal" badges) and
 * a staggered image collage on the right (tall portrait + a smaller detail
 * frame that slides up beneath it). Images wipe open, then parallax.
 */
export default function Intro() {
  const rootRef = useRef(null)

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 82%', once: true },
    })
    // reveal with clip on the *inner crop box* so the image mask never clips
    // the ring / overlap of the smaller detail frame; parallax scales the
    // inner image instead of translating it (keeps edges covered).
    tl.fromTo(q('[data-intro-eyebrow]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
      .fromTo(q('[data-intro-crop]'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, stagger: 0.18 }, 0.2)
      .fromTo(q('[data-intro-crop] img'), { scale: 1.32 }, { scale: 1.2, duration: 1.9, stagger: 0.18 }, 0.2)
      .fromTo(q('[data-intro-badge]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.75)

    // slow parallax drift; images rest at scale 1.2 so the ±5% travel
    // never exposes an edge inside the crop box
    q('[data-intro-parallax]').forEach((img, i) => {
      gsap.fromTo(
        img,
        { yPercent: i === 0 ? -5 : 5 },
        {
          yPercent: i === 0 ? 4 : -5,
          ease: 'none',
          scrollTrigger: { trigger: img.closest('[data-intro-crop]'), start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => tl.kill()
  }, { scope: rootRef })

  return (
    <section ref={rootRef} id="house" className="relative bg-ivory text-plum">
      <div className="px-edge-lg grid grid-cols-1 gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-[clamp(2.6rem,5vw,4rem)] pt-[clamp(4.5rem,8.5vw,8.5rem)] pb-[clamp(3.5rem,6.5vw,6.5rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        {/* ── left: copy ── */}
        <div className="flex flex-col justify-start lg:sticky lg:top-[24vh] lg:self-start lg:pb-10">
          <SectionLabel className="opacity-85" data-intro-eyebrow>
            {intro.eyebrow}
          </SectionLabel>

          <h2 data-intro-title data-split className="type-display mt-5 max-w-[13em]">
            {intro.titleBefore}
            <em>{intro.titleItalic}</em>
          </h2>

          <div className="mt-[clamp(1.5rem,2.6vw,2.4rem)] flex max-w-[34em] flex-col gap-[1.15em] text-[clamp(1rem,0.94rem+0.26vw,1.19rem)] leading-[1.5]">
            <MaskWords text={intro.paragraphs[0]} delay={0.05} start="top 86%" />
            <MaskWords text={intro.paragraphs[1]} delay={0.08} start="top 86%" />
          </div>

          {/* three circular seals — plain typographic badges, no emblems */}
          <ul className="mt-[clamp(2.2rem,4vw,3.6rem)] flex flex-wrap items-center justify-start gap-x-[clamp(1.4rem,3.4vw,3.4rem)] gap-y-5 lg:justify-between">
            {intro.badges.map((b) => (
              <li key={b.mid} data-intro-badge className="flex items-center gap-3.5">
                <span className="grid h-[4.4rem] w-[4.4rem] shrink-0 place-items-center rounded-full border border-plum/25 text-center md:h-[5rem] md:w-[5rem]">
                  <span className="flex flex-col items-center leading-none">
                    <span className="font-display text-[0.66rem] tracking-[0.08em] uppercase opacity-70">{b.top}</span>
                    <span className="mt-1 font-display text-[1.28rem] leading-none md:text-[1.42rem]">{b.mid}</span>
                  </span>
                </span>
                <span className="type-label max-w-[6.5rem] text-[0.6rem] leading-[1.5] text-plum/75 md:text-[0.64rem]">{b.bottom}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── right: image collage ── */}
        <div className="relative grid grid-cols-12 gap-x-4 md:gap-x-6">
          <figure data-intro-mask className="col-span-12 self-start sm:col-span-9 sm:col-start-4 md:col-span-10 md:col-start-3">
            <div data-intro-crop className="aspect-[4/5] w-full overflow-hidden">
              <Picture
                data-intro-parallax
                src={intro.imageMain}
                fallback={intro.imageMainFallback}
                alt={intro.imageMainAlt}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </figure>

          <figure
            data-intro-mask
            className="z-10 col-span-8 col-start-1 row-start-2 mt-5 self-start sm:col-span-5 sm:col-start-1 sm:-mt-[28%] md:col-span-5 md:col-start-1 md:-mt-[26%] ring-[0.55rem] ring-ivory md:ring-[0.7rem]"
          >
            <div data-intro-crop className="aspect-[5/4] w-full overflow-hidden">
              <Picture
                data-intro-parallax
                src={intro.imageDetail}
                fallback={intro.imageDetailFallback}
                alt={intro.imageDetailAlt}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
