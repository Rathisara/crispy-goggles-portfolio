import { useEffect, useRef } from 'react'
import { me, roles } from './data'
import { PAL, bannerSvg } from './paint'
import Scramble from './intro/Scramble'
import Typewriter from './intro/Typewriter'
import BackgroundEffects from './banner/BackgroundEffects'

const L = [['P', 0, 0, 1], ['O', -6, 40, 1.35], ['R', 14, -6, 1.05], ['T', -4, -34, 1.3], ['F', 16, 12, 1], ['O', -4, 30, 1.35], ['L', 6, -4, 1], ['I', -8, -8, .95], ['O', 8, 26, 1.2]]
const splash = bannerSvg('hero-paint', { animateDrips: true })
const DOTS = Array.from({ length: 16 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 16 + (i % 2 ? .18 : -.12)
  const r = 75 + (i % 3) * 38
  return { dx: `${Math.round(Math.cos(a) * r)}px`, dy: `${Math.round(Math.sin(a) * r - 24)}px`, c: PAL[i % PAL.length] }
})

const CARD_TILT = 8
const PORTRAIT_TILT = 6
const MAG_PX = 12
const MAG_RADIUS = 230
const EASE = .14

export default function Banner({ stage = 'done', onScrambleDone }) {
  const secRef = useRef(null), paintRef = useRef(null), tiltRef = useRef(null), cardRef = useRef(null), magRefs = useRef([])

  useEffect(() => {
    const sec = secRef.current
    if (!sec || (stage !== 'reveal' && stage !== 'done')) return undefined
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
    const mqFine = matchMedia('(hover: hover) and (pointer: fine)')
    if (mqReduce.matches || !mqFine.matches) return undefined

    let box = null, centers = [], raf = 0
    const cur = { px: 0, py: 0, rx: 0, ry: 0, cx: 0, cy: 0, lx: L.map(() => 0), ly: L.map(() => 0) }
    const tgt = { px: 0, py: 0, rx: 0, ry: 0, cx: 0, cy: 0, lx: L.map(() => 0), ly: L.map(() => 0) }

    const measure = () => {
      box = sec.getBoundingClientRect()
      centers = magRefs.current.map((el, i) => {
        if (!el) return null
        const r = el.getBoundingClientRect()
        return { x: r.left + r.width / 2 - cur.lx[i], y: r.top + r.height / 2 - cur.ly[i] }
      })
    }
    const settleTimer = setTimeout(measure, 750)

    const tick = () => {
      raf = 0
      let moving = false
      const easeKey = (k, eps = .02) => {
        cur[k] += (tgt[k] - cur[k]) * EASE
        if (Math.abs(tgt[k] - cur[k]) > eps) moving = true
        else cur[k] = tgt[k]
      }
      easeKey('px', .04); easeKey('py', .04); easeKey('rx'); easeKey('ry'); easeKey('cx'); easeKey('cy')

      if (paintRef.current) paintRef.current.style.transform = `translate3d(${(cur.px * 8).toFixed(2)}px,${(cur.py * 6).toFixed(2)}px,0)`
      if (tiltRef.current) tiltRef.current.style.transform = `translate3d(${(cur.px * 16).toFixed(2)}px,${(cur.py * 10).toFixed(2)}px,0) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`
      if (cardRef.current) cardRef.current.style.transform = `rotateX(${cur.cx.toFixed(2)}deg) rotateY(${cur.cy.toFixed(2)}deg)`

      for (let i = 0; i < L.length; i++) {
        cur.lx[i] += (tgt.lx[i] - cur.lx[i]) * EASE
        cur.ly[i] += (tgt.ly[i] - cur.ly[i]) * EASE
        if (Math.abs(tgt.lx[i] - cur.lx[i]) > .05 || Math.abs(tgt.ly[i] - cur.ly[i]) > .05) moving = true
        else { cur.lx[i] = tgt.lx[i]; cur.ly[i] = tgt.ly[i] }
        const el = magRefs.current[i]
        if (el) el.style.transform = `translate3d(${(cur.lx[i] + cur.px * 12).toFixed(2)}px,${(cur.ly[i] + cur.py * 8).toFixed(2)}px,0)`
      }
      if (moving) raf = requestAnimationFrame(tick)
    }

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = e => {
      if (e.pointerType !== 'mouse' || mqReduce.matches) return
      if (!box) measure()
      if (box.width && box.height) {
        const nx = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width - .5) * 2))
        const ny = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height - .5) * 2))
        tgt.px = -nx; tgt.py = -ny
        tgt.cy = nx * CARD_TILT; tgt.cx = -ny * CARD_TILT
        if (document.body.dataset.pose === 'home') { tgt.ry = nx * PORTRAIT_TILT; tgt.rx = -ny * PORTRAIT_TILT }
        else { tgt.rx = 0; tgt.ry = 0 }
      }
      for (let i = 0; i < L.length; i++) {
        const c = centers[i]
        if (!c) continue
        const dx = e.clientX - c.x, dy = e.clientY - c.y, dist = Math.hypot(dx, dy)
        if (dist < MAG_RADIUS && dist > .5) {
          const pull = (1 - dist / MAG_RADIUS) * MAG_PX
          tgt.lx[i] = (dx / dist) * pull; tgt.ly[i] = (dy / dist) * pull
        } else { tgt.lx[i] = 0; tgt.ly[i] = 0 }
      }
      kick()
    }

    const onLeave = () => {
      tgt.px = tgt.py = tgt.rx = tgt.ry = tgt.cx = tgt.cy = 0
      tgt.lx.fill(0); tgt.ly.fill(0)
      kick()
    }
    const invalidate = () => { box = null }

    sec.addEventListener('pointerenter', measure)
    sec.addEventListener('pointermove', onMove, { passive: true })
    sec.addEventListener('pointerleave', onLeave)
    addEventListener('resize', invalidate)
    addEventListener('scroll', invalidate, { passive: true })
    return () => {
      cancelAnimationFrame(raf); clearTimeout(settleTimer)
      sec.removeEventListener('pointerenter', measure)
      sec.removeEventListener('pointermove', onMove)
      sec.removeEventListener('pointerleave', onLeave)
      removeEventListener('resize', invalidate)
      removeEventListener('scroll', invalidate)
    }
  }, [stage])

  return (
    <section className="banner" id="top" ref={secRef}>
      <BackgroundEffects stage={stage} bannerRef={secRef} />
      <div className="banner-paint" ref={paintRef} aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice">${splash}</svg>` }} />
      <Scramble letters={L} stage={stage} magRefs={magRefs} onComplete={onScrambleDone} />
      <div className="slotA">
        <div className="slotA-stage">
          <div className="slotA-float">
            <div className="slotA-tilt" ref={tiltRef}>
              <img className="slotimg" src={me.photo} alt="" />
            </div>
          </div>
        </div>
        {stage === 'reveal' && (
          <div className="land-fx" aria-hidden="true">
            <span className="land-ring" />
            {DOTS.map((d, i) => <i key={i} className="land-dot" style={{ '--dx': d.dx, '--dy': d.dy, '--dc': d.c }} />)}
          </div>
        )}
      </div>
      <div className="bcard">
        <div className="bcard-tilt" ref={cardRef}>
          <span className="bcard-badge"><i aria-hidden="true" />open to internships</span>
          <strong className="bcard-name">{me.name}</strong>
          <Typewriter phrases={roles} active={stage === 'reveal' || stage === 'done'} />
        </div>
      </div>
      <a className="hint" href="#about">Scroll down ↓</a>
    </section>
  )
}
