import { useEffect, useRef } from 'react'
import { PAL } from './paint'

const MAX_PARTICLES = 60
const TRAIL_LIFE = 950
const BURST_LIFE = 1050
const listeners = new Set()

export function emitBurst(x, y, { count = 10, colors = PAL, speed = 2.6, minR = 3, maxR = 7, life = BURST_LIFE } = {}) {
  listeners.forEach(fn => fn({ x, y, count, colors, speed, minR, maxR, life }))
}

export default function PaintCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (mqReduce.matches) return

    const mqFine = matchMedia('(hover: hover) and (pointer: fine)')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const particles = []
    let w = 0, h = 0, dpr = 1, raf = 0, lastX = -999, lastY = -999, lastMove = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const push = p => {
      if (particles.length >= MAX_PARTICLES) particles.shift()
      particles.push(p)
      if (!raf && !document.hidden) raf = requestAnimationFrame(tick)
    }

    const spawnBurst = ({ x, y, count = 10, colors = PAL, speed = 2.6, minR = 3, maxR = 7, life = BURST_LIFE }) => {
      if (mqReduce.matches || document.hidden) return
      const now = performance.now()
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - .5) * .6
        const v = speed * (.45 + Math.random() * .95)
        push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - .4,
          r: minR + Math.random() * (maxR - minR),
          color: colors[(Math.random() * colors.length) | 0],
          born: now,
          life: life * (.85 + Math.random() * .3),
          grow: .55
        })
      }
    }

    const tick = now => {
      raf = 0
      if (document.hidden) return
      ctx.clearRect(0, 0, w, h)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        const t = (now - p.born) / p.life
        if (t >= 1) { particles.splice(i, 1); continue }
        p.x += p.vx
        p.y += p.vy
        p.vx *= .95
        p.vy = p.vy * .95 + .03
        ctx.globalAlpha = 1 - t * t
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (1 + t * p.grow), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      if (particles.length) raf = requestAnimationFrame(tick)
    }

    const onMove = e => {
      if (!mqFine.matches || e.pointerType !== 'mouse' || mqReduce.matches) return
      const now = performance.now()
      const dx = e.clientX - lastX, dy = e.clientY - lastY
      if (now - lastMove < 24 || dx * dx + dy * dy < 64) return
      lastX = e.clientX; lastY = e.clientY; lastMove = now
      push({
        x: e.clientX + (Math.random() - .5) * 6,
        y: e.clientY + (Math.random() - .5) * 6,
        vx: (Math.random() - .5) * .35,
        vy: .15 + Math.random() * .25,
        r: 3 + Math.random() * 3.2,
        color: PAL[(Math.random() * PAL.length) | 0],
        born: now,
        life: TRAIL_LIFE,
        grow: .35
      })
    }

    const onDown = e => {
      if (!mqFine.matches || e.pointerType !== 'mouse') return
      spawnBurst({ x: e.clientX, y: e.clientY, count: 12, speed: 3.1, minR: 3.5, maxR: 8.5 })
    }

    const onVis = () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0 }
      else if (!document.hidden && particles.length && !raf) raf = requestAnimationFrame(tick)
    }

    resize()
    listeners.add(spawnBurst)
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('visibilitychange', onVis)

    return () => {
      listeners.delete(spawnBurst)
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="paint-canvas" aria-hidden="true" />
}
