import { HEADER, SHADERS, VERTEX } from './splashShaders';

export function createGlContext(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false
  });
  if (!gl) return null;
  gl.getExtension('EXT_color_buffer_float');
  gl.getExtension('EXT_color_buffer_half_float');
  const parallel = gl.getExtension('KHR_parallel_shader_compile');

  const renderable = (internal, format) => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, 4, 4, 0, format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(texture);
    return ok;
  };

  const rgba = { internal: gl.RGBA16F, format: gl.RGBA };
  if (!renderable(rgba.internal, rgba.format)) return null;
  const rg = renderable(gl.RG16F, gl.RG) ? { internal: gl.RG16F, format: gl.RG } : rgba;
  const r = renderable(gl.R16F, gl.RED) ? { internal: gl.R16F, format: gl.RED } : rg;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, VERTEX);
  const programs = {};
  Object.entries(SHADERS).forEach(([name, body]) => {
    const fragment = compile(gl.FRAGMENT_SHADER, HEADER + body);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    gl.deleteShader(fragment);
    programs[name] = { program, uniforms: {} };
  });
  gl.deleteShader(vertex);

  let ready = false;
  let broken = false;
  const complete = () =>
    !parallel || Object.values(programs).every(item => gl.getProgramParameter(item.program, parallel.COMPLETION_STATUS_KHR));

  const finish = () => {
    if (!complete()) return false;
    Object.values(programs).forEach(item => {
      if (!gl.getProgramParameter(item.program, gl.LINK_STATUS)) broken = true;
      const count = gl.getProgramParameter(item.program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(item.program, i);
        if (info) item.uniforms[info.name] = gl.getUniformLocation(item.program, info.name);
      }
    });
    ready = true;
    return true;
  };

  const buffer = gl.createBuffer();
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const targets = new Set();
  const retire = () => {
    if (gl.isContextLost()) return;
    if (!ready && !complete()) { requestAnimationFrame(retire); return; }
    Object.values(programs).forEach(item => gl.deleteProgram(item.program));
  };
  const release = () => {
    if (gl.isContextLost()) return;
    targets.forEach(t => { gl.deleteFramebuffer(t.fbo); gl.deleteTexture(t.texture); });
    targets.clear();
    retire();
    gl.deleteBuffer(buffer);
    gl.deleteVertexArray(vao);
  };

  if (!parallel) finish();
  if (broken) { release(); return null; }

  const use = name => { gl.useProgram(programs[name].program); return programs[name].uniforms; };
  const blit = target => {
    gl.viewport(0, 0, target ? target.width : gl.drawingBufferWidth, target ? target.height : gl.drawingBufferHeight);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fbo : null);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const createTarget = (width, height, format, filter) => {
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, format.internal, width, height, 0, format.format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const target = {
      texture, fbo, width, height, texelX: 1 / width, texelY: 1 / height,
      attach: unit => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture); return unit; }
    };
    targets.add(target);
    return target;
  };

  const destroyTarget = t => {
    if (!t) return;
    gl.deleteFramebuffer(t.fbo);
    gl.deleteTexture(t.texture);
    targets.delete(t);
  };

  const reshape = (t, width, height, format) => {
    gl.bindTexture(gl.TEXTURE_2D, t.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, format.internal, width, height, 0, format.format, gl.HALF_FLOAT, null);
    t.width = width; t.height = height; t.texelX = 1 / width; t.texelY = 1 / height;
  };

  const createDouble = (w, h, format, filter) => {
    const pair = {
      read: createTarget(w, h, format, filter),
      write: createTarget(w, h, format, filter),
      width: w, height: h, texelX: 1 / w, texelY: 1 / h,
      swap: () => { const cur = pair.read; pair.read = pair.write; pair.write = cur; }
    };
    return pair;
  };

  const resizeDouble = (pair, w, h, format, filter, keep) => {
    if (keep) {
      const next = createTarget(w, h, format, filter);
      const u = use('copy');
      gl.uniform1i(u.uTexture, pair.read.attach(0));
      blit(next);
      destroyTarget(pair.read);
      pair.read = next;
    } else reshape(pair.read, w, h, format);
    reshape(pair.write, w, h, format);
    pair.width = w; pair.height = h; pair.texelX = 1 / w; pair.texelY = 1 / h;
  };

  const resolution = base => {
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    const aspect = Math.max(w, h) / Math.max(1, Math.min(w, h));
    return w > h ? { width: Math.round(base * aspect), height: Math.round(base) } : { width: Math.round(base), height: Math.round(base * aspect) };
  };

  const fit = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * ratio));
    const h = Math.max(1, Math.floor(canvas.clientHeight * ratio));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };

  return {
    gl, rgba, rg, r, finish, isReady: () => ready, isBroken: () => broken,
    use, blit, createTarget, destroyTarget, reshape, createDouble, resizeDouble, resolution, fit, release
  };
}
