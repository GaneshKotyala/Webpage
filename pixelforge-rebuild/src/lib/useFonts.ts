import { useEffect } from 'react';

/** Loads a Google Fonts family string only for the page that needs it. */
export function useFonts(families: string) {
  useEffect(() => {
    const href = `https://fonts.googleapis.com/css2?${families
      .split('|')
      .map((f) => `family=${f}`)
      .join('&')}&display=swap`;
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }, [families]);
}
