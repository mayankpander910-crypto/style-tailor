import { useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useScene } from '../../hooks/useScene'
import { useMotion } from '../../context/MotionContext'
import { brand, footer, nav } from '../../data/content'
import Wordmark from '../ui/Wordmark'
import SectionLabel from '../ui/SectionLabel'

/**
 * ── Footer ──────────────────────────────────────────────────────────────────
 * Deep plum. Top: newsletter block on the left (serif title mixing roman and
 * italic, hairline email field with a sliding arrow, radio "subscribing as"
 * row) and three link columns on the right (Explore / Learn / Contact + address),
 * divided by a single hairline. Bottom rail: copyright, legal, credit.
 * Purely presentational: the newsletter field never posts anywhere.
 */
export default function Footer() {
  const rootRef = useRef(null)
  const { scrollTo } = useMotion()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState(footer.newsletter.roles[0])
  const [sent, setSent] = useState(false)

  useScene(() => {
    const q = gsap.utils.selector(rootRef)
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: rootRef.current, start: 'top 84%', once: true },
    })
    tl.fromTo(q('[data-ft-left] > *'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08 }).fromTo(
      q('[data-ft-col]'),
      { autoAlpha: 0, y: 22 },
      { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 },
      0.15,
    )
    return () => tl.kill()
  }, { scope: rootRef })

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <footer ref={rootRef} className="relative overflow-hidden bg-plum text-ivory on-dark">
      <div className="px-edge-lg">
        {/* top hairline */}
        <div className="h-px w-full bg-ivory/18" />

        <div className="grid grid-cols-1 gap-y-12 pt-[clamp(3.2rem,6vw,5.5rem)] pb-[clamp(3rem,6vw,5rem)] md:grid-cols-[1.05fr_1px_1.2fr] md:gap-x-[clamp(2rem,5vw,5rem)] md:gap-y-0">
          {/* newsletter */}
          <div data-ft-left>
            <SectionLabel className="text-ivory/65">{footer.newsletter.eyebrow}</SectionLabel>
            <h2 className="type-display mt-4 max-w-[11em] text-[clamp(2rem,1.3rem+2vw,3rem)]">
              {footer.newsletter.titleBefore}
              <em>{footer.newsletter.titleItalic}</em>
              {footer.newsletter.titleAfter}
            </h2>

            <form onSubmit={submit} className="mt-8 max-w-[26rem]" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center justify-between gap-4 border-b border-ivory/35 pb-3 transition-colors focus-within:border-ivory">
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footer.newsletter.placeholder}
                  className="w-full bg-transparent font-sans text-[0.95rem] tracking-[0.02em] text-ivory placeholder:text-ivory/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={footer.newsletter.submit}
                  className="group grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ivory/40 transition-colors duration-500 hover:bg-ivory hover:text-plum"
                >
                  <svg viewBox="0 0 16 10" className="h-2.5 w-4 transition-transform duration-500 group-hover:translate-x-0.5" fill="none" aria-hidden="true">
                    <path d="M1 5h13M10.2 1.2 14 5l-3.8 3.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <fieldset className="mt-7">
                <legend className="type-label text-ivory/55">{footer.newsletter.subscribingAs}</legend>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {footer.newsletter.roles.map((r) => (
                    <label key={r} className="inline-flex cursor-pointer items-center gap-2.5 text-[0.95rem] text-ivory/80">
                      <span className="relative grid h-[0.95rem] w-[0.95rem] place-items-center rounded-full border border-ivory/50">
                        <input
                          type="radio"
                          name="subscribing-as"
                          value={r}
                          checked={role === r}
                          onChange={() => setRole(r)}
                          className="peer sr-only"
                        />
                        <span
                          className="h-[0.45rem] w-[0.45rem] rounded-full bg-ivory transition-opacity duration-300 peer-focus-visible:outline peer-focus-visible:outline-flame"
                          style={{ opacity: role === r ? 1 : 0 }}
                        />
                      </span>
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <p className="type-label mt-6 max-w-[26rem] text-[0.58rem] leading-[1.7] text-ivory/45 normal-case" aria-live="polite">
                {sent ? footer.newsletter.thanks : footer.newsletter.note}
              </p>
            </form>

            <ul className="mt-9 flex items-center gap-5">
              {footer.social.map((s) => (
                <li key={s}>
                  <span className="type-label text-[0.6rem] text-ivory/60">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden w-px bg-ivory/18 md:block" />
          {/* link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {footer.columns.map((col, ci) => (
              <div key={col.title} data-ft-col>
                <p className="type-label text-ivory/55">{col.title}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {ci === 2 ? (
                    <>
                      <li>
                        <a href={brand.phoneHref} className="text-[0.98rem] text-ivory/85 transition-colors hover:text-ivory">{brand.phone}</a>
                      </li>
                      <li>
                        <a href={brand.emailHref} className="text-[0.98rem] text-ivory/85 transition-colors hover:text-ivory">{brand.email}</a>
                      </li>
                      <li className="mt-5">
                        <p className="type-label text-ivory/55">{footer.addressLabel}</p>
                        <address className="mt-2 max-w-[13em] text-[0.98rem] leading-[1.5] text-ivory/85 not-italic">{brand.address}</address>
                      </li>
                    </>
                  ) : (
                    (ci === 0 ? nav.map((n) => n.label) : col.links).map((label) => (
                      <li key={label}>
                        <a
                          href="#top"
                          onClick={(e) => {
                            e.preventDefault()
                            scrollTo('#top')
                          }}
                          className="group inline-flex items-center gap-2 text-[0.98rem] text-ivory/80 transition-colors hover:text-ivory"
                        >
                          <span className="inline-block h-px w-0 bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-3.5" />
                          {label}
                        </a>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* bottom rail */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/18 py-6 sm:flex-row sm:items-center">
          <p className="type-label text-[0.6rem] text-ivory/55">
            {footer.copyright}
            <span className="mx-3 opacity-50">·</span>
            {footer.credit}
          </p>
          <div className="flex items-center gap-6">
            {footer.legal.map((l) => (
              <span key={l} className="type-label cursor-default text-[0.6rem] text-ivory/55">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* oversized plain-text wordmark, cropped at the base */}
      <div className="pointer-events-none relative -mb-[0.18em] w-full overflow-hidden pt-4 select-none" aria-hidden="true">
        <Wordmark className="block px-edge-lg text-center font-display text-[clamp(2rem,10.8vw,11.5rem)] leading-[0.86] font-light tracking-[-0.01em] whitespace-nowrap text-ivory/[0.07]" />
      </div>
    </footer>
  )
}
