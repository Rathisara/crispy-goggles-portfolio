import { useEffect } from 'react'

// ── Tweak the feel of the flight here ─────────────────────────────
const GLIDE = 0.1      // 0.05 = floaty and slow, 0.25 = snappy. The portrait eases toward its target each frame.
const ARC = 150        // px of sideways swing mid-flight (0 = straight line)
const TILT = 9         // degrees of tilt mid-flight
const LAND_TILT = -4   // must match the ID card's rotation in styles.css (.card)
const ASPECT = 661 / 501

const STOPS = [
  { sel: '.slotA', pose: 'home', rot: 0 },
  { sel: '.slotB', pose: 'about', rot: LAND_TILT },
  { sel: '.slotC', pose: 'skills', rot: 0 },
  { sel: '.slotD', pose: 'experience', rot: 3 },
  { sel: '.slotF', pose: 'projects', rot: -2 },
  { sel: '.slotE', pose: 'contact', rot: 0 }
]

// The portrait is ONE fixed image that travels from Banner (.slotA) -> About (.slotB) -> Skills (.slotC) -> Experience (.slotD) -> Projects (.slotF) -> Contact (.slotE).
// When docked at any stop it hands over to the static image inside that slot so it never jitters against the page.
export function useFlight(flyRef, barRef) {
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const slot = s => {
      const e = document.querySelector(s)
      if (!e) return null
      const b = e.getBoundingClientRect()
      return { cx: b.left + scrollX + b.width / 2, cy: b.top + scrollY + b.height / 2, w: e.offsetWidth }
    }
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    let pts = [], triggers = [], cur = 0, raf = 0, pose = '', ro, t, active = false, lastT = 0

    const measure = () => {
      const next = STOPS.map((st, i) => {
        const box = slot(st.sel)
        return box ? { ...box, ...st } : null
      })
      if (next.some(p => !p || !p.w)) return
      pts = next
      const maxSy = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      triggers = [0]
      for (let i = 1; i < pts.length; i++) {
        const raw = pts[i].cy - innerHeight * .48
        const clamped = i === pts.length - 1 ? Math.min(maxSy, raw) : Math.min(maxSy - (pts.length - 1 - i) * 40, raw)
        triggers.push(Math.max(triggers[i - 1] + 80, clamped))
      }
    }

    const setPose = p => { if (p !== pose) { pose = p; document.body.dataset.pose = p } }
    setPose('home')

    const scrollToProgress = sy => {
      if (sy <= triggers[0]) return 0
      const last = triggers.length - 1
      if (sy >= triggers[last]) return last
      for (let i = 0; i < last; i++) {
        if (sy <= triggers[i + 1]) {
          // Small magnetic docking plateau around intermediate stops so scrolling/navigating settles cleanly in the slot
          if (i > 0 && Math.abs(sy - triggers[i]) < 42) return i
          if (i + 1 < last && Math.abs(sy - triggers[i + 1]) < 42) return i + 1
          return i + (sy - triggers[i]) / Math.max(1, triggers[i + 1] - triggers[i])
        }
      }
      return last
    }

    const frame = now => {
      raf = requestAnimationFrame(frame)
      if (!pts.length) return
      const dt = lastT ? Math.min(50, Math.max(0, now - lastT)) : 16.667
      lastT = now
      const sy = scrollY
      const target = scrollToProgress(sy)
      if (mq.matches) { setPose(STOPS[Math.round(target)].pose); return }

      const step = 1 - Math.pow(1 - GLIDE, dt / 16.667)
      cur += (target - cur) * step
      if (Math.abs(target - cur) < .004) cur = target
      if (barRef.current) barRef.current.style.width = (cur / (STOPS.length - 1)) * 100 + '%'

      const snap = Math.round(cur)
      if (Math.abs(cur - snap) < .005 && Math.abs(target - snap) < .005) {
        return setPose(STOPS[snap].pose)
      }

      setPose('fly')
      const leg = Math.min(STOPS.length - 2, Math.floor(cur))
      const frac = cur - leg
      const A = pts[leg], B = pts[leg + 1]
      const e = ease(frac), s = Math.sin(Math.PI * e)
      const w = A.w + (B.w - A.w) * e, h = w * ASPECT
      const x = A.cx + (B.cx - A.cx) * e + s * Math.min(ARC, innerWidth * .15)
      const y = A.cy + (B.cy - A.cy) * e - sy
      const rot = A.rot + (B.rot - A.rot) * e - s * TILT
      flyRef.current.style.width = w + 'px'
      flyRef.current.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) rotate(${rot}deg)`
    }

    const start = () => {
      if (active) return
      active = true
      measure(); raf = requestAnimationFrame(frame)
      ro = new ResizeObserver(measure); ro.observe(document.body)
      addEventListener('resize', measure); addEventListener('load', measure)
      document.fonts?.ready.then(measure); t = setTimeout(measure, 600)
    }

    if (document.body.dataset.intro === 'done') start()
    else addEventListener('intro-done', start, { once: true })

    return () => {
      removeEventListener('intro-done', start)
      cancelAnimationFrame(raf); clearTimeout(t); ro?.disconnect()
      removeEventListener('resize', measure); removeEventListener('load', measure)
    }
  }, [])
}
