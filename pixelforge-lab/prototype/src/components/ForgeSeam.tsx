import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { useReduced } from '../lib/motion';

/** Where the seam rests after the intro sweep: most of the page finished, a band of raw pixels left to drag. */
export const REST = 0.64;

interface Props {
  src: string;
  alt: string;
  /** width / height of the image */
  ratio: number;
  /** pixel cells across the width of the raw layer */
  cols?: number;
  /** changes to this value replay the sweep (concept switch or the Replay button) */
  playKey: string | number;
  /** first pointer, touch or keyboard interaction: the parent stops auto-advancing */
  onInteract?: () => void;
  /** a mouse hovering the stage moves the seam without pressing */
  follow?: boolean;
  priority?: boolean;
  className?: string;
  /** visible name of the concept, used in the slider's accessible name */
  name: string;
}

/**
 * The forge seam: the finished page on the left, the same page as raw pixels on the right.
 * Drag (pointer or touch), hover (mouse) or use the arrow keys to move the seam.
 * The raw layer is one small canvas scaled up with `image-rendering: pixelated`, clipped by CSS,
 * so moving the seam never redraws anything.
 */
export default function ForgeSeam({ src, alt, ratio, cols = 72, playKey, onInteract, follow = true, priority, className = '', name }: Props) {
  const reduced = useReduced();
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const p = useMotionValue(reduced ? REST : 0);
  const [now, setNow] = useState(Math.round(p.get() * 100));
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const drag = useRef(false);
  const anim = useRef<ReturnType<typeof animate> | null>(null);

  useMotionValueEvent(p, 'change', (v) => setNow(Math.round(v * 100)));
  const clip = useTransform(p, (v) => `inset(0 0 0 ${v * 100}%)`);
  const left = useTransform(p, (v) => `${v * 100}%`);

  const rows = Math.max(1, Math.round(cols / ratio));

  // Draw the raw pixel layer from the loaded screenshot.
  const draw = useCallback(() => {
    const i = img.current, c = cvs.current;
    if (!i || !c || !i.naturalWidth) return;
    c.width = cols;
    c.height = rows;
    const x = c.getContext('2d');
    if (!x) return;
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = 'high';
    x.drawImage(i, 0, 0, cols, rows);
    setReady(true);
  }, [cols, rows]);

  useEffect(() => {
    setReady(false);
    const i = img.current;
    if (i?.complete && i.naturalWidth) draw();
  }, [src, draw]);

  // Intro sweep: raw pixels forge into the finished page, left to right, then rest.
  useEffect(() => {
    if (!ready) return;
    anim.current?.stop();
    if (reduced) {
      p.set(REST);
      return;
    }
    p.set(0);
    anim.current = animate(p, REST, { duration: 1.5, ease: [0.65, 0, 0.2, 1], delay: 0.15 });
    return () => anim.current?.stop();
  }, [ready, playKey, reduced, p]);

  const interact = () => {
    anim.current?.stop();
    if (!touched) setTouched(true);
    onInteract?.();
  };
  const fromX = (clientX: number) => {
    const b = box.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - b.left) / b.width));
  };

  // Touch: a drag starts only once the finger moves sideways, so a vertical swipe still scrolls the page.
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const begin = (e: PointerEvent) => {
    drag.current = true;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
    interact();
    p.set(fromX(e.clientX));
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    if (e.pointerType === 'mouse') begin(e);
    else start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onMove = (e: PointerEvent) => {
    if (drag.current) {
      p.set(fromX(e.clientX));
    } else if (start.current && start.current.id === e.pointerId) {
      const dx = Math.abs(e.clientX - start.current.x), dy = Math.abs(e.clientY - start.current.y);
      if (dx > 6 && dx > dy) begin(e);
      else if (dy > 10) start.current = null;
    } else if (follow && e.pointerType === 'mouse' && ready) {
      if (anim.current?.state === 'running') return; // let the intro finish
      p.set(fromX(e.clientX));
    }
  };
  const onUp = () => {
    drag.current = false;
    start.current = null;
  };

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05, PageDown: -0.2, PageUp: 0.2 }[e.key];
    let v: number | undefined;
    if (step !== undefined) v = p.get() + step;
    if (e.key === 'Home') v = 0;
    if (e.key === 'End') v = 1;
    if (v === undefined) return;
    e.preventDefault();
    interact();
    p.set(Math.min(1, Math.max(0, v)));
  };

  return (
    <div
      ref={box}
      className={`forge-seam relative select-none overflow-hidden bg-[#141311] [touch-action:pan-y] ${className}`}
      style={{ aspectRatio: String(ratio) }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {/* finished page */}
      <img
        ref={img}
        src={src}
        alt={alt}
        draggable={false}
        onLoad={draw}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        // @ts-expect-error fetchpriority is valid HTML but not yet typed in React 18
        fetchpriority={priority ? 'high' : undefined}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />

      {/* raw pixels */}
      <motion.div aria-hidden="true" className={`absolute inset-0 ${ready ? "" : "bg-[#141311]"}`} style={{ clipPath: clip }}>
        <canvas ref={cvs} className="h-full w-full [image-rendering:pixelated]" />
        <div
          className="absolute inset-0 opacity-50 mix-blend-multiply"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,0,0,.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,.35) 1px, transparent 1px)',
            backgroundSize: `${100 / cols}% ${100 / rows}%`,
          }}
        />
      </motion.div>

      {/* ember edge */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -ml-[1px] w-[2px]" style={{ left }}>
        <div className="absolute inset-y-0 left-0 w-[2px] bg-[#FFB08F] shadow-[0_0_14px_2px_rgba(255,79,26,.75)]" />
        <div className="absolute inset-y-0 left-[2px] w-[clamp(14px,2.4%,30px)] bg-gradient-to-r from-[rgba(255,79,26,.45)] to-transparent mix-blend-screen" />
      </motion.div>

      {/* handle: the slider */}
      <motion.div className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2" style={{ left }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Forge seam for ${name}: move to compare raw pixels with the finished page`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={now}
          aria-valuetext={`${now}% finished`}
          aria-orientation="horizontal"
          onKeyDown={onKey}
          className="grid h-11 w-11 cursor-ew-resize place-items-center rounded-full bg-paper text-ink shadow-[0_8px_30px_rgba(0,0,0,.45),0_0_0_4px_rgba(255,79,26,.35)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ember"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M6.5 4.5 2 9l4.5 4.5M11.5 4.5 16 9l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {!touched && (
          <span aria-hidden="true" className="pf-hint mono pointer-events-none absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0E0D0C]/85 px-3 py-1 !text-[11px] text-paper ring-1 ring-white/15">
            Drag to forge
          </span>
        )}
      </motion.div>
    </div>
  );
}
