interface IDividerOrnamentProps {
  color: string;
  size?: number;
}

/** Small 4-petal ornament used between the verse-card sections. */
function DividerOrnament({ color, size = 16 }: IDividerOrnamentProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <ellipse cx="8" cy="4.5" rx="2" ry="4" fill={color} opacity="0.35" />
      <ellipse cx="8" cy="11.5" rx="2" ry="4" fill={color} opacity="0.35" />
      <ellipse cx="4.5" cy="8" rx="4" ry="2" fill={color} opacity="0.35" />
      <ellipse cx="11.5" cy="8" rx="4" ry="2" fill={color} opacity="0.35" />
      <circle cx="8" cy="8" r="1.4" fill={color} opacity="0.65" />
    </svg>
  );
}

export default DividerOrnament;
