import { useEffect, useRef } from 'react'
import { PAL } from '../paint'

const BLOBS = [
  { id: 'lav', pos: { left: '-6%', top: '6%' }, depth: 14 },
  { id: 'pink', pos: { right: '-4%', top: '12%' }, depth: -12 },
  { id: 'peach', pos: { left: '10%', bottom: '8%' }, depth: 10 },
  { id: 'blue', pos: { right: '8%', bottom: '12%' }, depth: -15 }
]

const DOODLES = [
  { kind: 'star', label: '✦', left: '6%', top: '18%', dur: '11s', delay: '0s', r: '18deg' },
  { kind: 'code', label: '{ }', left: '9%', top: '44%', dur: '13s', delay: '-3s', r: '-12deg' },
  { kind: 'heart', label: '♥', left: '5%', top: '67%', dur: '10s', delay: '-5s', r: '14deg' },
  { kind: 'sakura', label: '', left: '16%', top: '28%', dur: '14s', delay: '-2s', r: '40deg' },
  { kind: 'note', label: '♪', right: '7%', top: '20%', dur: '12s', delay: '-1s', r: '-16deg' },
  { kind: 'code', label: '</>', right: '9%', top: '46%', dur: '15s', delay: '-6s', r: '12deg' },
  { kind: 'flower', label: '✿', right: '6%', top: '68%', dur: '11.5s', delay: '-4s', r: '-20deg' },
  { kind: 'sakura', label: '', right: '17%', top: '30%', dur: '13.5s', delay: '-7s', r: '-35deg' },
  { kind: 'star', label: '✦', left: '22%', top: '14%', dur: '12.5s', delay: '-4.5s', r: '22deg' },
  { kind: 'code', label: '*', right: '21%', top: '15%', dur: '10.5s', delay: '-2.5s', r: '30deg' },
  { kind: 'flower', label: '✿', left: '18%', bottom: '20%', dur: '14.5s', delay: '-8s', r: '15deg' },
  { kind: 'note', label: '♫', right: '18%', bottom: '22%', dur: '12.5s', delay: '-3.5s', r: '-14deg' }
]

const DROPLETS = [
  { left: '11%', top: '19%', c: PAL[1], delay: '1.2s', dur: '6.5s' },
  { left: '28%', top: '22%', c: PAL[2], delay: '3.4s', dur: '7.2s' },
  { left: '52%', top: '17%', c: PAL[3], delay: '2.1s', dur: '6.8s' },
  { left: '74%', top: '21%', c: PAL[5], delay: '4.6s', dur: '7.4s' },
  { left: '89%', top: '18%', c: PAL[6], delay: '0.8s', dur: '6.9s' }
]

export default function BackgroundEffects({ stage, bannerRef }) {
  const blobRefs = useRef([])
  const glowRef = useRef(null)

  useEffect(() => {
    const banner = bannerRef.current
    if (!banner || (stage !== 'reveal' && stage !== 'done')) return undefined
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
    const mqFine = matchMedia('(hover: hover) and (pointer: fine)')
    if (mqReduce.matches || !mqFine.matches) return undefined

    let box = null, raf = 0, inside = false
    const cur = { nx: 0, ny: 0, gx: 50, gy: 45, op: 0 }
    const tgt = { nx: 0, ny: 0, gx: 50, gy: 45, op: 0 }

    const measure = () => { box = banner.getBoundingClientRect() }

    const tick = () => {
      raf = 0
      const ease = .08
      cur.nx += (tgt.nx - cur.nx) * ease
      cur.ny += (tgt.ny - cur.ny) * ease
      cur.gx += (tgt.gx - cur.gx) * .11
      cur.gy += (tgt.gy - cur.gy) * .11
      cur.op += (tgt.op - cur.op) * .1

      const scale = window.innerWidth <= 1024 ? .55 : 1
      blobRefs.current.forEach((el, i) => {
        if (!el) return
        const d = BLOBS[i].depth * scale
        el.style.transform = `translate3d(${(cur.nx * d).toFixed(2)}px, ${(cur.ny * d).toFixed(2)}px, 0)`
      })

      if (glowRef.current) {
        glowRef.current.style.opacity = cur.op.toFixed(3)
        glowRef.current.style.transform = `translate3d(${cur.gx.toFixed(1)}px, ${cur.gy.toFixed(1)}px, 0) translate(-50%, -50%)`
      }

      const moving =
        Math.abs(tgt.nx - cur.nx) > .003 ||
        Math.abs(tgt.ny - cur.ny) > .003 ||
        Math.abs(tgt.gx - cur.gx) > .4 ||
        Math.abs(tgt.gy - cur.gy) > .4 ||
        Math.abs(tgt.op - cur.op) > .01
      if (moving || inside) raf = requestAnimationFrame(tick)
    }

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = e => {
      if (e.pointerType !== 'mouse' || mqReduce.matches) return
      if (!box) measure()
      if (!box.width || !box.height) return
      inside = true
      tgt.nx = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width - .5) * 2))
      tgt.ny = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height - .5) * 2))
      tgt.gx = e.clientX - box.left
      tgt.gy = e.clientY - box.top
      tgt.op = .75
      kick()
    }

    const onLeave = () => {
      inside = false
      tgt.nx = 0; tgt.ny = 0; tgt.op = 0
      kick()
    }
    const invalidate = () => { box = null }

    banner.addEventListener('pointerenter', measure)
    banner.addEventListener('pointermove', onMove, { passive: true })
    banner.addEventListener('pointerleave', onLeave)
    addEventListener('resize', invalidate)
    addEventListener('scroll', invalidate, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      banner.removeEventListener('pointerenter', measure)
      banner.removeEventListener('pointermove', onMove)
      banner.removeEventListener('pointerleave', onLeave)
      removeEventListener('resize', invalidate)
      removeEventListener('scroll', invalidate)
    }
  }, [stage, bannerRef])

  return (
    <div className="banner-bg-fx" aria-hidden="true">
      <div className="bg-blobs">
        {BLOBS.map((b, i) => (
          <div key={b.id} className="bg-blob-wrap" style={b.pos} ref={el => { blobRefs.current[i] = el }}>
            <div className={`bg-blob bg-blob--${b.id}`} />
          </div>
        ))}
      </div>

      <div className="bg-holo" />
      <div className="bg-pointer-glow" ref={glowRef} />

      <div className="bg-droplets">
        {DROPLETS.map((d, i) => (
          <span key={i} className="bg-droplet" style={{ left: d.left, top: d.top, '--dc': d.c, '--dd': d.delay, '--dt': d.dur }} />
        ))}
      </div>

      <div className="bg-doodles">
        {DOODLES.map((d, i) => (
          <span
            key={i}
            className={`bg-doodle bg-doodle--${d.kind}`}
            style={{ left: d.left, right: d.right, top: d.top, bottom: d.bottom, '--dur': d.dur, '--del': d.delay, '--rot': d.r }}
          >
            {d.label}
          </span>
        ))}
      </div>
    </div>
  )
}
