/** Static drawing of the Forge Arch for devices without WebGL. */
export function ArchFallback() {
  const cells: { x: number; y: number; m: boolean }[] = [];
  let seed = 7;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let ix = -6; ix <= 6; ix++)
    for (let iy = 0; iy < 21; iy++) {
      const y = iy + 0.5;
      if ((Math.abs(ix) <= 3 && y < 12) || Math.hypot(ix, y - 12) < 3.75) continue;
      cells.push({ x: ix, y: iy, m: r() < 0.08 });
    }
  return (
    <svg viewBox="-10 -2 20 25" className="h-full w-full" role="img" aria-label="Illustration of an arch built from square pixels">
      <g transform="scale(1,-1) translate(0,-21)">
        {cells.map((c, i) => (
          <rect key={i} x={c.x - 0.46} y={c.y + 0.04} width={0.92} height={0.92} fill={c.m ? '#9C8466' : '#ECE5DA'} stroke="#D4CABB" strokeWidth={0.03} />
        ))}
      </g>
      <ellipse cx="0" cy="21.6" rx="7" ry="0.35" fill="#1C1B19" opacity="0.08" />
    </svg>
  );
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}
