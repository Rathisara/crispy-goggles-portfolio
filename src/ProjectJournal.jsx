import { useEffect, useRef, useState } from 'react'
import { projects } from './data'
import ProjectArtwork from './ProjectArtwork'

const TURN_LOCK_MS = 260

const DIARY_META = [
  { cap: 'Grow with Code ♡', doodle: 'sprout' },
  { cap: 'Dreaming in ML ✦', doodle: 'sparkle' },
  { cap: 'Sketching Smart Flows', doodle: 'bulb' },
  { cap: 'Restful Nights ✨', doodle: 'moon' },
  { cap: 'Daily Tiny Wins', doodle: 'check' },
  { cap: 'Bridging Japan & India', doodle: 'globe' },
  { cap: 'Heritage Goes Digital', doodle: 'lotus' },
  { cap: 'Crafting Brand Stories', doodle: 'window' }
]

function ProjectDoodle({ kind }) {
  if (kind === 'sprout') {
    return (
      <svg viewBox="0 0 40 36" width="34" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 32V16M20 18c-6-1-10-5-10-11 6 0 10 4 10 11zm0-2c6-1 10-5 10-11-6 0-10 4-10 11z" />
        <path d="M12 32h16" />
      </svg>
    )
  }
  if (kind === 'moon') {
    return (
      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 7a11 11 0 1 0 7 19A9 9 0 0 1 23 7z" />
        <path d="M27 8l1 2.5L30.5 11.5 28 12.5 27 15l-1-2.5L23.5 11.5 26 10.5z" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (kind === 'globe') {
    return (
      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="18" cy="18" r="11" />
        <ellipse cx="18" cy="18" rx="5" ry="11" />
        <path d="M7 18h22" />
      </svg>
    )
  }
  if (kind === 'check') {
    return (
      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="10.5" strokeDasharray="3 3" />
        <path d="M13 18.5l3.5 3.5 7-7.5" />
      </svg>
    )
  }
  if (kind === 'bulb') {
    return (
      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 24h8M15 28h6M12 16a6 6 0 1 1 12 0c0 2.5-1.5 4-2 5.5H14c-.5-1.5-2-3-2-5.5z" />
      </svg>
    )
  }
  if (kind === 'lotus') {
    return (
      <svg viewBox="0 0 38 32" width="32" height="27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 6c3 5 3 11 0 16-3-5-3-11 0-16zM19 22c-6-1-10-5-11-11 5 1 9 5 11 11zm0 0c6-1 10-5 11-11-5 1-9 5-11 11z" />
        <path d="M10 25h18" />
      </svg>
    )
  }
  if (kind === 'window') {
    return (
      <svg viewBox="0 0 36 30" width="30" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="5" width="26" height="20" rx="4" />
        <path d="M5 11h26M11 8h.5M14.5 8h.5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 5c1.2 7.2 3.8 9.8 11 11-7.2 1.2-9.8 3.8-11 11-1.2-7.2-3.8-9.8-11-11 7.2-1.2 9.8-3.8 11-11z" />
    </svg>
  )
}

export default function ProjectJournal({ inView = true }) {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 720)
  const dragRef = useRef(null)
  const lockUntil = useRef(0)
  const total = projects.length

  useEffect(() => {
    const mq = matchMedia('(max-width: 720px)')
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const go = next => {
    const clamped = Math.max(0, Math.min(total - 1, next))
    if (clamped === idx) return
    const now = performance.now()
    if (now < lockUntil.current) return
    lockUntil.current = now + TURN_LOCK_MS
    setDir(clamped > idx ? 1 : -1)
    setIdx(clamped)
  }

  const onDown = e => {
    if (e.target?.closest?.('a, button')) return
    dragRef.current = { x: e.clientX, y: e.clientY }
  }
  const onUp = e => {
    if (!dragRef.current) return
    const dx = e.clientX - dragRef.current.x
    const dy = e.clientY - dragRef.current.y
    dragRef.current = null
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      go(idx + (dx < 0 ? 1 : -1))
    }
  }
  const clearDrag = () => { dragRef.current = null }

  return (
    <div
      className={`jwrap ${inView ? 'is-in' : ''}`}
      data-dir={dir}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') go(idx - 1)
        if (e.key === 'ArrowRight') go(idx + 1)
      }}
    >
      <div className="jmeta">
        <svg className="jplane" viewBox="0 0 64 34" aria-hidden="true">
          <path d="M2 27c11 4 21-1 28-8" fill="none" stroke="rgba(59,40,72,.34)" strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap="round" />
          <path d="M32 15l28-11-11 23-7-8-10-4zm9 5l19-16" fill="rgba(255,252,249,.9)" stroke="var(--color-plum)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>

        <span className="jcount" aria-live="polite">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v17H5.5A2.5 2.5 0 0 0 3 22V5.5Zm18 0A2.5 2.5 0 0 0 18.5 3H12v17h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          Page <span key={idx} className="jcount-num">{idx + 1}</span> of {total}
        </span>

        <span className="jnote-strip" aria-hidden="true">Build · Learn · Create ♡</span>
      </div>

      <div
        className="jstage"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={clearDrag}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project journal"
      >
        <div className="jdeck-decos" aria-hidden="true">
          <svg className="jdeco jdeco--tl" viewBox="0 0 24 24"><path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" /></svg>
          <svg className="jdeco jdeco--tr" viewBox="0 0 24 24"><path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" /></svg>
          <span className="jdeco-petal jdeco-petal--a" />
          <span className="jdeco-petal jdeco-petal--b" />
          <span className="jmargin-note">Turning Ideas into Impact... ♡</span>
        </div>

        <div className="jdeck-box">
          <button type="button" className="jbtn jbtn--prev" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous project page">←</button>
          <div className="jspreads">
            {projects.map((p, i) => {
              const d = i - idx
              const abs = Math.abs(d)
              const active = d === 0
              const meta = DIARY_META[i] || DIARY_META[0]
              const tx = d === 0 ? 0 : Math.sign(d) * ((compact ? 68 : 148) + abs * (compact ? 24 : 52))
              const ty = abs * (compact ? 3 : 4)
              const tz = -abs * (compact ? 60 : 92)
              const ry = d === 0 ? 0 : Math.sign(d) * (compact ? -16 : -36)
              const rz = d === 0 ? 0 : Math.sign(d) * abs * (compact ? .8 : 1.3)
              const sc = Math.max(.74, 1 - abs * .08)
              const op = abs > 3 ? 0 : Math.max(.55, 1 - abs * .16)
              return (
                <article
                  key={p.t}
                  className={`jspread ${active ? 'active' : ''}`}
                  style={{
                    '--pc': p.c,
                    zIndex: total - abs,
                    opacity: op,
                    pointerEvents: abs > 3 ? 'none' : undefined,
                    transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`
                  }}
                  aria-hidden={!active}
                  onClick={!active ? () => go(i) : undefined}
                >
                  <div className="jbook">
                    <div className="jcover-tab" aria-hidden="true" />
                    <div className="jpages">
                      <div className="jspine" aria-hidden="true" />

                      <div className="jpage jpage--left">
                        <svg className="jclip" viewBox="0 0 28 54" aria-hidden="true">
                          <path d="M8 18V11a6 6 0 0 1 12 0v26a8 8 0 0 1-16 0V15a4 4 0 0 1 8 0v20" fill="none" stroke="#85789d" strokeWidth="2.4" strokeLinecap="round" />
                        </svg>

                        <div className="jpolaroid">
                          <span className="jwashi" aria-hidden="true" />
                          <div className="jphoto">
                            <ProjectArtwork type={p.art} />
                            <span className="num">{i + 1}</span>
                          </div>
                          <p className="jpolaroid-cap">{meta.cap}</p>
                        </div>

                        <div className="jleft-doodles" aria-hidden="true">
                          <svg className="jcam" viewBox="0 0 36 28">
                            <rect x="3" y="7" width="30" height="18" rx="5" fill="#EBE2FA" stroke="var(--color-plum)" strokeWidth="1.7" />
                            <path d="M12 7l2-3h8l2 3" fill="#E0D2F7" stroke="var(--color-plum)" strokeWidth="1.7" strokeLinejoin="round" />
                            <circle cx="18" cy="16" r="5" fill="#FFFDF7" stroke="var(--color-plum)" strokeWidth="1.7" />
                            <circle cx="27" cy="12" r="1.4" fill="var(--color-pink)" />
                          </svg>
                          <svg className="jflower-doodle" viewBox="0 0 24 24">
                            <circle cx="12" cy="7" r="2.7" fill="none" stroke="var(--color-lavender)" strokeWidth="1.5" />
                            <circle cx="17" cy="10.5" r="2.7" fill="none" stroke="var(--color-lavender)" strokeWidth="1.5" />
                            <circle cx="15" cy="16" r="2.7" fill="none" stroke="var(--color-lavender)" strokeWidth="1.5" />
                            <circle cx="9" cy="16" r="2.7" fill="none" stroke="var(--color-lavender)" strokeWidth="1.5" />
                            <circle cx="7" cy="10.5" r="2.7" fill="none" stroke="var(--color-lavender)" strokeWidth="1.5" />
                            <circle cx="12" cy="12" r="2" fill="var(--color-yellow)" />
                          </svg>
                        </div>

                        <p className="jcaption">
                          <span>{p.category}</span>
                          <em>{p.status}</em>
                        </p>
                      </div>

                      <div className="jpage jpage--right">
                        <div className="jpage-top">
                          <span className="jtag">{p.category}</span>
                          <span className="jfolio">{String(i + 1).padStart(2, '0')}</span>
                        </div>
                        <div className="jtitle-row">
                          <h3>{p.t}</h3>
                          <span className="jtitle-burst" aria-hidden="true" />
                        </div>
                        <p className="jrole">{p.s}</p>
                        <ul className="jnotes">
                          {p.highlights.map((h, hIdx) => <li key={h} style={{ '--hi': hIdx }}>{h}</li>)}
                        </ul>
                        <div className="chips jchips">
                          {p.k.map((k, kIdx) => <span key={k} style={{ '--ci': kIdx }}>{k}</span>)}
                        </div>
                        <div className="jright-bottom">
                          {(p.code || p.live) && (
                            <div className="jactions">
                              {p.code && (
                                <a className="btn jstamp" href={p.code} target="_blank" rel="noreferrer" tabIndex={active ? 0 : -1}>
                                  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                                    <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 8 0Z" />
                                  </svg>
                                  Code <span className="btn-ic" aria-hidden="true">↗</span>
                                </a>
                              )}
                              {p.live && <a className={`btn ${p.code ? 'g' : ''}`} href={p.live} target="_blank" rel="noreferrer" tabIndex={active ? 0 : -1}>Visit site <span className="btn-ic" aria-hidden="true">↗</span></a>}
                            </div>
                          )}
                          <span className="jdoodle-subject" aria-hidden="true">
                            <ProjectDoodle kind={meta.doodle} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <button type="button" className="jbtn jbtn--next" onClick={() => go(idx + 1)} disabled={idx === total - 1} aria-label="Next project page">→</button>
        </div>
        <div className="jbar" role="group" aria-label="Journal page indicator">
          <div className="jdots" aria-hidden="true">{projects.map((p, i) => <i key={p.t} className={i === idx ? 'on' : ''} />)}</div>
        </div>
      </div>
    </div>
  )
}
