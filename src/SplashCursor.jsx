import { useEffect, useRef, useState } from 'react';
import './SplashCursor.css';
import { createGlContext } from './splashGl';
import { QUALITY, clamp, parseColor } from './splashShaders';
import { startFluidSimulation } from './splashSim';

const ROOT = 'splash-cursor';
const CANVAS = 'splash-cursor__canvas';

export default function SplashCursor({
  colors = ['#4f8cff', '#2dd4bf', '#ffd166'],
  rainbow = true,
  colorSpeed = 1,
  intensity = 1,
  size = 1,
  force = 1,
  swirl = 3,
  trail = 1,
  momentum = 1,
  shading = 1,
  glow = 0,
  quality = 'high',
  clickSplash = true,
  intro = true,
  contained = false,
  theme = 'dark',
  zIndex = 50,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const releaseRef = useRef(0);
  const [generation, setGeneration] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const settings = {
    palette: (Array.isArray(colors) && colors.length ? colors : ['#ffffff']).map(parseColor),
    rainbow,
    colorSpeed: Math.max(0, colorSpeed),
    intensity: Math.max(0, intensity),
    size: Math.max(0.05, size),
    force: Math.max(0, force),
    swirl: Math.max(0, swirl),
    trail: Math.max(0.05, trail),
    momentum: Math.max(0.05, momentum),
    shading: clamp(shading, 0, 1),
    glow: clamp(glow, 0, 1),
    quality: QUALITY[quality] ? quality : 'high',
    clickSplash,
    contained,
    light: theme === 'light'
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const introRef = useRef(intro);

  useEffect(() => {
    const parent = rootRef.current?.parentElement;
    if (!contained || !parent || getComputedStyle(parent).position !== 'static') return undefined;
    const previous = parent.style.position;
    parent.style.position = 'relative';
    return () => { parent.style.position = previous; };
  }, [contained]);

  useEffect(() => {
    if (reduced) return undefined;
    window.clearTimeout(releaseRef.current);
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = createGlContext(canvas);
    if (!ctx) return undefined;
    const dispose = startFluidSimulation(ctx, canvas, settingsRef, introRef, () => setGeneration(v => v + 1));
    return () => {
      dispose();
      releaseRef.current = window.setTimeout(() => {
        if (!canvas.isConnected && !ctx.gl.isContextLost()) ctx.gl.getExtension('WEBGL_lose_context')?.loseContext();
      }, 0);
    };
  }, [generation, reduced]);

  if (reduced) return null;

  return (
    <div
      ref={rootRef}
      className={[ROOT, className].filter(Boolean).join(' ')}
      style={{ zIndex, ...style }}
      data-contained={contained ? '' : undefined}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className={CANVAS} />
    </div>
  );
}
