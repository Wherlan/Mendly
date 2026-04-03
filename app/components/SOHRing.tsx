"use client";

interface SOHRingProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

function getSOHColor(value: number): string {
  if (value < 35) return "#ff5c5c";
  if (value < 55) return "#ffb347";
  if (value < 75) return "#f0e060";
  return "#3dff8f";
}

export default function SOHRing({ value, size = 72, strokeWidth = 6, showLabel = true }: SOHRingProps) {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  const color = getSOHColor(value);
  const center = size / 2;

  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {/* Track */}
        <circle
          cx={center} cy={center} r={r}
          fill="none"
          stroke="var(--border-light)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={center} cy={center} r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.4s ease" }}
        />
      </svg>
      {showLabel && (
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          <span style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: size * 0.22,
            color,
            lineHeight: 1,
          }}>{value}</span>
          <span style={{ fontSize: size * 0.12, color: "var(--text-muted)", marginTop: 1 }}>SOH</span>
        </div>
      )}
    </div>
  );
}
