import './canvas.css'

const BLOBS = [
  { id: 'lav', top: '2%', left: '1%' },
  { id: 'mint', top: '20%', right: '0%' },
  { id: 'pink', top: '42%', left: '-1%' },
  { id: 'peach', top: '62%', right: '1%' },
  { id: 'blue', top: '81%', left: '2%' }
]

const DECOS = [
  { kind: 'star', tone: 'lav', side: 'left', x: '2.8%', y: '4.5%', dur: '11s', del: '-2s', rot: '18deg', sz: 24 },
  { kind: 'sakura', tone: 'pink', side: 'right', x: '3.2%', y: '8.5%', dur: '13s', del: '-5s', rot: '26deg', sz: 22 },
  { kind: 'code', text: '{ }', tone: 'mint', side: 'right', x: '2.6%', y: '16.5%', dur: '14s', del: '-3s', rot: '-8deg' },
  { kind: 'flower', tone: 'lav', side: 'left', x: '3.0%', y: '23%', dur: '12s', del: '-8s', rot: '20deg', sz: 24 },
  { kind: 'squiggle', tone: 'blue', side: 'right', x: '3.0%', y: '30.5%', dur: '15s', del: '-4s', rot: '-12deg', sz: 34 },
  { kind: 'heart', tone: 'pink', side: 'left', x: '2.6%', y: '38%', dur: '11s', del: '-6s', rot: '14deg', sz: 20 },
  { kind: 'code', text: '</>', tone: 'lav', side: 'right', x: '2.6%', y: '46%', dur: '13.5s', del: '-7s', rot: '9deg' },
  { kind: 'sakura', tone: 'pink', side: 'left', x: '3.4%', y: '53.5%', dur: '14.5s', del: '-1.5s', rot: '-26deg', sz: 22 },
  { kind: 'star', tone: 'yellow', side: 'right', x: '3.2%', y: '61%', dur: '12s', del: '-6.5s', rot: '22deg', sz: 24 },
  { kind: 'loop', tone: 'peach', side: 'left', x: '2.8%', y: '68%', dur: '16s', del: '-10s', rot: '-14deg', sz: 30 },
  { kind: 'flower', tone: 'pink', side: 'right', x: '2.8%', y: '75%', dur: '13s', del: '-4.5s', rot: '-18deg', sz: 24 },
  { kind: 'code', text: '=>', tone: 'blue', side: 'left', x: '2.8%', y: '83%', dur: '14s', del: '-9s', rot: '8deg' },
  { kind: 'heart', tone: 'lav', side: 'right', x: '3.4%', y: '89%', dur: '11.5s', del: '-5.5s', rot: '-14deg', sz: 20 },
  { kind: 'star', tone: 'mint', side: 'left', x: '1.8%', y: '96.8%', dur: '12.5s', del: '-3.5s', rot: '20deg', sz: 22 },
  { kind: 'squiggle', tone: 'pink', side: 'right', x: '3.0%', y: '96.5%', dur: '14s', del: '-7.5s', rot: '10deg', sz: 32 }
]

function DecoMark({ item }) {
  const s = item.sz || 22
  if (item.kind === 'code') return <span>{item.text}</span>
  if (item.kind === 'star') {
    return (
      <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor">
        <path d="M12 2C12.9 8.5 15.5 11.1 22 12C15.5 12.9 12.9 15.5 12 22C11.1 15.5 8.5 12.9 2 12C8.5 11.1 11.1 8.5 12 2Z" />
      </svg>
    )
  }
  if (item.kind === 'heart') {
    return (
      <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor" fillOpacity=".35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20s-7-4.7-7-10.2C5 7 7.1 5 9.5 5c1.4 0 2.1.8 2.5 1.7.4-.9 1.1-1.7 2.5-1.7C16.9 5 19 7 19 9.8 19 15.3 12 20 12 20z" />
      </svg>
    )
  }
  if (item.kind === 'sakura') {
    return (
      <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor">
        <path d="M12 3c3.8 3.1 6.2 7.4 4.1 12.8-.9 2.2-2.6 4.1-4.1 5.2-1.5-1.1-3.2-3-4.1-5.2C5.8 10.4 8.2 6.1 12 3zm0 2.5c-.6 1.5-1.2 2.4-1.2 2.4s.6-.3 1.2-.3 1.2.3 1.2.3-.6-.9-1.2-2.4z" />
      </svg>
    )
  }
  if (item.kind === 'flower') {
    return (
      <svg viewBox="0 0 24 24" width={s} height={s}>
        <g fill="currentColor">
          <circle cx="12" cy="6.2" r="3.1" />
          <circle cx="17.5" cy="10.2" r="3.1" />
          <circle cx="15.4" cy="16.6" r="3.1" />
          <circle cx="8.6" cy="16.6" r="3.1" />
          <circle cx="6.5" cy="10.2" r="3.1" />
        </g>
        <circle cx="12" cy="12" r="2.8" fill="var(--color-yellow)" />
      </svg>
    )
  }
  if (item.kind === 'squiggle') {
    return (
      <svg viewBox="0 0 36 16" width={s} height={Math.round(s * 0.48)} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M2 9c4-6 8-6 11 0s7 6 11 0 6-6 10 0" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 28 24" width={s} height={Math.round(s * 0.85)} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
      <path d="M3 18c5-12 16-14 14-6-1.5 6-8 4-6-2 2-6 10-7 14 2" />
    </svg>
  )
}

export default function PastelCanvas() {
  return (
    <div className="pastel-canvas" aria-hidden="true">
      <div className="canvas-paper" />
      <div className="canvas-blobs">
        {BLOBS.map(b => (
          <div
            key={b.id}
            className={`canvas-blob canvas-blob--${b.id}`}
            style={{ top: b.top, left: b.left, right: b.right }}
          />
        ))}
      </div>
      <div className="canvas-light" />
      <div className="canvas-decos">
        {DECOS.map((d, i) => (
          <span
            key={i}
            className={`canvas-deco canvas-deco--${d.kind} tone-${d.tone}`}
            style={{
              top: d.y,
              [d.side]: d.x,
              '--cdur': d.dur,
              '--cdel': d.del,
              '--crot': d.rot
            }}
          >
            <DecoMark item={d} />
          </span>
        ))}
      </div>
    </div>
  )
}
