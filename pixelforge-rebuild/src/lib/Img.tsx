import type { CSSProperties } from 'react';
import meta from '../data/image-meta.json';

const WIDTHS = [640, 1280, 1920];
type Meta = Record<string, { w: number; h: number }>;
const M = meta as Meta;

export type ImgName = keyof typeof meta;

interface Props {
  name: ImgName | string;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  /** CSS object-position, e.g. '50% 20%' */
  pos?: string;
}

export function srcFor(name: string, w = 1280) {
  return `/img/${name}-${w}.webp`;
}

/** Responsive WebP image with srcset, intrinsic size and lazy-loading by default. */
export function Img({ name, alt, sizes = '100vw', className = '', style, priority, pos }: Props) {
  const m = M[name] ?? { w: 1280, h: 960 };
  const seen = new Set<number>();
  const srcSet = WIDTHS.map((w) => {
    const real = Math.min(w, m.w);
    if (seen.has(real)) return null;
    seen.add(real);
    return `/img/${name}-${w}.webp ${real}w`;
  })
    .filter(Boolean)
    .join(', ');
  return (
    <img
      src={srcFor(name)}
      srcSet={srcSet}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // @ts-expect-error fetchpriority is valid HTML but not yet typed in React 18
      fetchpriority={priority ? 'high' : undefined}
      className={`object-cover ${className}`}
      style={{ objectPosition: pos, ...style }}
    />
  );
}
