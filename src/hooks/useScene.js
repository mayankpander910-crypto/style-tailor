import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useMotion } from '../context/MotionContext'

/**
 * Runs a GSAP scene inside a scoped context once the intro has finished.
 * The scope element is passed straight through (not the context object — that
 * would hit a temporal-dead-zone on the const being initialised).
 */
export function useScene(setup, { scope, deps = [], enabled = true } = {}) {
  const { ready } = useMotion()
  const setupRef = useRef(setup)
  setupRef.current = setup

  useEffect(() => {
    if (!ready || !enabled) return undefined
    const el = scope?.current || null
    const ctx = gsap.context(() => {
      setupRef.current(null, el)
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, enabled, ...deps])
}
