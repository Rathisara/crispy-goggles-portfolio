import { me } from './data'
import { bannerSvg } from './paint'
const L = [['P', 0, 0, 1], ['O', -6, 40, 1.35], ['R', 14, -6, 1.05], ['T', -4, -34, 1.3], ['F', 16, 12, 1], ['O', -4, 30, 1.35], ['L', 6, -4, 1], ['I', -8, -8, .95], ['O', 8, 26, 1.2]]
const splash = bannerSvg('hero-paint')
export default function Banner() {
  return (
    <section className="banner" id="top">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: splash }} />
      <h1 className="btitle" aria-label="Portfolio">
        {L.map(([c, r, y, s], i) => <span key={i} aria-hidden="true" style={{ '--r': `${r}deg`, '--y': `${y}px`, '--s': s, '--i': i }}>{c}</span>)}
      </h1>
      <div className="slotA"><img className="slotimg" src={me.photo} alt="" /></div>
      <div className="hint">Scroll down ↓</div>
    </section>
  )
}
