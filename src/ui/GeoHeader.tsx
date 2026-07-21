import GeometricTile from './GeometricTile';

interface IGeoHeaderProps {
  bg: string;
  fg: string;
}

/** Repeating geometric-tile background used behind the Bismillah band on the verse card. */
function GeoHeader({ bg, fg }: IGeoHeaderProps) {
  const tileSize = 42;
  const cols = 11;
  const rows = 3;

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ background: bg }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, ${tileSize}px)`,
          gap: 0,
          marginTop: -tileSize * 0.35,
          marginLeft: -tileSize * 0.5,
        }}
      >
        {Array.from({ length: cols * rows }, (_, i) => (
          <div
            key={i}
            style={{
              width: tileSize,
              height: tileSize,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateY(${(i % 2) * (tileSize * 0.3)}px)`,
            }}
          >
            <GeometricTile color={fg} size={tileSize * 0.85} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GeoHeader;
