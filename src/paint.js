// Procedural rainbow paint drip & splatter (seeded for consistent renders).
export const SEED = 7
export const PAL = ['#C4B1ED', '#F3A0B8', '#F2B89B', '#F4D887', '#83C9BE', '#8ABBE9', '#A89AE2']
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16))
const col = u => {
  u = Math.max(0, Math.min(.999, u)) * (PAL.length - 1)
  const i = u | 0, f = u - i, a = hex(PAL[i]), b = hex(PAL[i + 1])
  return 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * f)) + ')'
}
const mk = s => () => {
  s |= 0; s = s + 0x6D2B79F5 | 0
  let t = Math.imul(s ^ s >>> 15, 1 | s)
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
  return ((t ^ t >>> 14) >>> 0) / 4294967296
}
const circ = (x, y, r, f, o) => `<circle cx="${x | 0}" cy="${y | 0}" r="${r.toFixed(1)}" fill="${f}" opacity="${o.toFixed(2)}"/>`
const streak = (x, y, w, h, f, o) => `<rect x="${x | 0}" y="${y | 0}" width="${w.toFixed(1)}" height="${h | 0}" rx="${(w / 2).toFixed(1)}" fill="${f}" opacity="${o.toFixed(2)}"/>`

export function bannerSvg(idPrefix = 'banner-paint', { animateDrips = false } = {}) {
  const W = 1600, H = 900, rnd = mk(SEED)
  let base = '', tex = '', drips = '', dots = ''
  for (let i = 0; i < 85; i++) {
    const x = -20 + rnd() * (W + 20), w = 22 + rnd() * 58, h = 230 + rnd() * 260
    const c = col((x + w * .5) / W + (rnd() - .5) * .04)
    base += streak(x, -20, w, h, c, .72 + rnd() * .26)
  }
  for (let i = 0; i < 55; i++) {
    const x = rnd() * W, w = 4 + rnd() * 14, y = rnd() * 140, h = 110 + rnd() * 240
    const light = rnd() > .38
    tex += streak(x, y, w, h, light ? '#fff' : '#1b1424', light ? .14 + rnd() * .24 : .07 + rnd() * .13)
  }
  for (let i = 0; i < 95; i++) {
    const x = rnd() * W, y = 180 + rnd() * 210, w = 2 + rnd() * 6.5, l = 130 + rnd() * 390
    const c = col(x / W)
    const shape = streak(x, y, w, l, c, .55 + rnd() * .38) + circ(x + w / 2, y + l, w * .85, c, .78)
    drips += animateDrips ? `<g class="bdrip" style="--dd:${(i * 23) % 720}ms">${shape}</g>` : shape
  }
  for (let i = 0; i < 240; i++) {
    const x = rnd() * W, y = 260 + rnd() * 610, r = 1.2 + rnd() * 5.8
    const c = col(x / W)
    dots += circ(x, y, r, c, .45 + rnd() * .48)
    if (rnd() > .72) dots += streak(x - r * .5, y, r * 1.1, r * (2.2 + rnd() * 2.5), c, .55)
  }
  return `<defs>
<linearGradient id="${idPrefix}-rainbow" x1="0" x2="1">${PAL.map((c, i) => `<stop offset="${i / (PAL.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>
<linearGradient id="${idPrefix}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".68" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="${idPrefix}-mask"><rect width="${W}" height="${H}" fill="url(#${idPrefix}-fade)"/></mask>
<filter id="${idPrefix}-filter" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".032 .008" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter>
</defs>
<g mask="url(#${idPrefix}-mask)">
  <g filter="url(#${idPrefix}-filter)"><rect width="${W}" height="${H * .24}" fill="url(#${idPrefix}-rainbow)" opacity=".88"/>${base}${tex}</g>
  <g>${drips}${dots}</g>
</g>`
}
