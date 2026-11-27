import { useEffect, useRef, useState } from 'react'
import { me, nav, story, facts, skills, learning, work, codingProfiles, projects, links, contactPlaceholders, templates } from './data'
import { bannerSvg, scatterSvg } from './paint'

const Head = ({ n, t, s }) => <div className="head rv"><small>{n} / {t}</small><h2>{t}</h2><p>{s}</p></div>
const Chips = ({ a }) => <div className="chips">{a.map(x => <span key={x}>{x}</span>)}</div>
const contactPaint = bannerSvg('contact-paint')
const footerPaint = bannerSvg('footer-paint')
const PaintLayer = ({ className, artwork }) => <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: artwork }} />

function ProjectArtwork({ type }) {
  return (
    <svg className={`project-art project-art--${type}`} viewBox="0 0 220 170" aria-hidden="true">
      {type === 'farming' && (
        <>
          <rect x="26" y="18" width="168" height="132" rx="24" fill="#fff" />
          <circle cx="166" cy="40" r="13" fill="#FFE08A" />
          <path d="M110 118V70" stroke="#397C55" strokeWidth="7" strokeLinecap="round" />
          <path d="M108 83C82 81 72 65 75 53C91 53 106 62 108 83Z" fill="#8BCB83" />
          <path d="M112 70C113 48 129 38 145 41C145 57 133 69 112 70Z" fill="#61AE77" />
          <path d="M110 96C126 79 143 82 150 94C142 107 127 111 110 102" fill="#A4D78A" />
          <path d="M84 120H136L129 139H91L84 120Z" fill="#D98165" />
          <path d="M76 120H144" stroke="#B86752" strokeWidth="6" strokeLinecap="round" />
          <circle cx="55" cy="47" r="4" fill="#8BCB83" />
          <circle cx="169" cy="91" r="4" fill="#8BCB83" />
        </>
      )}
      {type === 'accessibility' && (
        <>
          <rect x="25" y="22" width="170" height="126" rx="24" fill="#fff" />
          <path d="M53 52C53 42 61 34 71 34H131C141 34 149 42 149 52V76C149 86 141 94 131 94H92L72 110V94C61 94 53 86 53 76V52Z" fill="#E9DFF7" />
          <path d="M70 64H75M88 64H93M106 64H111" stroke="#7F6FC4" strokeWidth="7" strokeLinecap="round" />
          <path d="M122 59V69M132 53V75M142 61V67" stroke="#7F6FC4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="157" cy="111" r="22" fill="#F6C8DD" />
          <path d="M155 121V101M155 107C148 96 140 100 143 106L152 120M155 108C162 99 170 103 166 109L159 121" stroke="#7A4E80" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 119L55 124L64 113" stroke="#89B987" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'web' && (
        <>
          <rect x="24" y="22" width="172" height="126" rx="20" fill="#fff" />
          <path d="M24 45H196" stroke="#E8E4EC" strokeWidth="3" />
          <circle cx="42" cy="34" r="4" fill="#E98D87" />
          <circle cx="56" cy="34" r="4" fill="#F0C76D" />
          <circle cx="70" cy="34" r="4" fill="#82B88C" />
          <rect x="40" y="59" width="42" height="74" rx="8" fill="#EAF2E8" />
          <rect x="94" y="59" width="82" height="12" rx="6" fill="#D9D4E1" />
          <rect x="94" y="80" width="54" height="7" rx="3.5" fill="#E5E1E9" />
          <path d="M96 120L116 103L132 112L157 89" stroke="#679F75" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="157" cy="89" r="5" fill="#679F75" />
        </>
      )}
      {type === 'agentic' && (
        <>
          <rect x="26" y="18" width="168" height="132" rx="24" fill="#fff" />
          <path d="M110 84L67 51M110 84L158 50M110 84L66 119M110 84L160 119" stroke="#C9B3D9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="65" cy="49" r="14" fill="#D9F0D8" />
          <circle cx="160" cy="49" r="14" fill="#FFE7A8" />
          <circle cx="64" cy="121" r="14" fill="#DDE8FF" />
          <circle cx="162" cy="121" r="14" fill="#F8D8E9" />
          <rect x="80" y="57" width="60" height="54" rx="18" fill="#7F6FC4" />
          <path d="M110 68L114 79L126 83L114 87L110 99L106 87L94 83L106 79L110 68Z" fill="#FFE08A" />
          <circle cx="65" cy="49" r="5" fill="#69A876" />
          <path d="M155 49H165M160 44V54" stroke="#CE9D36" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 121L63 126L71 116" stroke="#708CC8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="121" r="5" fill="#CF78A5" />
        </>
      )}
      {type === 'upcoming' && (
        <>
          <circle cx="110" cy="84" r="55" fill="#fff" />
          <path d="M110 43L121 72L151 83L121 94L110 124L99 94L69 83L99 72L110 43Z" fill="#F4C968" />
          <path d="M163 43V61M154 52H172M57 105V119M50 112H64" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="160" cy="117" r="5" fill="#fff" />
        </>
      )}
    </svg>
  )
}

