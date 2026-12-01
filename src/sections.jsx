import { useEffect, useRef, useState } from 'react'
import { me, nav, story, facts, skills, learning, work, codingProfiles, links, contactPlaceholders, templates } from './data'
import ProjectJournal from './ProjectJournal'

const Head = ({ t, s }) => <div className="head rv"><h2>{t}</h2><p>{s}</p></div>
const Chips = ({ a }) => <div className="chips">{a.map((x, i) => <span key={x} style={{ '--ci': i }}>{x}</span>)}</div>

const ME_SPARKLES = [
  { l: '8%', t: '18%', c: 'var(--color-lavender)', d: '0.8s' },
  { l: '88%', t: '14%', c: 'var(--color-pink)', d: '2.1s' },
  { l: '86%', t: '66%', c: 'var(--color-yellow)', d: '1.4s' }
]

export function About() {
  return (
    <section className="sec about" id="about">
      <div className="lan" aria-hidden="true"><i className="rib" /><div className="card"><div className="slotB"><img className="slotimg" src={me.cardPhoto} alt="" /></div></div></div>
      <div className="rv"><h2>Hi, I’m <em>{me.first}</em></h2>
        <p className="bio">I’m an IT student who builds web, mobile and AI-powered apps. I like turning real problems — farms, accessibility, small businesses — into products that feel simple to use.</p>
        <div className="beats">{story.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
        <Chips a={facts} />
        <div className="edu"><b>B.Tech Information Technology</b><span>RMK Engineering College · 2024 – 2028</span></div></div>
    </section>)
}

export function Skills() {
  const secRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = secRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return undefined }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setInView(true)
        io.disconnect()
      }
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`sec ${inView ? 'is-in' : ''}`} id="skills" ref={secRef}>
      <div className="head skills-head">
        <h2 aria-label="Skills">
          {'Skills'.split('').map((ch, i) => (
            <span key={i} className="sk-hchar" aria-hidden="true" style={{ '--hi': i }}>{ch}</span>
          ))}
        </h2>
        <svg className="skills-underline" viewBox="0 0 180 12" aria-hidden="true">
          <defs>
            <linearGradient id="skillsUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-lavender)" />
              <stop offset="52%" stopColor="var(--color-pink)" />
              <stop offset="100%" stopColor="var(--color-mint)" />
            </linearGradient>
          </defs>
          <path d="M4 8c42-6 112-6 172-1" />
        </svg>
        <p className="skills-sub">The tools I reach for.</p>
      </div>

      <div className="skills">
        {skills.map(([g, i]) => (
          <div className="sc2" key={g}>
            <div className="sc2-card">
              <h3>{g}</h3>
              <Chips a={i} />
            </div>
          </div>
        ))}
        <div className="skills-me slotC" aria-hidden="true">
          <div className="skills-me-stage">
            <div className="skills-me-float">
              <img className="slotimg" src={me.photo} alt="" />
            </div>
          </div>
          <div className="skills-me-sp">
            {ME_SPARKLES.map((sp, idx) => (
              <svg key={idx} className="sk-sp" viewBox="0 0 24 24" style={{ left: sp.l, top: sp.t, color: sp.c, '--sd': sp.d }}>
                <path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" />
              </svg>
            ))}
          </div>
        </div>
        <svg className="skills-orbit" viewBox="0 0 900 460" aria-hidden="true">
          <ellipse className="orbit-track orbit-track--inner" cx="450" cy="230" rx="205" ry="158" />
          <ellipse className="orbit-track orbit-track--outer" cx="450" cy="230" rx="315" ry="194" />
          <g className="orbit-accents">
            <path className="orbit-spark" style={{ color: 'var(--color-lavender)' }} d="M250 112c1.1 5.6 3.4 7.9 9 9-5.6 1.1-7.9 3.4-9 9-1.1-5.6-3.4-7.9-9-9 5.6-1.1 7.9-3.4 9-9z" />
            <path className="orbit-spark" style={{ color: 'var(--color-pink)' }} d="M664 118c.9 4.5 2.7 6.3 7.2 7.2-4.5.9-6.3 2.7-7.2 7.2-.9-4.5-2.7-6.3-7.2-7.2 4.5-.9 6.3-2.7 7.2-7.2z" />
            <path className="orbit-spark" style={{ color: 'var(--color-mint)' }} d="M235 322c.9 4.2 2.5 5.8 6.7 6.7-4.2.9-5.8 2.5-6.7 6.7-.9-4.2-2.5-5.8-6.7-6.7 4.2-.9 5.8-2.5 6.7-6.7z" />
            <path className="orbit-spark" style={{ color: 'var(--color-yellow)' }} d="M645 344c1 4.8 2.9 6.7 7.7 7.7-4.8 1-6.7 2.9-7.7 7.7-1-4.8-2.9-6.7-7.7-7.7 4.8-1 6.7-2.9 7.7-7.7z" />
            <circle className="orbit-dot" cx="315" cy="70" r="4.5" fill="var(--color-yellow)" />
            <circle className="orbit-dot" cx="615" cy="76" r="4" fill="var(--color-blue)" />
            <circle className="orbit-dot" cx="152" cy="240" r="4.5" fill="var(--color-pink)" />
            <circle className="orbit-dot" cx="746" cy="242" r="4.5" fill="var(--color-mint)" />
            <circle className="orbit-dot" cx="348" cy="396" r="4" fill="var(--color-lavender)" />
            <circle className="orbit-dot" cx="556" cy="400" r="4" fill="var(--color-pink)" />
          </g>
        </svg>
      </div>

      <p className="learn">Currently learning: {learning.map((l, i) => <b key={l} style={{ '--li': i }}>{l}</b>)}</p>
    </section>
  )
}

