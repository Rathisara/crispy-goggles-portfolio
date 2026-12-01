import { useEffect, useRef, useState } from 'react'
import { me, nav } from './data'
import Icons from './Icons'
import Banner from './Banner'
import { useIntro } from './intro/useIntro'
import { useFlight } from './useFlight'
import { About, Skills, Experience, Projects, Contact, Footer } from './sections'
import PastelCanvas from './PastelCanvas'
import BannerCursor from './banner/BannerCursor'

export default function App() {
  const fly = useRef(), bar = useRef()
  const [sc, setSc] = useState(false), [cur, setCur] = useState(0), [open, setOpen] = useState(false)
  const { stage, canSkip, skip, onScrambleDone } = useIntro()
  useFlight(fly, bar)

  useEffect(() => {
    let raf = 0
    const on = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; setSc(scrollY > 60); let c = 0; nav.forEach(([id], i) => { if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .4) c = i }); setCur(c) }) }
    on(); addEventListener('scroll', on, { passive: true })
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target) } }), { threshold: .12 })
    document.querySelectorAll('.rv').forEach(x => rv.observe(x))
    return () => { removeEventListener('scroll', on); rv.disconnect() }
  }, [])

  return (
    <>
      {canSkip && stage !== 'done' && (
        <button type="button" className="intro-skip" onClick={skip}>Skip intro →</button>
      )}
      <div className="bar" aria-hidden="true"><i ref={bar} /></div>
      <header className={`nav ${sc ? 'sc' : ''}`}>
        <a className="logo" href="#top" aria-label="Home"><img src="./favicon/favicon-96x96.png" alt="" /></a>
        <nav className={`links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>{nav.map(([id, l], i) => <a key={id} href={'#' + id} className={cur === i ? 'on' : ''}>{l}</a>)}</nav>
        <a className="pill" href="#contact">Let’s talk</a>
        <Icons />
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </header>
      <Banner stage={stage} onScrambleDone={onScrambleDone} />
      <div id="wrap"><PastelCanvas /><About /><Skills /><Experience /><Projects /><Contact /></div>
      <Footer />
      <img ref={fly} id="fly" src={me.photo} alt="Portrait of Rathisri" />
      <BannerCursor active={stage === 'reveal' || stage === 'done'} />
    </>
  )
}
