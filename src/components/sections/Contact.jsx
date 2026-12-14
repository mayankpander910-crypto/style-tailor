import { useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { brand, contact } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import MaskWords from '../ui/MaskWords'

/**
 * ── Contact / enquire ───────────────────────────────────────────────────────
 * Deep plum, split down the middle by a single hairline. Left: the invitation,
 * a faint embroidered thread motif, and the contact card. Right: the enquiry
 * copy, a short bulleted list, and a single quiet confirmation pill — this is
 * a front-end showcase, so there is no form submission or booking here.
 */
export default function Contact() {
  const rootRef = useRef(null)
  const [noted, setNoted] = useState(false)

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
    })
    tl.fromTo(q('[data-c-eyebrow]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 })
      .fromTo(q('[data-c-rule]'), { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top center', duration: 1.5, ease: 'power2.inOut' }, 0.1)
      .fromTo(q('[data-c-list] li'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.12 }, 0.4)
      .fromTo(q('[data-c-foot]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.6)
    return () => tl.kill()
  }, { scope: rootRef })

  return (
    <section ref={rootRef} id="enquire" className="relative overflow-hidden bg-plum text-ivory on-dark" aria-label="Contact Styles and Tailors">
      {/* faint thread motif */}
      <svg
        className="pointer-events-none absolute -top-10 left-[-8%] h-[115%] w-[70%] opacity-[0.16]"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 620 40 C 420 90, 240 190, 180 330 C 130 450, 200 560, 320 590 C 440 620, 520 540, 460 470 C 400 400, 270 430, 250 560 C 232 680, 330 760, 440 760 C 540 760, 600 700, 640 640"
          stroke="#fcfcfa"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative px-edge-lg pt-[clamp(4.5rem,8.5vw,8.5rem)] pb-[clamp(4.5rem,8.5vw,8.5rem)]">
        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-[1fr_1px_1fr] md:gap-x-[clamp(2rem,4.5vw,4.5rem)] md:gap-y-0">
          {/* left column */}
          <div className="flex flex-col">
            <SectionLabel data-c-eyebrow className="text-ivory/72">
              {contact.eyebrow}
            </SectionLabel>
            <h2 className="type-display mt-4 max-w-[12em] text-[clamp(2.3rem,1.5rem+2.4vw,3.6rem)]">
              {contact.titleBefore}
              <em>{contact.titleItalic}</em>
            </h2>

            <div className="mt-auto pt-14 md:pt-24">
              <p className="type-label text-ivory/60">{contact.label}</p>
              <div data-c-foot className="mt-5 grid max-w-[30rem] grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                <a href={brand.emailHref} className="group inline-flex items-center gap-3 text-[1.02rem] text-ivory/90 transition-colors hover:text-ivory">
                  <svg viewBox="0 0 18 14" className="h-3 w-3 shrink-0 opacity-70" fill="none" aria-hidden="true">
                    <rect x="0.6" y="0.6" width="16.8" height="12.8" rx="1" stroke="currentColor" strokeWidth="1.1" />
                    <path d="M1 1.5 9 8l8-6.5" stroke="currentColor" strokeWidth="1.1" />
                  </svg>
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-current">{brand.email}</span>
                </a>
                <a href={brand.phoneHref} className="group inline-flex items-center gap-3 text-[1.02rem] text-ivory/90 transition-colors hover:text-ivory">
                  <svg viewBox="0 0 18 18" className="h-3 w-3 shrink-0 opacity-70" fill="none" aria-hidden="true">
                    <path d="M3.5 1.5h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3c0 1-.8 1.8-1.8 1.7C7.4 15.6 2.4 10.6 1.8 3.3 1.7 2.3 2.5 1.5 3.5 1.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
                  </svg>
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-current">{brand.phone}</span>
                </a>
                <p className="type-label flex items-center gap-3 text-[0.62rem] text-ivory/60 sm:col-span-2">
                  <svg viewBox="0 0 18 18" className="h-3 w-3 shrink-0 opacity-70" fill="none" aria-hidden="true">
                    <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.1" />
                    <path d="M9 4.5V9l3 2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                  {brand.hours}
                </p>
              </div>
            </div>
          </div>

          {/* centre hairline */}
          <div data-c-rule className="hidden w-px bg-ivory/25 md:block" />

          {/* right column */}
          <div className="flex flex-col">
            <SectionLabel data-c-eyebrow className="text-ivory/72">
              {contact.enquireEyebrow}
            </SectionLabel>
            <h3 className="type-display mt-4 max-w-[13em] text-[clamp(2.1rem,1.4rem+2.1vw,3.15rem)]">
              <em>{contact.enquireTitleItalic}</em>
              {contact.enquireTitleAfter}
            </h3>
            <div className="measure mt-6 max-w-[32em] text-[clamp(1rem,0.95rem+0.2vw,1.14rem)] leading-[1.55] text-ivory/82">
              <MaskWords text={contact.body} start="top 88%" />
            </div>
            <ul data-c-list className="mt-7 flex max-w-[32em] flex-col gap-3.5 text-[0.98rem] leading-[1.5] text-ivory/72">
              {contact.list.map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="mt-[0.62em] block h-1 w-1 shrink-0 rounded-full bg-ivory/60" />
                  <span>{li}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <p className="max-w-[26em] font-display text-[1.18rem] leading-[1.35] italic text-ivory/92">
                {contact.question}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  className="btn-pill btn-pill--light"
                  onClick={() => setNoted(true)}
                  aria-pressed={noted}
                >
                  {contact.yes}
                </button>
                <span className="type-label text-[0.6rem] text-ivory/60" aria-live="polite">
                  {noted ? contact.yesNote : 'No forms — just a quiet first conversation.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
