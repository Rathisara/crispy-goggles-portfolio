import { useEffect } from 'react'

// ── Tweak the feel of the flight here ─────────────────────────────
const GLIDE = 0.1      // 0.05 = floaty and slow, 0.25 = snappy. The portrait eases toward its target each frame.
const ARC = 150        // px of sideways swing mid-flight (0 = straight line)
const TILT = 9         // degrees of tilt mid-flight
const LAND_TILT = -4   // must match the ID card's rotation in styles.css (.card)
const ASPECT = 661 / 501

// The portrait is ONE fixed image that travels from the banner slot (.slotA) to the About card slot (.slotB).
// At home and when landed it hands over to a static image inside the slot, so it never jitters against the page.
export function useFlight(flyRef, barRef) {
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const slot = s => { const e = document.querySelector(s), b = e.getBoundingClientRect(); return { cx: b.left + scrollX + b.width / 2, cy: b.top + scrollY + b.height / 2, w: e.offsetWidth } }
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    let A, B, cur = 0, raf = 0, pose = ''
    const measure = () => { A = slot('.slotA'); B = slot('.slotB') }
    const setPose = p => { if (p !== pose) { pose = p; document.body.dataset.pose = p } }
    setPose('home')
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!A) return
      const sy = scrollY, end = Math.max(1, B.cy - innerHeight * .48)
      const target = Math.min(1, Math.max(0, sy / end))
      if (mq.matches) { setPose(target > .5 ? 'landed' : 'home'); return }
      cur += (target - cur) * GLIDE
      if (Math.abs(target - cur) < .0005) cur = target
      if (barRef.current) barRef.current.style.width = cur * 100 + '%'
      if (cur === 0 && target === 0) return setPose('home')
      if (cur === 1 && target === 1) return setPose('landed')
      setPose('fly')
      const e = ease(cur), s = Math.sin(Math.PI * e)
      const w = A.w + (B.w - A.w) * e, h = w * ASPECT
      const x = A.cx + (B.cx - A.cx) * e + s * Math.min(ARC, innerWidth * .15)
      const y = A.cy + (B.cy - A.cy) * e - sy
      flyRef.current.style.width = w + 'px'
      flyRef.current.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) rotate(${LAND_TILT * e - s * TILT}deg)`
    }
    measure(); raf = requestAnimationFrame(frame)
    const ro = new ResizeObserver(measure); ro.observe(document.body)
    addEventListener('resize', measure); addEventListener('load', measure)
    document.fonts?.ready.then(measure); const t = setTimeout(measure, 600)
    return () => { cancelAnimationFrame(raf); clearTimeout(t); ro.disconnect(); removeEventListener('resize', measure); removeEventListener('load', measure) }
  }, [])
}
