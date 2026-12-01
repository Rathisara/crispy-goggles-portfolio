import { BLOOM_KNEE, BLOOM_THRESHOLD, QUALITY } from './splashShaders';

export function stepFluid({ gl, use, blit, velocity, pressure, divergence, curl, dye, s, dt }) {
  const iters = QUALITY[s.quality].iterations;
  gl.disable(gl.BLEND);
  let u = use('curl');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uVelocity, velocity.read.attach(0)); blit(curl);
  u = use('vorticity');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uVelocity, velocity.read.attach(0));
  gl.uniform1i(u.uCurl, curl.attach(1)); gl.uniform1f(u.curl, s.swirl); gl.uniform1f(u.dt, dt);
  blit(velocity.write); velocity.swap();
  u = use('divergence');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uVelocity, velocity.read.attach(0)); blit(divergence);
  u = use('clear');
  gl.uniform1i(u.uTexture, pressure.read.attach(0)); gl.uniform1f(u.value, 0.1); blit(pressure.write); pressure.swap();
  u = use('pressure');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uDivergence, divergence.attach(0));
  for (let i = 0; i < iters; i++) { gl.uniform1i(u.uPressure, pressure.read.attach(1)); blit(pressure.write); pressure.swap(); }
  u = use('gradient');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uPressure, pressure.read.attach(0));
  gl.uniform1i(u.uVelocity, velocity.read.attach(1)); blit(velocity.write); velocity.swap();
  u = use('advection');
  gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY); gl.uniform1i(u.uVelocity, velocity.read.attach(0));
  gl.uniform1i(u.uSource, velocity.read.attach(0)); gl.uniform1f(u.dt, dt); gl.uniform1f(u.dissipation, 2 / s.momentum);
  blit(velocity.write); velocity.swap();
  gl.uniform1i(u.uVelocity, velocity.read.attach(0)); gl.uniform1i(u.uSource, dye.read.attach(1));
  gl.uniform1f(u.dissipation, 3.5 / s.trail); blit(dye.write); dye.swap();
}

export function applyFluidBloom({ gl, use, blit, dye, base, bloomChain, amount }) {
  if (!bloomChain.length) return;
  gl.disable(gl.BLEND);
  let u = use('prefilter');
  const knee = BLOOM_THRESHOLD * BLOOM_KNEE + 0.0001;
  gl.uniform3f(u.curve, BLOOM_THRESHOLD - knee, knee * 2, 0.25 / knee);
  gl.uniform1f(u.threshold, BLOOM_THRESHOLD); gl.uniform1i(u.uTexture, dye.read.attach(0)); blit(base);
  u = use('blur'); gl.uniform1f(u.intensity, 1);
  let last = base;
  bloomChain.forEach(t => { gl.uniform2f(u.texelSize, last.texelX, last.texelY); gl.uniform1i(u.uTexture, last.attach(0)); blit(t); last = t; });
  gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.BLEND);
  for (let i = bloomChain.length - 2; i >= 0; i--) {
    const t = bloomChain[i]; gl.uniform2f(u.texelSize, last.texelX, last.texelY); gl.uniform1i(u.uTexture, last.attach(0)); blit(t); last = t;
  }
  gl.disable(gl.BLEND); gl.uniform1f(u.intensity, amount);
  gl.uniform2f(u.texelSize, last.texelX, last.texelY); gl.uniform1i(u.uTexture, last.attach(0)); blit(base);
}
