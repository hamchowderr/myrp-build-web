import * as React from "react";

// Deterministic pseudo-random so server and client render identically (no
// hydration mismatch, and no Math.random). Pure-CSS animations; the global
// reduced-motion rule freezes them to a static (still pretty) state.
const rand = (i: number, n: number) => {
  const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const PALETTE = ["var(--primary)", "#fff4d6", "#ffcf7a", "var(--neon-magenta)"];

const twinkles = Array.from({ length: 46 }, (_, i) => ({
  left: rand(i, 1) * 100,
  top: 36 + rand(i, 2) * 60, // skyline lives in the lower ~60%
  size: 1 + rand(i, 3) * 2.4,
  delay: rand(i, 4) * 6,
  dur: 2.4 + rand(i, 5) * 3.6,
  color: PALETTE[Math.floor(rand(i, 6) * PALETTE.length)],
}));

const blooms = [
  { left: "14%", top: "22%", size: 360, color: "var(--primary)", dx: "26px", dy: "16px", dur: 15 },
  { left: "80%", top: "10%", size: 300, color: "var(--neon-magenta)", dx: "-22px", dy: "20px", dur: 19 },
  { left: "54%", top: "34%", size: 280, color: "var(--neon-sunset)", dx: "18px", dy: "-16px", dur: 17 },
];

export function CityLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {blooms.map((b, i) => (
        <div
          key={`b-${i}`}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={
            {
              left: b.left,
              top: b.top,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle, color-mix(in oklch, ${b.color} 45%, transparent), transparent 70%)`,
              filter: "blur(24px)",
              mixBlendMode: "screen",
              animation: `bloom-drift ${b.dur}s ease-in-out infinite`,
              "--dx": b.dx,
              "--dy": b.dy,
            } as React.CSSProperties
          }
        />
      ))}
      {twinkles.map((t, i) => (
        <span
          key={`t-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${t.left}%`,
            top: `${t.top}%`,
            width: t.size,
            height: t.size,
            background: t.color,
            boxShadow: `0 0 ${t.size * 3}px ${t.color}`,
            animation: `twinkle ${t.dur}s ease-in-out ${t.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