export function Scatter() {
  const [d, setD] = useState({ w: 1200, h: 4000 })
  useEffect(() => { const el = document.getElementById('wrap'), f = () => setD({ w: el.offsetWidth, h: el.offsetHeight }); f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect() }, [])
  return <svg className="sp" viewBox={`0 0 ${d.w} ${d.h}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: scatterSvg(d.w, d.h) }} />
}

export function About() {
  return (
    <section className="sec about" id="about">
      <div className="lan" aria-hidden="true"><i className="rib" /><div className="card"><div className="slotB"><img className="slotimg" src={me.photo} alt="" /></div></div></div>
      <div className="rv"><small>02 / About me</small><h2>Hi, I’m <em>{me.first}</em></h2>
        <p className="bio">I’m an IT student who builds web, mobile and AI-powered apps. I like turning real problems — farms, accessibility, small businesses — into products that feel simple to use.</p>
        <div className="beats">{story.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
        <Chips a={facts} />
        <div className="edu"><b>B.Tech Information Technology</b><span>RMK Engineering College · 2024 – 2028</span></div></div>
    </section>)
}

export const Skills = () => (
  <section className="sec" id="skills"><Head n="03" t="Skills" s="The tools I reach for." />
    <div className="skills">{skills.map(([g, i]) => <div className="sc2 rv" key={g}><h3>{g}</h3><Chips a={i} /></div>)}</div>
    <p className="learn rv">Currently learning: {learning.map(l => <b key={l}>{l}</b>)}</p></section>)

export const Experience = () => (
  <section className="sec" id="experience"><Head n="04" t="Experience" s="Where I’ve been learning on the job." />
    <div className="experience-layout">
      <ol className="tl">{work.map(w => <li className="rv" key={w.org}><i className="dot" /><small>{w.when}</small><h3>{w.role}</h3><em>{w.org}</em><ul>{w.pts.map(p => <li key={p}>{p}</li>)}</ul></li>)}</ol>
      <aside className="coding-profiles rv" aria-labelledby="coding-profiles-title">
        <h3 id="coding-profiles-title">Coding profiles</h3>
        {codingProfiles.map(profile => <a className="coding-profile" href={profile.href} key={profile.name} target="_blank" rel="noreferrer">
          <span className="coding-profile__mark" aria-hidden="true">&lt;/&gt;</span>
          <span className="coding-profile__details"><strong>{profile.name}</strong><small>{profile.username}</small></span>
          <span className="coding-profile__arrow" aria-hidden="true">↗</span>
        </a>)}
      </aside>
    </div>
  </section>)

export function Projects() {
  const [sel, setSel] = useState(null), back = useRef(), x = useRef()
  const shut = () => { setSel(null); back.current?.focus() }
  useEffect(() => { if (!sel) return; x.current?.focus(); const k = e => e.key === 'Escape' && shut(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [sel])
  return (
    <section className="sec" id="projects"><Head n="05" t="Projects" s="Things I’ve built. Tap one for details." />
      <div className="panels">{projects.map((p, i) => (
        <button key={i} className="panel rv" style={{ '--pc': p.c }} disabled={p.soon} onClick={e => { back.current = e.currentTarget; setSel(p) }}>
          <div className="tile"><ProjectArtwork type={p.art} /><span className="num">{i + 1}</span></div>
          <small><strong>{p.t}</strong>{p.s}</small></button>))}</div>
      {sel && <div className="modal" onClick={shut}><div className="mbox" role="dialog" aria-modal="true" aria-label={sel.t} onClick={e => e.stopPropagation()}>
        <button ref={x} className="mx" onClick={shut} aria-label="Close">×</button>
        <h3>{sel.t}</h3><em>{sel.s}</em><p>{sel.d}</p><Chips a={sel.k} />
        <div className="row">{sel.code && <a className="btn" href={sel.code} target="_blank" rel="noreferrer">Code</a>}{sel.live && <a className="btn g" href={sel.live} target="_blank" rel="noreferrer">Live demo</a>}</div></div></div>}
    </section>)
}

export function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' }), [er, setEr] = useState({}), [ok, setOk] = useState(false), [msg, setMsg] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const tpl = ([s, b]) => setF({ ...f, subject: s, message: b.replace('{name}', f.name || '[your name]') })
  const toast = m => { setMsg(m); setTimeout(() => setMsg(''), 2400) }
  const copy = async () => { try { await navigator.clipboard.writeText(me.email) } catch { } toast('Email copied!') }
  const send = e => {
    e.preventDefault(); const v = {}
    if (!f.name.trim()) v.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) v.email = 'Enter a valid email'
    if (f.message.trim().length < 10) v.message = 'Write at least 10 characters'
    setEr(v); if (Object.keys(v).length) return
    // Formspree later: fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: JSON.stringify(f) })
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`
    setOk(true)
  }
  return (
    <section className="sec" id="contact"><PaintLayer className="contact-paint" artwork={contactPaint} /><Head n="06" t="Contact" s="Let’s build something." />
      <div className="contact">
        <div className="rv"><span className="open"><i />Currently open to internships</span>
          <p className="mail">{me.email}</p>
          <div className="row"><button className="btn" onClick={copy}>Copy email</button><a className="btn g" href={links.github} target="_blank" rel="noreferrer">GitHub</a><a className="btn g" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
          <p className="loc">📍 {links.place}</p>
          <div className="contact-portrait-wrap">
            <svg className="contact-thought" viewBox="0 0 220 145" role="img" aria-label="Thought bubble saying Bye!!">
              <path d="M48 102C29 102 16 89 16 72C16 55 29 42 46 41C51 23 67 11 86 11C101 11 114 18 121 31C127 27 134 25 141 25C161 25 176 39 178 58C194 59 205 70 205 84C205 95 195 102 181 102H48Z" fill="var(--panel)" stroke="var(--lav)" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="45" cy="119" r="8" fill="var(--panel)" stroke="var(--lav)" strokeWidth="3" />
              <circle cx="28" cy="137" r="4" fill="var(--panel)" stroke="var(--lav)" strokeWidth="3" />
              <text x="110" y="77" textAnchor="middle" fill="var(--ink)" fontFamily="DM Sans, sans-serif" fontSize="25" fontWeight="800">Bye!!</text>
            </svg>
            <img className="contact-portrait" src={me.photo} alt={`Portrait of ${me.name}`} />
          </div>
        </div>
        <form className="form rv" onSubmit={send} noValidate>
          <div className="chips tp" role="group" aria-label="Message templates">{templates.map(t => <button type="button" key={t[0]} onClick={() => tpl(t)}>{t[0]}</button>)}</div>
          <label>Name<input value={f.name} onChange={set('name')} autoComplete="name" placeholder={contactPlaceholders.name} /><em className="er">{er.name}</em></label>
          <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder={contactPlaceholders.email} /><em className="er">{er.email}</em></label>
          <label>Subject<input value={f.subject} onChange={set('subject')} placeholder={contactPlaceholders.subject} /></label>
          <label>Message<textarea rows="5" value={f.message} onChange={set('message')} placeholder={contactPlaceholders.message} /><em className="er">{er.message}</em></label>
          <button className="btn" type="submit">Send message</button>
          {ok && <p className="okmsg" role="status">Your email app should open with the message ready to send. 🌸</p>}
        </form></div>
      <div className={`toast ${msg ? 'on' : ''}`} role="status">{msg}</div></section>)
}

export const Footer = () => (
  <footer id="end"><PaintLayer className="footer-paint" artwork={footerPaint} /><p className="tagline">You don't have to prove yourself, just improve.</p>
    <nav>{nav.map(([id, l]) => <a key={id} href={'#' + id}>{l}</a>)}</nav>
    <p>© {new Date().getFullYear()} {me.name}</p></footer>)
