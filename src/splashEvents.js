export function bindSplashEvents({ canvas, settingsRef, pointers, bursts, wake, onPause, onResume, onContextLost, onRestore }) {
  const locate = (cx, cy) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = (cx - rect.left) / rect.width, y = 1 - (cy - rect.top) / rect.height;
    return settingsRef.current.contained && (x < 0 || x > 1 || y < 0 || y > 1) ? null : { x, y };
  };

  const track = (id, cx, cy) => {
    const pt = locate(cx, cy);
    let p = pointers.get(id);
    if (!pt) { if (p) p.ready = false; return; }
    if (!p) { p = { x: 0, y: 0, px: 0, py: 0, ready: false, moved: false, offset: Math.random() }; pointers.set(id, p); }
    if (!p.ready) { p.x = p.px = pt.x; p.y = p.py = pt.y; p.ready = true; return; }
    p.x = pt.x; p.y = pt.y; p.moved = true; wake();
  };

  const press = (cx, cy) => {
    if (!settingsRef.current.clickSplash) return;
    const pt = locate(cx, cy);
    if (pt) { bursts.push(pt); wake(); }
  };

  const onPointerMove = e => { if (e.pointerType !== 'touch') track(`p${e.pointerId}`, e.clientX, e.clientY); };
  const onPointerDown = e => { if (e.pointerType !== 'touch') press(e.clientX, e.clientY); };
  const onTouchStart = e => Array.from(e.changedTouches).forEach(t => {
    pointers.delete(`t${t.identifier}`);
    track(`t${t.identifier}`, t.clientX, t.clientY);
    press(t.clientX, t.clientY);
  });
  const onTouchMove = e => Array.from(e.changedTouches).forEach(t => track(`t${t.identifier}`, t.clientX, t.clientY));
  const onTouchEnd = e => Array.from(e.changedTouches).forEach(t => pointers.delete(`t${t.identifier}`));
  const onLeave = () => pointers.forEach(p => { p.ready = false; });
  const onVis = () => { if (document.hidden) onPause(); else onResume(); };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onRestore);

  return () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onRestore);
  };
}
