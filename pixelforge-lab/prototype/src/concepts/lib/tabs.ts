import type { KeyboardEvent } from 'react';

/**
 * WAI-ARIA tabs pattern: props for one tab in a horizontal tablist.
 * Roving tabindex; Left/Right (and Up/Down), Home and End move and select; ids link tab and panel.
 */
export function tabProps<K extends string>(prefix: string, keys: readonly K[], current: K, set: (k: K) => void, k: K) {
  const on = k === current;
  return {
    role: 'tab' as const,
    id: `${prefix}-tab-${slug(k)}`,
    'aria-selected': on,
    'aria-controls': `${prefix}-panel`,
    tabIndex: on ? 0 : -1,
    onClick: () => set(k),
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      const i = keys.indexOf(k), n = keys.length;
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = keys[(to + n) % n];
      set(next);
      document.getElementById(`${prefix}-tab-${slug(next)}`)?.focus();
    },
  };
}

export function panelProps(prefix: string, current: string) {
  return { role: 'tabpanel' as const, id: `${prefix}-panel`, 'aria-labelledby': `${prefix}-tab-${slug(current)}`, tabIndex: 0 };
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
