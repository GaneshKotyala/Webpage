import { useEffect, useRef } from 'react';

/**
 * The hero's signature: a real concept site shown as coarse "pixels".
 * Where the pointer passes, the pixels heat (ember rim) and refine into the finished page,
 * then slowly cool back. Switching concept re-forges the grid in a wave.
 * 2D canvas only: no WebGL, no library. The loop runs only while something is changing
 * and only while the canvas is on screen. Reduced motion shows the finished page, static.
 */
interface Props {
  src: string;
  label: string;
  reduced: boolean;
  className?: string;
}

const PAPER = '#F1EFEA';
const EMBER = '255,79,26';
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export default function ForgeCanvas({ src, label, reduced, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ setSrc: (s: string) => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { alpha: false })!;
    let W = 0, H = 0, dpr = 1, cs = 16, cols = 0, rows = 0;
    let img: HTMLImageElement | null = null;
    let crop = { sx: 0, sy: 0, sw: 1, sh: 1 };
    let curStr: string[] = [];
    let cur = new Float32Array(0), from = new Float32Array(0), to = new Float32Array(0);
    let r = new Float32Array(0), jitter = new Float32Array(0);
    let nextImg: HTMLImageElement | null = null;
    let introT = -1, waveT = -1, scanT = -1;
    let raf = 0, running = false, visible = true, last = 0;
    const ptr = { x: 0, y: 0, on: false };
    let disposed = false;

    const coverCrop = (im: HTMLImageElement) => {
      const ia = im.naturalWidth / im.naturalHeight, ca = W / H;
      if (ia > ca) { const sw = im.naturalHeight * ca; return { sx: (im.naturalWidth - sw) / 2, sy: 0, sw, sh: im.naturalHeight }; }
      const sh = im.naturalWidth / ca; return { sx: 0, sy: 0, sw: im.naturalWidth, sh }; // anchor top: the page header matters
    };
    const sample = (im: HTMLImageElement) => {
      const c = coverCrop(im);
      const off = document.createElement('canvas'); off.width = cols; off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.imageSmoothingQuality = 'high';
      o.drawImage(im, c.sx, c.sy, c.sw, c.sh, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      const out = new Float32Array(cols * rows * 3);
      for (let i = 0; i < cols * rows; i++) for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(d[i * 4 + k] / 20) * 20; // posterise
      return out;
    };
    const strs = (c: Float32Array) => Array.from({ length: c.length / 3 }, (_, i) => `rgb(${c[i * 3]},${c[i * 3 + 1]},${c[i * 3 + 2]})`);
    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      cs = W < 520 ? 16 : W < 1100 ? 18 : 16;
      cols = Math.ceil(W / cs); rows = Math.ceil(H / cs);
      r = new Float32Array(cols * rows).fill(reduced ? 1 : 0);
      jitter = new Float32Array(cols * rows).map(() => Math.random());
      if (img) { crop = coverCrop(img); cur = sample(img); curStr = strs(cur); }
      kick();
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const dt = Math.min(0.05, last ? t - last : 0.016); last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
      if (!img || !cur.length) return true;
      if (reduced) { ctx.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, W, H); return false; }

      let busy = ptr.on;
      const introDone = introT >= 0 && t - introT > 1.4;
      if (!introDone) busy = true;
      const scanP = scanT >= 0 ? (t - scanT) / 1.9 : 2;
      if (scanP < 1.2) busy = true;
      const waveP = waveT >= 0 ? t - waveT : -1;
      if (waveP >= 0) busy = true;
      const R = Math.max(70, Math.min(W, H) * 0.2);
      const sx = crop.sw / W, sy = crop.sh / H;
      const gap = 1;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = x * cs + cs / 2, cy = y * cs + cs / 2;
          // intro: cells settle from the bottom up
          const delay = (1 - y / rows) * 0.7 + jitter[i] * 0.3;
          const e = introT < 0 ? 0 : smooth(0, 1, (t - introT - delay) / 0.4);
          if (e <= 0) { busy = true; continue; }
          // target refinement from pointer and scan band
          let target = 0;
          if (ptr.on) { const d = Math.hypot(cx - ptr.x, cy - ptr.y); target = 1 - smooth(R * 0.35, R, d); }
          if (scanP < 1.2) { const u = (cx / W) * 0.65 + (cy / H) * 0.35; const band = scanP * 1.5 - 0.25; target = Math.max(target, 1 - smooth(0.04, 0.16, Math.abs(u - band))); }
          // wave (concept switch): colours cross-fade per cell, refinement suppressed
          let k = 1;
          if (waveP >= 0) { k = smooth(0, 1, (waveP - (x / cols) * 0.75 - jitter[i] * 0.2) / 0.3); target = 0; }
          const ri = r[i];
          r[i] = target > ri ? ri + (target - ri) * Math.min(1, dt * 12) : Math.max(target, ri - dt * 0.42);
          const heat = Math.min(1, Math.max(0, r[i] - ri) / Math.max(dt, 0.001) / 4); // only fast heating glows
          if (r[i] > 0.002) busy = true;
          const rv = r[i];
          const px = x * cs, py = y * cs + (1 - e) * -12;
          if (rv > 0.01) {
            ctx.globalAlpha = rv * e;
            ctx.drawImage(img, crop.sx + px * sx, crop.sy + y * cs * sy, cs * sx, cs * sy, px, y * cs, cs, cs);
          }
          if (rv < 0.99) {
            ctx.globalAlpha = (1 - rv) * e;
            if (waveP >= 0 && to.length) {
              const q = k < 0.5 ? from : to; // swap at the midpoint; the ember flash covers the cut
              ctx.fillStyle = `rgb(${q[i * 3]},${q[i * 3 + 1]},${q[i * 3 + 2]})`;
            } else ctx.fillStyle = curStr[i];
            ctx.fillRect(px + gap, py + gap, cs - gap, cs - gap);
          }
          // molten rim where pixels are mid-refinement, or mid-swap
          const rim = Math.max(heat * (1 - rv * 0.6), waveP >= 0 && k > 0 && k < 1 ? (1 - Math.abs(2 * k - 1)) * 0.55 : 0);
          if (rim > 0.05) {
            ctx.globalAlpha = rim * 0.85 * e;
            ctx.fillStyle = `rgb(${EMBER})`;
            const inset = cs * 0.22 * (1 - rim);
            ctx.fillRect(px + gap + inset, py + gap + inset, cs - gap - inset * 2, cs - gap - inset * 2);
          }
        }
      }
      ctx.globalAlpha = 1;
      if (waveP > 1.35 && nextImg) {
        img = nextImg; nextImg = null; crop = coverCrop(img); cur = to; curStr = strs(cur); waveT = -1; scanT = t + 0.1;
      }
      return busy;
    };

    const loop = (now: number) => {
      if (disposed) return;
      const busy = draw(now);
      if (busy && visible) raf = requestAnimationFrame(loop);
      else { running = false; last = 0; }
    };
    function kick() {
      if (running || !visible || disposed) return;
      running = true; raf = requestAnimationFrame(loop);
    }

    const load = (s: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = s; });

    api.current = {
      setSrc: (s: string) => {
        load(s).then((im) => {
          if (disposed) return;
          if (!img || reduced) { img = im; crop = coverCrop(im); cur = sample(im); curStr = strs(cur); if (!reduced && introT < 0) { introT = performance.now() / 1000; scanT = introT + 1.5; } kick(); if (reduced) draw(performance.now()); return; }
          from = cur.slice(); to = sample(im); nextImg = im; waveT = performance.now() / 1000; kick();
        }).catch(() => {});
      },
    };

    const toLocal = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; };
    const onMove = (e: PointerEvent) => { toLocal(e); ptr.on = true; kick(); };
    const onLeave = () => { ptr.on = false; };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') ptr.on = false; });

    const ro = new ResizeObserver(() => layout());
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { threshold: 0 });
    io.observe(canvas);
    layout();
    api.current.setSrc(src);

    return () => { disposed = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onMove); canvas.removeEventListener('pointerleave', onLeave); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    api.current?.setSrc(src);
  }, [src]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={`block h-full w-full touch-pan-y ${className}`} style={{ cursor: reduced ? 'default' : 'crosshair' }} />;
}
