import { useEffect, useRef, useState } from 'react'

const SPARKLE_COLORS = ['#C4B1ED', '#F3A0B8', '#FFFFFF', '#F4D887']
const SPARKLE_COUNT = 16
const RIPPLE_COUNT = 3
const SPARKLES = Array.from({ length: SPARKLE_COUNT }, (_, i) => i)
const RIPPLES = Array.from({ length: RIPPLE_COUNT }, (_, i) => i)

export default function BannerCursor({ bannerRef, active }) {
  const [enabled, setEnabled] = useState(false)
  const starRef = useRef(null)
  const sparkleRefs = useRef([])
  const rippleRefs = useRef([])

  useEffect(() => {
    const mqFine = matchMedia('(hover: hover) and (pointer: fine)')
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setEnabled(Boolean(active && mqFine.matches && !mqReduce.matches))
    sync()
    mqFine.addEventListener('change', sync)
    mqReduce.addEventListener('change', sync)
    return () => {
      mqFine.removeEventListener('change', sync)
      mqReduce.removeEventListener('change', sync)
    }
  }, [active])

  useEffect(() => {
    const host = bannerRef?.current || document.body
    const scoped = Boolean(bannerRef?.current)
    if (!enabled || !host) {
      host?.classList.remove('has-custom-cursor')
      return undefined
    }

    let x = -100, y = -100, tx = -100, ty = -100
    let visible = false, hover = false, idle = false
    let raf = 0, idleTimer = 0, lastTrail = 0, trailX = -999, trailY = -999
    let spIdx = 0, rpIdx = 0

    const setHover = next => {
      if (next === hover) return
      hover = next
      starRef.current?.classList.toggle('is-hover', hover)
    }

    const setIdle = next => {
      if (next === idle) return
      idle = next
      starRef.current?.classList.toggle('is-idle', idle)
    }

    const setVisible = next => {
      if (next === visible) return
      visible = next
      starRef.current?.classList.toggle('is-visible', visible)
      host.classList.toggle('has-custom-cursor', visible)
      if (!visible) { setHover(false); setIdle(false) }
    }

    const spawnSparkle = (px, py, burst = false, angleOverride) => {
      const el = sparkleRefs.current[spIdx % SPARKLE_COUNT]
      spIdx++
      if (!el) return
      const angle = angleOverride ?? Math.random() * Math.PI * 2
      const dist = burst ? 22 + Math.random() * 28 : 5 + Math.random() * 12
      const dx = Math.cos(angle) * dist
      const dy = Math.sin(angle) * dist + (burst ? 0 : 4)
      const s0 = burst ? .75 + Math.random() * .45 : .55 + Math.random() * .5
      const r0 = Math.round(Math.random() * 60 - 30)
      const r1 = r0 + Math.round(70 + Math.random() * 80)
      el.style.color = SPARKLE_COLORS[(Math.random() * SPARKLE_COLORS.length) | 0]
      el.animate?.([
        { opacity: .95, transform: `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${s0}) rotate(${r0}deg)` },
        { opacity: 0, transform: `translate3d(${px + dx}px, ${py + dy}px, 0) translate(-50%, -50%) scale(0.12) rotate(${r1}deg)` }
      ], { duration: burst ? 580 : 540 + Math.random() * 220, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' })
    }

    const spawnRipple = (px, py) => {
      const el = rippleRefs.current[rpIdx % RIPPLE_COUNT]
      rpIdx++
      if (!el) return
      el.animate?.([
        { opacity: .82, transform: `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(0.32)` },
        { opacity: 0, transform: `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(2.4)` }
      ], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' })
    }

    const tick = () => {
      raf = 0
      x += (tx - x) * .32
      y += (ty - y) * .32
      if (Math.abs(tx - x) < .15 && Math.abs(ty - y) < .15) { x = tx; y = ty }
      if (starRef.current) {
        starRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      }
      if (visible && (x !== tx || y !== ty)) raf = requestAnimationFrame(tick)
    }

    const inBounds = (cx, cy) => {
      if (!scoped) return cx >= 0 && cx <= innerWidth && cy >= 0 && cy <= innerHeight
      const r = host.getBoundingClientRect()
      return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom
    }

    const onMove = e => {
      if (e.pointerType !== 'mouse') { setVisible(false); return }
      if (!inBounds(e.clientX, e.clientY)) { setVisible(false); return }
      if (!visible) { x = e.clientX; y = e.clientY }
      tx = e.clientX; ty = e.clientY
      setVisible(true)
      setIdle(false)
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => setIdle(true), 200)
      const isHover = Boolean(e.target?.closest?.('a, button, [role="button"]'))
      setHover(isHover)

      const now = performance.now()
      const minMs = isHover ? 130 : 46
      const minDist2 = isHover ? 340 : 160
      const dist2 = (tx - trailX) ** 2 + (ty - trailY) ** 2
      if (now - lastTrail > minMs && dist2 > minDist2) {
        lastTrail = now; trailX = tx; trailY = ty
        spawnSparkle(tx, ty, false)
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onDown = e => {
      if (e.pointerType !== 'mouse' || !inBounds(e.clientX, e.clientY)) return
      spawnRipple(e.clientX, e.clientY)
      const burstCount = 7
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - .5) * .45
        spawnSparkle(e.clientX, e.clientY, true, angle)
      }
    }

    const onScroll = () => { if (scoped && visible && !inBounds(tx, ty)) setVisible(false) }
    const onOut = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    if (scoped) window.addEventListener('scroll', onScroll, { passive: true })
    document.documentElement.addEventListener('mouseleave', onOut)
    window.addEventListener('blur', onOut)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(idleTimer)
      host.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      if (scoped) window.removeEventListener('scroll', onScroll)
      document.documentElement.removeEventListener('mouseleave', onOut)
      window.removeEventListener('blur', onOut)
    }
  }, [enabled, bannerRef])

  if (!enabled) return null

  return (
    <div className="banner-cursor-layer" aria-hidden="true">
      {RIPPLES.map(i => <span key={i} className="bc-ripple" ref={el => { rippleRefs.current[i] = el }} />)}
      {SPARKLES.map(i => (
        <svg key={i} className="bc-sparkle" viewBox="0 0 16 16" ref={el => { sparkleRefs.current[i] = el }}>
          <path d="M8 0.5C8.9 5.2 10.8 7.1 15.5 8C10.8 8.9 8.9 10.8 8 15.5C7.1 10.8 5.2 8.9 0.5 8C5.2 7.1 7.1 5.2 8 0.5Z" fill="currentColor" />
        </svg>
      ))}
      <div className="bc-star" ref={starRef}>
        <span className="bc-ring" />
        <span className="bc-idle">
          <svg className="bc-svg" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="cursorStarGrad" x1=".1" y1=".1" x2=".9" y2=".9">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="48%" stopColor="#E6DCFB" />
                <stop offset="100%" stopColor="#C4B1ED" />
              </linearGradient>
            </defs>
            <path
              d="M12 1C13.3 7.6 16.4 10.7 23 12C16.4 13.3 13.3 16.4 12 23C10.7 16.4 7.6 13.3 1 12C7.6 10.7 10.7 7.6 12 1Z"
              fill="url(#cursorStarGrad)"
              stroke="#ffffffe6"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
          </svg>
        </span>
      </div>
    </div>
  )
}
