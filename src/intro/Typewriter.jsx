import { useEffect, useState } from 'react'

const TYPE_MS = 70
const HOLD_MS = 1400
const DELETE_MS = 40

export default function Typewriter({ phrases, active = true }) {
  const [pi, setPi] = useState(0)
  const [len, setLen] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? phrases[0].length : 0))
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) { setLen(phrases[0].length); return undefined }
    if (!active) return undefined

    const word = phrases[pi]
    let delay = (!deleting && len === 0 && pi === 0) ? 420 : (deleting ? DELETE_MS : TYPE_MS)
    let nextLen = deleting ? len - 1 : len + 1
    let nextDel = deleting
    let nextPi = pi

    if (!deleting && len >= word.length) {
      delay = HOLD_MS
      nextLen = word.length
      nextDel = true
    } else if (deleting && len <= 0) {
      delay = 180
      nextLen = 0
      nextDel = false
      nextPi = (pi + 1) % phrases.length
    }

    const t = setTimeout(() => {
      setPi(nextPi)
      setDeleting(nextDel)
      setLen(nextLen)
    }, delay)

    return () => clearTimeout(t)
  }, [phrases, pi, len, deleting, active])

  return (
    <div className="tw-line">
      <span className="sr-only">{phrases.join(', ')}</span>
      <span className="tw-visual" aria-hidden="true">
        {phrases[pi].slice(0, len)}
        <i className="tw-cursor" />
      </span>
    </div>
  )
}
