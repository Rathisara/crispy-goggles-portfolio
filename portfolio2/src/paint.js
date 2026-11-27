// Procedural rainbow paint splash (seeded, so it looks random but never changes between renders).
export const SEED = 7 // change for a different splash layout
const PAL = ['#e8242b', '#ff7a1a', '#ffcf1f', '#3fb55a', '#17b1b8', '#2f7fe0', '#5b4bd0', '#9a3fc4', '#ee3f9b']
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16))
const col = u => { u = Math.max(0, Math.min(.999, u)) * (PAL.length - 1); const i = u | 0, f = u - i, a = hex(PAL[i]), b = hex(PAL[i + 1]); return 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * f)) + ')' }
const mk = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const circ = (x, y, r, f, o) => `<circle cx="${x | 0}" cy="${y | 0}" r="${r.toFixed(1)}" fill="${f}" opacity="${o.toFixed(2)}"/>`

export function bannerSvg(idPrefix = 'banner-paint') {
  const W = 1600, H = 900, rnd = mk(SEED); let g = '', d = ''
  for (let i = 0; i < 120; i++) { const x = rnd() * W, y = rnd() * H * .52; g += circ(x, y, 14 + rnd() * (i < 60 ? 70 : 34), col(x / W), .55 + rnd() * .4) }
  for (let i = 0; i < 20; i++) g += circ(rnd() * W, rnd() * H * .5, 10 + rnd() * 40, '#fff', .25 + rnd() * .3)
  for (let i = 0; i < 80; i++) { const x = rnd() * W, y = H * (.28 + rnd() * .25), l = 60 + rnd() * 280, w = 4 + rnd() * 8; g += `<rect x="${x | 0}" y="${y | 0}" width="${w.toFixed(1)}" height="${l | 0}" rx="${w / 2}" fill="${col(x / W)}" opacity="${(.45 + rnd() * .4).toFixed(2)}"/>` + circ(x + w / 2, y + l, w * .8, col(x / W), .7) }
  for (let i = 0; i < 260; i++) { const x = rnd() * W, y = H * (.2 + rnd() * .68); d += circ(x, y, 1.2 + rnd() * 8, col(x / W), .35 + rnd() * .5) }
  return `<defs><linearGradient id="${idPrefix}-rainbow" x1="0" x2="1">${PAL.map((c, i) => `<stop offset="${i / (PAL.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>
<linearGradient id="${idPrefix}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="${idPrefix}-mask"><rect width="${W}" height="${H * .86}" fill="url(#${idPrefix}-fade)"/></mask>
<filter id="${idPrefix}-filter" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".018" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="30"/></filter></defs>
<g mask="url(#${idPrefix}-mask)"><g filter="url(#${idPrefix}-filter)"><rect width="${W}" height="${H * .5}" fill="url(#${idPrefix}-rainbow)"/>${g}</g></g><g opacity=".9">${d}</g>`
}

export function scatterSvg(W, H) {
  const rnd = mk(SEED); let s = ''
  for (let k = 0, n = Math.round(H / 150); k < n; k++) {
    const x = rnd() * W, y = rnd() * H, c = col(rnd()), o = .13 + rnd() * .13
    s += circ(x, y, 12 + rnd() * 34, c, o)
    for (let j = 0; j < 6; j++) s += circ(x + (rnd() - .5) * 200, y + (rnd() - .5) * 160, 1.5 + rnd() * 8, c, o + .1)
    if (rnd() > .45) s += `<rect x="${x | 0}" y="${y | 0}" width="5" height="${40 + rnd() * 90 | 0}" rx="3" fill="${c}" opacity="${o}"/>`
  }
  return s
}
