interface IGeometricTileProps {
  color: string;
  size?: number;
}

/** Islamic geometric tile (8-fold star), pure SVG, color-driven so it works with any theme. */
function GeometricTile({ color, size = 60 }: IGeometricTileProps) {
  const s = size;
  const c = s / 2;
  const r = s * 0.38;
  const innerR = r * 0.42;
  const ptsInner = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    const R = i % 2 === 0 ? r : innerR;
    return `${c + R * Math.cos(a)},${c + R * Math.sin(a)}`;
  }).join(' ');

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <polygon points={ptsInner} fill={color} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        const x1 = c + r * Math.cos(a);
        const y1 = c + r * Math.sin(a);
        const x2 = c + (r + s * 0.06) * Math.cos(a + Math.PI / 8);
        const y2 = c + (r + s * 0.06) * Math.sin(a + Math.PI / 8);
        const x3 = c + (r + s * 0.06) * Math.cos(a - Math.PI / 8);
        const y3 = c + (r + s * 0.06) * Math.sin(a - Math.PI / 8);
        return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill={color} />;
      })}
    </svg>
  );
}

export default GeometricTile;
