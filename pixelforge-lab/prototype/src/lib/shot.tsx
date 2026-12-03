import meta from '../data/shots.json';

type Meta = Record<string, { w: number; h: number; widths: number[] }>;
const M = meta as Meta;

export const shotSrc = (name: string, w?: number) => {
  const m = M[name];
  const width = w ? m.widths.find((x) => x >= w) ?? m.widths[m.widths.length - 1] : m.widths[m.widths.length - 1];
  return `${import.meta.env.BASE_URL}shots/${name}-${width}.webp`;
};
export const shotRatio = (name: string) => M[name].w / M[name].h;

/** Responsive WebP screenshot of a concept site. */
export function Shot({ name, alt, sizes, className = '', priority, style }: { name: string; alt: string; sizes: string; className?: string; priority?: boolean; style?: React.CSSProperties }) {
  const m = M[name];
  return (
    <img
      src={shotSrc(name, 1200)}
      srcSet={m.widths.map((w) => `${import.meta.env.BASE_URL}shots/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // @ts-expect-error fetchpriority is valid HTML
      fetchpriority={priority ? 'high' : undefined}
      className={className}
      style={style}
    />
  );
}
