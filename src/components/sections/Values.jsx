import { useRef } from 'react'
import { gsap, DrawSVGPlugin } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { values } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import MaskWords from '../ui/MaskWords'

/**
 * ── Why choose us (the needle & thread) ─────────────────────────────────────
 * Deep pine green. A hand-drawn needle threads a long meandering line across
 * the panel; as the section scrolls into view the thread is drawn (DrawSVG) and
 * the needle travels along its own path. The two values rise in on the right.
 */
export default function Values() {
  const rootRef = useRef(null)
  const threadRef = useRef(null)
  const needleRef = useRef(null)

  useScene(() => {
    const root = rootRef.current
    if (!root) return undefined
    const q = gsap.utils.selector(root)
    const path = threadRef.current
    const needle = needleRef.current

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: root, start: 'top 62%', end: 'bottom 80%', scrub: 0.7 },
    })

    // thread draws itself
    tl.fromTo(
      path,
      { drawSVG: '0% 0%' },
      { drawSVG: '0% 100%', duration: 1, ease: 'none' },
      0,
    )

    // needle rides along the start of the thread
    if (needle) {
      const len = path.getTotalLength()
      const progress = { t: 0 }
      tl.to(
        progress,
        {
          t: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => {
            // ease the needle only across the first quarter of the thread
            const t = Math.min(1, progress.t * 3.6)
            const pt = path.getPointAtLength(len * 0.26 * t)
            const pt2 = path.getPointAtLength(Math.max(0, len * 0.26 * t - 4))
            const ang = (Math.atan2(pt.y - pt2.y, pt.x - pt2.x) * 180) / Math.PI
            gsap.set(needle, {
              x: pt.x - needle.dataset.ox * 1,
              y: pt.y - needle.dataset.oy * 1,
              rotation: ang + 24,
              transformOrigin: '15% 50%',
            })
          },
        },
        0,
      )
    }

    // copy reveals once, when it first enters
    const tw = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: q('[data-value-list]')[0], start: 'top 82%', once: true },
    })
    tw.fromTo(q('[data-value-item]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.05, stagger: 0.16 }, 0)
    return () => {
      tl.kill()
      tw.kill()
    }
  }, { scope: rootRef })

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-pine text-ivory on-dark" aria-label="Why choose Styles and Tailors">
      <div className="relative px-edge-lg pt-[clamp(4.5rem,8.5vw,8rem)] pb-[clamp(4.5rem,8.5vw,8rem)]">
        {/* thread + needle illustration */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <svg
            className="absolute top-0 left-0 h-full w-full"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <path
              ref={threadRef}
              d="M 1000 120 C 820 40, 560 70, 430 190 C 330 280, 300 380, 340 470 C 380 560, 520 580, 600 540 C 660 510, 640 440, 580 440 C 500 440, 420 520, 460 610 C 490 680, 580 690, 620 730 C 660 770, 640 820, 600 860"
              stroke="rgba(252,252,250,0.72)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          {/* needle — plain geometric line drawing (a tool, not a brand emblem) */}
          <svg
            ref={needleRef}
            data-ox="0"
            data-oy="0"
            className="absolute top-0 left-0 h-[9rem] w-[0.6rem] overflow-visible"
            viewBox="0 0 12 150"
            fill="none"
            style={{ transform: 'translate(300px, 0px)' }}
          >
            <path d="M6 4 C7.6 4 8 6 8 9 L8 128 L6 148 L4 128 L4 9 C4 6 4.4 4 6 4 Z" fill="#fcfcfa" />
            <ellipse cx="6" cy="24" rx="2.1" ry="9" fill="#374834" />
          </svg>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          {/* left: eyebrow/title */}
          <div className="lg:col-span-5 lg:pt-[clamp(1rem,4vw,4rem)]">
            <SectionLabel className="text-ivory/70">{values.eyebrow}</SectionLabel>
            <h2 className="type-display mt-5 max-w-[9em] text-[clamp(2.5rem,4.2vw,4.4rem)]">
              {values.titleBefore}
              <em>{values.titleItalic}</em>
            </h2>
            <p className="mt-8 hidden max-w-[16rem] font-display text-[1.15rem] leading-[1.35] text-ivory/72 italic lg:block">
              {values.note}
            </p>
          </div>

          {/* right: two values */}
          <ul data-value-list className="flex flex-col gap-[clamp(2.4rem,5vw,4.5rem)] lg:col-span-5 lg:col-start-7 lg:pt-[clamp(5rem,13vw,12.5rem)]">
            {values.items.map((item) => (
              <li key={item.title} data-value-item>
                <h3 className="font-display text-[clamp(1.7rem,2.3vw,2.3rem)] leading-none font-normal">{item.title}</h3>
                <div className="mt-5 max-w-[31em] text-[clamp(1rem,0.94rem+0.22vw,1.16rem)] leading-[1.5] text-ivory/88">
                  <MaskWords text={item.body} start="top 88%" stagger={0.02} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
