import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { team } from '../../data/content'
import Picture from '../ui/Picture'
import SectionLabel from '../ui/SectionLabel'
import ArrowLink from '../ui/ArrowLink'
import { useMotion } from '../../context/MotionContext'

/**
 * ── Meet our team ───────────────────────────────────────────────────────────
 * The reference's flame-orange panel, centred on the page. One member portrait
 * is shown at a time; hovering a name swaps the photo with a soft vertical
 * mask, and the whole set advances on its own. Typography only — no logos.
 */
import { useEffect, useState } from 'react'

export default function Team() {
  const rootRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollTo } = useMotion()
  const count = team.members.length

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % count), 5200)
    return () => clearInterval(id)
  }, [count])

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 74%', once: true },
    })
    tl.fromTo(q('[data-team-eyebrow]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 })
      .fromTo(q('[data-team-plate]'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4 }, 0.1)
      .fromTo(q('[data-team-meta] > *'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.5)
    return () => tl.kill()
  }, { scope: rootRef })

  const member = team.members[active]

  return (
    <section ref={rootRef} id="team" className="relative overflow-hidden bg-flame text-ivory on-dark" aria-label="Meet the team">
      <div className="px-edge-lg pt-[clamp(4.5rem,8.5vw,8rem)] pb-[clamp(4.5rem,8.5vw,8rem)]">
        <div className="flex flex-col items-center text-center">
          <SectionLabel data-team-eyebrow className="text-ivory/80">
            {team.eyebrow}
          </SectionLabel>
          <h2 data-split className="type-display mt-4 text-[clamp(2.5rem,1.6rem+2.8vw,4.2rem)]">
            <em>{team.titleItalic}</em>
            {team.titleAfter}
          </h2>

          {/* portrait plate with hover-swap */}
          <div
            data-team-plate
            className="img-mask mt-[clamp(2.2rem,4.5vw,3.8rem)] aspect-[3/4] w-[min(68vw,19rem)] bg-flame-deep md:w-[min(24vw,20rem)]"
          >
            {team.members.map((m, i) => (
              <Picture
                key={m.name}
                src={m.image}
                fallback={m.fallback}
                alt={m.alt}
                sizes="(min-width: 768px) 24vw, 68vw"
                className="absolute inset-0 block h-full w-full transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                imgClassName="h-full w-full object-cover"
                style={{ opacity: i === active ? 1 : 0, transform: i === active ? 'scale(1.02)' : 'scale(1.06)', transition: 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.6s cubic-bezier(0.22,1,0.36,1)' }}
              />
            ))}
          </div>

          {/* role / name */}
          <div data-team-meta className="mt-7 flex flex-col items-center gap-2">
            <p className="type-label text-ivory/85">{member.role}</p>
            <span className="block h-3 w-px bg-ivory/45" />
            <p className="type-label text-ivory/85">{member.name}</p>
          </div>

          {/* name switcher */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2" role="tablist" aria-label="Team members">
            {team.members.map((m, i) => (
              <button
                key={m.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`type-label pb-1 text-[0.6rem] transition-all duration-500 ${
                  i === active ? 'text-ivory' : 'text-ivory/55 hover:text-ivory/85'
                }`}
                style={{ borderBottom: `1px solid ${i === active ? 'rgba(252,252,250,0.9)' : 'transparent'}` }}
              >
                {m.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="mt-9">
            <ArrowLink
              href={team.cta.href}
              tone="light"
              onClick={(e) => {
                e.preventDefault()
                scrollTo(team.cta.href)
              }}
            >
              {team.cta.label}
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
