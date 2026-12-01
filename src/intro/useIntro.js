import { useCallback, useEffect, useRef, useState } from 'react'

// ── Named timing constants (ms) ────────────────────────────────────
export const SCRAMBLE_TICK_MS = 45
export const SCRAMBLE_BASE_MS = 500
export const SCRAMBLE_STEP_MS = 140
export const SCRAMBLE_HOLD_MS = 500
export const SCRAMBLE_SETTLE_MS = 600
export const REVEAL_MS = 1450
export const SKIP_SHOW_MS = 900

const isSkipped = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('skip') === '1'

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches

function unlockScroll() {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
}

function lockScroll() {
  document.documentElement.style.overflow = 'hidden'
  document.body.style.overflow = 'hidden'
}

export function useIntro() {
  const instant = isSkipped() || isReducedMotion()
  const [stage, setStage] = useState(() => (instant ? 'done' : 'scramble'))
  const [canSkip, setCanSkip] = useState(false)
  const doneRef = useRef(instant)
  const timers = useRef([])

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const finish = useCallback((asInstant = false) => {
    clearAll()
    doneRef.current = true
    unlockScroll()
    setCanSkip(false)
    setStage('done')
    if (asInstant) document.body.dataset.introInstant = '1'
    if (isReducedMotion() && !isSkipped()) document.body.dataset.introReduced = '1'
    document.body.dataset.introStage = 'done'
    document.body.dataset.intro = 'done'
    window.dispatchEvent(new CustomEvent('intro-done'))
  }, [clearAll])

  const skip = useCallback(() => finish(true), [finish])

  useEffect(() => {
    document.body.dataset.introStage = stage
  }, [stage])

  useEffect(() => {
    if (instant) {
      finish(true)
      return unlockScroll
    }

    lockScroll()
    const skipTimer = setTimeout(() => setCanSkip(true), SKIP_SHOW_MS)
    timers.current.push(skipTimer)

    return () => {
      clearAll()
      unlockScroll()
    }
  }, [instant, clearAll, finish])

  const onScrambleDone = useCallback(() => {
    if (doneRef.current) return
    setStage('reveal')
    const t = setTimeout(() => finish(false), REVEAL_MS)
    timers.current.push(t)
  }, [finish])

  return { stage, canSkip, skip, onScrambleDone }
}
