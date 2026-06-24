// Inline SVG logo: a building-skyline bar icon + lowercase "özkayajeoloji"
// wordmark, both in #4A3728. Height is driven by the className (e.g. h-12),
// width scales automatically from the viewBox. No background / border.
const BROWN = "#4A3728";

// 9 bars forming a skyline silhouette, tallest in the centre.
const BAR_HEIGHTS = [16, 22, 28, 34, 42, 30, 24, 18, 14];
const BASELINE = 44;
const BAR_W = 4.5;
const PITCH = 6;

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 250 48"
      className={className}
      role="img"
      aria-label="özkayajeoloji"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={BROWN}>
        {BAR_HEIGHTS.map((h, i) => (
          <rect
            key={i}
            x={2 + i * PITCH}
            y={BASELINE - h}
            width={BAR_W}
            height={h}
            rx={0.5}
          />
        ))}
      </g>
      <text
        x={64}
        y={34}
        fontSize={25}
        fontWeight={600}
        fill={BROWN}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          letterSpacing: "-0.01em",
        }}
      >
        özkayajeoloji
      </text>
    </svg>
  );
}
