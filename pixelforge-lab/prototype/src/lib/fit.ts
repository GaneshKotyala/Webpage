import { useLayoutEffect, useState, type RefObject } from 'react';

/**
 * Font size (px) at which an element's single line of text still fits its own width
 * when the variable width axis is at `wdth` (its widest animated state). Keeps
 * width-axis animations from pushing text out of the window.
 */
export function useFitSize(ref: RefObject<HTMLElement>, { wdth, max, min = 0, fill = 1, text }: { wdth: number; max: number; min?: number; fill?: number; text?: string }) {
  const [size, setSize] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      const fs = parseFloat(cs.fontSize) || 100;
      const probe = document.createElement('span');
      probe.textContent = text ?? el.textContent;
      Object.assign(probe.style, {
        position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap', left: '-9999px', top: '0',
        fontFamily: cs.fontFamily, fontWeight: cs.fontWeight, fontSize: '100px',
        letterSpacing: `${(parseFloat(cs.letterSpacing) || 0) / fs}em`,
        fontVariationSettings: `'wdth' ${wdth}`,
      });
      document.body.appendChild(probe);
      const w = probe.getBoundingClientRect().width;
      probe.remove();
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (w > 0 && avail > 0) setSize(Math.max(min, Math.min(max, Math.floor(((avail * fill) / w) * 100 * 10) / 10)));
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, wdth, max, min, fill, text]);
  return size;
}
