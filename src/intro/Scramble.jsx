import { useEffect, useRef, useState } from 'react'
import { SCRAMBLE_BASE_MS, SCRAMBLE_HOLD_MS, SCRAMBLE_SETTLE_MS, SCRAMBLE_STEP_MS, SCRAMBLE_TICK_MS } from './useIntro'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#@%&*'
const randChar = () => GLYPHS[(Math.random() * GLYPHS.length) | 0]

export default function Scramble({ letters, stage, magRefs, onComplete }) {
  const titleRef = useRef(null)
  const slotRefs = useRef([])
  const [chars, setChars] = useState(() => letters.map(([c]) => (stage === 'done' || stage === 'reveal' ? c : randChar())))
  const [locked, setLocked] = useState(() => letters.map(() => stage === 'done' || stage === 'reveal'))
  const [settled, setSettled] = useState(() => stage === 'done' || stage === 'reveal')
  const [widths, setWidths] = useState(null)

  useEffect(() => {
    let active = true
    const measureWidths = () => {
      const el = titleRef.current
      if (!el || !active) return
      const cs = getComputedStyle(el)
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      setWidths(letters.map(([c]) => Math.ceil(ctx.measureText(c).width)))
    }
    measureWidths()
    document.fonts?.ready.then(measureWidths)
    addEventListener('resize', measureWidths)
    return () => { active = false; removeEventListener('resize', measureWidths) }
  }, [letters])

  useEffect(() => {
    if (stage === 'done' || stage === 'reveal') {
      setChars(letters.map(([c]) => c))
      setLocked(letters.map(() => true))
      setSettled(true)
      return undefined
    }
    if (stage !== 'scramble') return undefined

    setSettled(false)
    const lockFlags = letters.map(() => false)
    const start = performance.now()
    const lockTimes = letters.map((_, i) => SCRAMBLE_BASE_MS + i * SCRAMBLE_STEP_MS)
    const lastLock = lockTimes[lockTimes.length - 1]
    const timers = []

    const interval = setInterval(() => {
      const elapsed = performance.now() - start
      let changed = false
      const next = letters.map(([finalChar], i) => {
        if (lockFlags[i]) return finalChar
        if (elapsed >= lockTimes[i]) {
          lockFlags[i] = true
          changed = true
          const slot = slotRefs.current[i]
          slot?.animate?.(
            [{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
            { duration: 360, easing: 'cubic-bezier(.34,1.56,.64,1)' }
          )
          return finalChar
        }
        return randChar()
      })
      setChars(next)
      if (changed) setLocked([...lockFlags])
      if (lockFlags.every(Boolean)) clearInterval(interval)
    }, SCRAMBLE_TICK_MS)

    const holdTimer = setTimeout(() => {
      setSettled(true)
      const doneTimer = setTimeout(() => onComplete?.(), SCRAMBLE_SETTLE_MS)
      timers.push(doneTimer)
    }, lastLock + SCRAMBLE_HOLD_MS)
    timers.push(holdTimer)

    return () => {
      clearInterval(interval)
      timers.forEach(clearTimeout)
    }
  }, [stage, letters, onComplete])

  return (
    <h1 ref={titleRef} className={`btitle ${settled ? 'settled' : 'scrambling'}`} aria-label="Portfolio">
      {letters.map(([finalChar, r, y, s], i) => (
        <span
          key={i}
          className={`bchar ${locked[i] ? 'locked' : ''}`}
          aria-hidden="true"
          style={{
            '--r': `${r}deg`,
            '--y': `${y}px`,
            '--s': s,
            '--i': i,
            width: widths?.[i] ? `${widths[i]}px` : undefined
          }}
        >
          <span className="bchar-pop" ref={el => { slotRefs.current[i] = el }}>
            <span className="bchar-mag" ref={el => { magRefs.current[i] = el }}>
              {chars[i] ?? finalChar}
            </span>
          </span>
        </span>
      ))}
    </h1>
  )
}
