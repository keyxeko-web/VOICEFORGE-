import React from "react";
import { useCurrentFrame, random, interpolate } from "remotion";
import { COLORS } from "../theme";

// Hieu ung lap lanh "tinh hoa"
export const Sparkles: React.FC<{ count?: number; seed?: string; cx?: number; cy?: number; spread?: number }> = ({
  count = 14,
  seed = "spk",
  cx = 540,
  cy = 760,
  spread = 320,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
      {new Array(count).fill(0).map((_, i) => {
        const a = random(seed + "a" + i) * Math.PI * 2;
        const r = (0.3 + random(seed + "r" + i) * 0.7) * spread;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.8;
        const period = 40 + random(seed + "p" + i) * 50;
        const ph = (frame + random(seed + "o" + i) * period) % period;
        const s = interpolate(ph, [0, period * 0.4, period], [0, 1, 0], { extrapolateRight: "clamp" });
        const size = 8 + random(seed + "s" + i) * 14;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={s}>
            <path
              d={`M0 ${-size} L${size * 0.22} ${-size * 0.22} L${size} 0 L${size * 0.22} ${size * 0.22} L0 ${size} L${-size * 0.22} ${size * 0.22} L${-size} 0 L${-size * 0.22} ${-size * 0.22} Z`}
              fill={COLORS.gold}
            />
          </g>
        );
      })}
    </svg>
  );
};
