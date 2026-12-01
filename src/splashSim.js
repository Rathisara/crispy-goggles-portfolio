import { BLOOM_ITERATIONS, BLOOM_RESOLUTION, QUALITY, clamp, hsv } from './splashShaders';
import { bindSplashEvents } from './splashEvents';
import { applyFluidBloom, stepFluid } from './splashPasses';

export function startFluidSimulation(ctx, canvas, settingsRef, introRef, onRestore) {
  const { gl, rgba, rg, r, finish, use, blit, createTarget, destroyTarget, reshape, createDouble, resizeDouble, resolution, fit, release } = ctx;
  let disposed = false, lost = false, bloom = null, bloomChain = [];

  const sizes = () => {
    const q = QUALITY[settingsRef.current.quality];
    const shortSide = Math.min(gl.drawingBufferWidth, gl.drawingBufferHeight);
    return { sim: resolution(q.sim), ink: resolution(Math.max(q.sim, Math.min(q.dye, shortSide))) };
  };

  fit();
  const initial = sizes();
  const dye = createDouble(initial.ink.width, initial.ink.height, rgba, gl.LINEAR);
  const velocity = createDouble(initial.sim.width, initial.sim.height, rg, gl.LINEAR);
  const pressure = createDouble(initial.sim.width, initial.sim.height, r, gl.NEAREST);
  const divergence = createTarget(initial.sim.width, initial.sim.height, r, gl.NEAREST);
  const curl = createTarget(initial.sim.width, initial.sim.height, r, gl.NEAREST);

  const dropBloom = () => { destroyTarget(bloom); bloomChain.forEach(destroyTarget); bloom = null; bloomChain = []; };
  const ensureBloom = () => {
    if (bloom) return bloom;
    const size = resolution(BLOOM_RESOLUTION), created = createTarget(size.width, size.height, rgba, gl.LINEAR);
    for (let i = 0; i < BLOOM_ITERATIONS; i++) {
      const w = size.width >> (i + 1), h = size.height >> (i + 1);
      if (w < 2 || h < 2) break;
      bloomChain.push(createTarget(w, h, rgba, gl.LINEAR));
    }
    bloom = created;
    return created;
  };

  const resize = () => {
    fit();
    const next = sizes();
    if (dye.width !== next.ink.width || dye.height !== next.ink.height) resizeDouble(dye, next.ink.width, next.ink.height, rgba, gl.LINEAR, true);
    if (velocity.width !== next.sim.width || velocity.height !== next.sim.height) {
      resizeDouble(velocity, next.sim.width, next.sim.height, rg, gl.LINEAR, true);
      resizeDouble(pressure, next.sim.width, next.sim.height, r, gl.NEAREST, false);
      reshape(divergence, next.sim.width, next.sim.height, r);
      reshape(curl, next.sim.width, next.sim.height, r);
    }
    const glowSize = resolution(BLOOM_RESOLUTION);
    if (bloom && (bloom.width !== glowSize.width || bloom.height !== glowSize.height)) dropBloom();
  };

  const radiusFor = scale => {
    const aspect = canvas.width / canvas.height;
    return ((0.2 * settingsRef.current.size * scale) / 100) * (aspect > 1 ? aspect : 1);
  };

  const splat = (ax, ay, bx, by, vx, vy, color, radius) => {
    const u = use('splat');
    gl.uniform1i(u.uTarget, velocity.read.attach(0));
    gl.uniform1f(u.aspectRatio, canvas.width / canvas.height);
    gl.uniform2f(u.pointA, ax, ay);
    gl.uniform2f(u.pointB, bx, by);
    gl.uniform3f(u.color, vx, vy, 0);
    gl.uniform1f(u.radius, radius);
    blit(velocity.write); velocity.swap();
    gl.uniform1i(u.uTarget, dye.read.attach(0));
    gl.uniform3f(u.color, color[0], color[1], color[2]);
    blit(dye.write); dye.swap();
  };

  const colorAt = (offset, now) => {
    const s = settingsRef.current, phase = (((offset + (now / 1000) * s.colorSpeed * 0.6) % 1) + 1) % 1;
    if (s.rainbow) return hsv(phase, 1, 1);
    const pal = s.palette;
    if (pal.length === 1) return pal[0];
    const pos = phase * pal.length, from = pal[Math.floor(pos) % pal.length], to = pal[(Math.floor(pos) + 1) % pal.length];
    const t = pos - Math.floor(pos), blend = t * t * (3 - 2 * t);
    return [from[0] + (to[0] - from[0]) * blend, from[1] + (to[1] - from[1]) * blend, from[2] + (to[2] - from[2]) * blend];
  };

  const inkFor = (color, amount) => color.map(ch => (settingsRef.current.light ? 1 - ch : ch) * amount);

  const flush = (p, dt, now) => {
    const s = settingsRef.current, aspect = canvas.width / canvas.height;
    const len = Math.hypot((p.x - p.px) * aspect, p.y - p.py);
    if (len > 0.35) { p.px = p.x; p.py = p.y; return; }
    let dx = p.x - p.px, dy = p.y - p.py;
    if (aspect < 1) dx *= aspect; else dy /= aspect;
    const radius = radiusFor(1), spread = 1 + len / (1.77 * Math.sqrt(radius));
    const push = (6000 * s.force) / Math.sqrt(spread), amt = (0.15 * s.intensity * Math.min(dt * 60, 1)) / Math.sqrt(spread);
    splat(p.px, p.py, p.x, p.y, dx * push, dy * push, inkFor(colorAt(p.offset, now), amt), radius);
    p.px = p.x; p.py = p.y;
  };

  const burst = (x, y, now) => {
    const s = settingsRef.current, seed = Math.random() * Math.PI * 2, aspect = canvas.width / canvas.height;
    let u = use('burst');
    gl.uniform1i(u.uTarget, velocity.read.attach(0));
    gl.uniform1f(u.aspectRatio, aspect); gl.uniform2f(u.point, x, y);
    gl.uniform1f(u.radius, radiusFor(3)); gl.uniform1f(u.strength, 1100 * s.force); gl.uniform1f(u.seed, seed);
    blit(velocity.write); velocity.swap();
    const off = Math.random(), amt = 1.6 * s.intensity;
    const c1 = inkFor(colorAt(off, now), amt), c2 = inkFor(colorAt(off + 0.3, now), amt);
    u = use('crown');
    gl.uniform1i(u.uTarget, dye.read.attach(0));
    gl.uniform1f(u.aspectRatio, aspect); gl.uniform2f(u.point, x, y); gl.uniform1f(u.radius, radiusFor(1.6));
    gl.uniform3f(u.colorA, c1[0], c1[1], c1[2]); gl.uniform3f(u.colorB, c2[0], c2[1], c2[2]); gl.uniform1f(u.seed, seed);
    blit(dye.write); dye.swap();
  };

  const step = dt => stepFluid({ gl, use, blit, velocity, pressure, divergence, curl, dye, s: settingsRef.current, dt });
  const applyBloom = amount => applyFluidBloom({ gl, use, blit, dye, base: ensureBloom(), bloomChain, amount });

  const render = () => {
    const s = settingsRef.current;
    if (s.glow > 0) applyBloom(2 * s.glow);
    gl.disable(gl.BLEND);
    const u = use('display');
    gl.uniform2f(u.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
    gl.uniform1i(u.uTexture, dye.read.attach(0)); gl.uniform1i(u.uBloom, (bloom ?? dye.read).attach(1));
    gl.uniform1f(u.shading, s.shading); gl.uniform1f(u.bloom, s.glow > 0 ? 1 : 0); gl.uniform1f(u.light, s.light ? 1 : 0);
    blit(null);
  };

  const clearScreen = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  };

  const pointers = new Map(), bursts = [];
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const introPointer = { x: 0, y: 0, px: 0, py: 0, ready: false, moved: false, offset: Math.random() };
  let introStart = introRef.current && !reduced ? performance.now() + 150 : -1, raf = 0, last = 0, lastActivity = performance.now();

  const advanceIntro = now => {
    if (introStart < 0) return;
    const progress = (now - introStart) / 1100;
    if (progress < 0) return;
    const t = Math.min(progress, 1), eased = t * t * (3 - 2 * t);
    const x = 0.2 + 0.6 * eased, y = 0.5 + 0.12 * Math.sin(eased * Math.PI * 2);
    if (!introPointer.ready) { introPointer.x = introPointer.px = x; introPointer.y = introPointer.py = y; introPointer.ready = true; }
    else { introPointer.x = x; introPointer.y = y; introPointer.moved = true; }
    if (t >= 1) introStart = -1;
    lastActivity = now;
  };

  const hold = () => {
    const now = performance.now();
    if (introStart >= 0) introStart = now + 150;
    last = now; lastActivity = now;
    pointers.forEach(p => { p.px = p.x; p.py = p.y; p.moved = false; });
  };

  const frame = now => {
    raf = 0;
    if (disposed || lost || document.hidden) return;
    if (!ctx.isReady()) {
      if (gl.isContextLost()) return;
      if (!finish()) { hold(); raf = requestAnimationFrame(frame); return; }
      if (ctx.isBroken()) { dispose(); return; }
    }
    const s = settingsRef.current, dt = clamp((now - last) / 1000, 0, 1 / 60);
    last = now; resize(); advanceIntro(now);
    if (introPointer.moved) { introPointer.moved = false; flush(introPointer, dt, now); }
    pointers.forEach(p => { if (p.moved) { p.moved = false; flush(p, dt, now); } });
    bursts.splice(0).forEach(pt => burst(pt.x, pt.y, now));
    step(dt); render();
    const quiet = (2.2 * s.trail + 0.4) * 1000;
    if (introStart >= 0 || now - lastActivity < quiet) raf = requestAnimationFrame(frame);
    else clearScreen();
  };

  const wake = () => { lastActivity = performance.now(); if (raf || disposed || lost || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(frame); };
  const unbind = bindSplashEvents({
    canvas, settingsRef, pointers, bursts, wake,
    onPause: () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    onResume: hold,
    onContextLost: e => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; },
    onRestore
  });

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    unbind();
    release();
  };

  if (ctx.isReady()) resize();
  if (introStart >= 0) wake();
  return dispose;
}
