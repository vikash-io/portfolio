// Vary the curvature across the sweep so the lines fan out on either side of the portrait.
const contours = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return `M 0 ${385 - 156 * t} C ${112 - 28 * t} ${357 - 279 * t} ${102 + 96 * t} ${82 + 174 * t} 280 ${228 + 64 * t} S ${504 - 58 * t} ${425 - 194 * t} 560 ${152 + 176 * t}`;
});

export function PortraitLight() {
  return (
    <svg
      className="portrait-light"
      viewBox="0 0 560 580"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="copper-sweep">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".18" stopColor="currentColor" stopOpacity=".48" />
          <stop offset=".52" stopColor="currentColor" stopOpacity=".17" />
          <stop offset=".8" stopColor="currentColor" stopOpacity=".55" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#copper-sweep)" strokeWidth="1.1">
        {contours.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