const EXP_SPARKLES = [
  { l: '6%', t: '14%', c: 'var(--color-pink)', d: '0.6s' },
  { l: '88%', t: '18%', c: 'var(--color-lavender)', d: '1.9s' },
  { l: '84%', t: '68%', c: 'var(--color-mint)', d: '1.1s' }
]

export function Experience() {
  const secRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = secRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return undefined }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setInView(true)
        io.disconnect()
      }
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`sec ${inView ? 'is-in' : ''}`} id="experience" ref={secRef}>
      <div className="head exp-head">
        <h2 aria-label="Experience">
          {'Experience'.split('').map((ch, i) => (
            <span key={i} className="exp-hchar" aria-hidden="true" style={{ '--hi': i }}>{ch}</span>
          ))}
        </h2>
        <svg className="exp-underline" viewBox="0 0 210 12" aria-hidden="true">
          <defs>
            <linearGradient id="expUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-lavender)" />
              <stop offset="52%" stopColor="var(--color-pink)" />
              <stop offset="100%" stopColor="var(--color-yellow)" />
            </linearGradient>
          </defs>
          <path d="M4 8c52-6 132-6 202-1" />
        </svg>
        <p className="exp-sub">Where I’ve been learning on the job.</p>
      </div>

      <div className="experience-layout">
        <ol className="tl">
          {work.map((w, idx) => (
            <li className="tl-item" key={w.org} style={{ '--ed': `${220 + idx * 440}ms` }}>
              <i className="dot" aria-hidden="true" />
              <svg className="tl-spark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" />
              </svg>
              <small className="tl-when">{w.when}</small>
              <h3 className="tl-role">{w.role}</h3>
              <em className="tl-org">{w.org}</em>
              <ul>
                {w.pts.map((p, pIdx) => (
                  <li className="tl-pt" key={p} style={{ '--pi': pIdx }}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="exp-side">
          <svg className="exp-arc" viewBox="0 0 420 260" aria-hidden="true">
            <path className="exp-arc-path" d="M36 200c92-128 240-156 348-34" />
            <circle cx="88" cy="142" r="4" fill="var(--color-lavender)" />
            <circle cx="225" cy="90" r="3.5" fill="var(--color-pink)" />
            <circle cx="344" cy="128" r="4" fill="var(--color-yellow)" />
            <path className="exp-arc-star" d="M294 56c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="var(--color-mint)" />
          </svg>
          <aside className="coding-profiles" aria-labelledby="coding-profiles-title">
            <h3 id="coding-profiles-title">Coding profiles</h3>
            {codingProfiles.map((profile, idx) => (
              <a className="coding-profile" href={profile.href} key={profile.name} target="_blank" rel="noreferrer" style={{ '--ci': idx }}>
                <span className="coding-profile__mark" aria-hidden="true">&lt;/&gt;</span>
                <span className="coding-profile__details"><strong>{profile.name}</strong><small>{profile.username}</small></span>
                <span className="coding-profile__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </aside>
          <div className="exp-me slotD" aria-hidden="true">
            <div className="exp-me-stage">
              <div className="exp-me-float">
                <img className="slotimg" src={me.photo} alt="" />
              </div>
            </div>
            <div className="exp-me-sp">
              {EXP_SPARKLES.map((sp, idx) => (
                <svg key={idx} className="sk-sp" viewBox="0 0 24 24" style={{ left: sp.l, top: sp.t, color: sp.c, '--sd': sp.d }}>
                  <path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const secRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = secRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return undefined }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setInView(true)
        io.disconnect()
      }
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`sec ${inView ? 'is-in' : ''}`} id="projects" ref={secRef}>
      <div className="head proj-head">
        <h2 aria-label="Projects">
          {'Projects'.split('').map((ch, i) => (
            <span key={i} className="proj-hchar" aria-hidden="true" style={{ '--hi': i }}>{ch}</span>
          ))}
        </h2>
        <svg className="proj-underline" viewBox="0 0 190 12" aria-hidden="true">
          <defs>
            <linearGradient id="projUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-pink)" />
              <stop offset="52%" stopColor="var(--color-lavender)" />
              <stop offset="100%" stopColor="var(--color-yellow)" />
            </linearGradient>
          </defs>
          <path d="M4 8c48-6 118-6 182-1" />
        </svg>
        <p className="proj-sub">Flip through my project journal for details.</p>
      </div>
      <div className="projects-layout">
        <div className="projects-me slotF" aria-hidden="true">
          <div className="projects-me-stage">
            <div className="projects-me-float">
              <img className="slotimg" src={me.photo} alt="" />
            </div>
          </div>
        </div>
        <ProjectJournal inView={inView} />
      </div>
    </section>
  )
}

const CONTACT_SPARKLES = [
  { l: '-6%', t: '14%', c: 'var(--color-lavender)', d: '0.5s' },
  { l: '86%', t: '8%', c: 'var(--color-pink)', d: '1.7s' },
  { l: '96%', t: '62%', c: 'var(--color-mint)', d: '1.1s' }
]

export function Contact() {
  const secRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' }), [er, setEr] = useState({}), [ok, setOk] = useState(false), [msg, setMsg] = useState(''), [copied, setCopied] = useState(false)
  const set = k => e => { setF({ ...f, [k]: e.target.value }); if (er[k]) setEr({ ...er, [k]: '' }) }
  const tpl = ([s, b]) => { setF({ ...f, subject: s, message: b.replace('{name}', f.name || '[your name]') }); setEr({ ...er, message: '' }) }
  const toast = m => { setMsg(m); setTimeout(() => setMsg(''), 2400) }
  const copy = async () => {
    let done = false
    try {
      await navigator.clipboard.writeText(me.email)
      done = true
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = me.email
        ta.setAttribute('readonly', '')
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
        document.body.appendChild(ta)
        ta.select()
        done = document.execCommand('copy')
        ta.remove()
      } catch {}
    }
    if (done) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
      toast('Email copied!')
    } else {
      toast('Select email above to copy')
    }
  }
  const send = e => {
    e.preventDefault(); const v = {}
    if (!f.name.trim()) v.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) v.email = 'Enter a valid email'
    if (f.message.trim().length < 10) v.message = 'Write at least 10 characters'
    setEr(v); if (Object.keys(v).length) { setOk(false); return }
    // Formspree later: fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: JSON.stringify(f) })
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`
    setOk(true)
  }

  useEffect(() => {
    const el = secRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return undefined }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setInView(true)
        io.disconnect()
      }
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`sec ${inView ? 'is-in' : ''}`} id="contact" ref={secRef}>
      <div className="head contact-head">
        <h2 aria-label="Contact">
          {'Contact'.split('').map((ch, i) => (
            <span key={i} className="contact-hchar" aria-hidden="true" style={{ '--hi': i }}>{ch}</span>
          ))}
        </h2>
        <svg className="contact-underline" viewBox="0 0 185 12" aria-hidden="true">
          <defs>
            <linearGradient id="contactUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-pink)" />
              <stop offset="52%" stopColor="var(--color-lavender)" />
              <stop offset="100%" stopColor="var(--color-mint)" />
            </linearGradient>
          </defs>
          <path d="M4 8c46-6 116-6 177-1" />
        </svg>
        <p className="contact-sub">Let’s build something.</p>
      </div>

      <div className="contact">
        <div className="contact-left">
          <span className="open contact-step" style={{ '--cs': '160ms' }}><i />Currently open to internships</span>
          <div className="mail-wrap contact-step" style={{ '--cs': '240ms' }}>
            <p className="mail">{me.email}</p>
            {copied && <span className="mail-copied" role="status">Copied!</span>}
          </div>
          <div className="row contact-step" style={{ '--cs': '320ms' }}>
            <button type="button" className="btn contact-btn" onClick={copy}>{copied ? 'Copied!' : 'Copy email'}</button>
            <a className="btn g contact-btn" href={links.github} target="_blank" rel="noreferrer">GitHub <span className="btn-ic" aria-hidden="true">↗</span></a>
            <a className="btn g contact-btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span className="btn-ic" aria-hidden="true">↗</span></a>
          </div>
          <p className="loc contact-step" style={{ '--cs': '400ms' }}>📍 {links.place}</p>

          <div className="contact-portrait-wrap">
            <div className="contact-decos" aria-hidden="true">
              <svg className="contact-heart" viewBox="0 0 24 24">
                <path d="M12 20s-7-4.7-7-10.2C5 7 7.1 5 9.5 5c1.4 0 2.1.8 2.5 1.7.4-.9 1.1-1.7 2.5-1.7C16.9 5 19 7 19 9.8 19 15.3 12 20 12 20z" fill="currentColor" fillOpacity=".35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg className="contact-doodle" viewBox="0 0 38 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 12c5-8 11-8 16 0s10 8 16 0" />
              </svg>
            </div>
            <svg className="contact-thought" viewBox="0 0 220 145" role="img" aria-label="Thought bubble saying Bye!!">
              <path d="M48 102C29 102 16 89 16 72C16 55 29 42 46 41C51 23 67 11 86 11C101 11 114 18 121 31C127 27 134 25 141 25C161 25 176 39 178 58C194 59 205 70 205 84C205 95 195 102 181 102H48Z" fill="var(--panel)" stroke="var(--lav)" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="45" cy="119" r="8" fill="var(--panel)" stroke="var(--lav)" strokeWidth="3" />
              <circle cx="28" cy="137" r="4" fill="var(--panel)" stroke="var(--lav)" strokeWidth="3" />
              <text x="110" y="77" textAnchor="middle" fill="var(--ink)" fontFamily="DM Sans, Noto Sans JP, sans-serif" fontSize="25" fontWeight="700">Bye!!</text>
            </svg>
            <div className="slotE">
              <div className="contact-me-stage">
                <div className="contact-me-float">
                  <img className="contact-portrait slotimg" src={me.photo} alt={`Portrait of ${me.name}`} />
                </div>
              </div>
            </div>
            <div className="contact-me-sp" aria-hidden="true">
              {CONTACT_SPARKLES.map((sp, idx) => (
                <svg key={idx} className="sk-sp" viewBox="0 0 24 24" style={{ left: sp.l, top: sp.t, color: sp.c, '--sd': sp.d }}>
                  <path d="M12 2C13 8.4 15.6 11 22 12C15.6 13 13 15.6 12 22C11 15.6 8.4 13 2 12C8.4 11 11 8.4 12 2Z" fill="currentColor" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        <form className="form" onSubmit={send} noValidate>
          <div className="chips tp contact-fstep" style={{ '--fi': 0 }} role="group" aria-label="Message templates">
            {templates.map(t => <button type="button" key={t[0]} onClick={() => tpl(t)}>{t[0]}</button>)}
          </div>
          <label className="contact-fstep" style={{ '--fi': 1 }}>Name<input value={f.name} onChange={set('name')} autoComplete="name" placeholder={contactPlaceholders.name} /><em className="er">{er.name}</em></label>
          <label className="contact-fstep" style={{ '--fi': 2 }}>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder={contactPlaceholders.email} /><em className="er">{er.email}</em></label>
          <label className="contact-fstep" style={{ '--fi': 3 }}>Subject<input value={f.subject} onChange={set('subject')} placeholder={contactPlaceholders.subject} /></label>
          <label className="contact-fstep" style={{ '--fi': 4 }}>Message<textarea rows="5" value={f.message} onChange={set('message')} placeholder={contactPlaceholders.message} /><em className="er">{er.message}</em></label>
          <button className="btn contact-submit contact-fstep" style={{ '--fi': 5 }} type="submit">Send message</button>
          {ok && <p className="okmsg" role="status">Your email app should open with the message ready to send. 🌸</p>}
        </form>
      </div>
      <div className={`toast ${msg ? 'on' : ''}`} role="status">{msg}</div>
    </section>
  )
}

export const Footer = () => (
  <footer id="end">
    <span className="footer-ribbon" aria-hidden="true" />
    <p className="tagline">You don’t have to prove yourself, just improve. <span aria-hidden="true">✦</span></p>
    <nav aria-label="Footer navigation">{nav.map(([id, l]) => <a key={id} href={'#' + id}>{l}</a>)}</nav>
    <p className="footer-copy">© {new Date().getFullYear()} {me.name}</p>
  </footer>
)
