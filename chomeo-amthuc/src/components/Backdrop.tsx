import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../theme";

// Nen nha hang sang trong: gradient tim + den chum anh sang + ban go
export const Backdrop: React.FC<{ warm?: boolean }> = ({ warm = false }) => {
  const frame = useCurrentFrame();
  const glow = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.25, 0.45]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${warm ? "#3a2030" : COLORS.bgTop} 0%, ${COLORS.bgBottom} 100%)`,
        }}
      />
      {/* vang spotlight */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 42% at 50% 34%, rgba(246,196,69,${glow}) 0%, rgba(246,196,69,0) 70%)`,
        }}
      />
      {/* den chum trang tri */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        {[260, 540, 820].map((x, i) => (
          <g key={i} opacity={0.9}>
            <line x1={x} y1="0" x2={x} y2="120" stroke={COLORS.goldDeep} strokeWidth="4" />
            <circle cx={x} cy="140" r="26" fill={COLORS.gold} opacity={0.92} />
            <circle cx={x} cy="140" r="40" fill={COLORS.gold} opacity={0.18} />
          </g>
        ))}
        {/* mat ban go */}
        <path d="M0 1430 Q540 1360 1080 1430 L1080 1920 L0 1920 Z" fill="#4a2c1a" />
        <path d="M0 1430 Q540 1360 1080 1430 L1080 1470 Q540 1402 0 1470 Z" fill="#5e3a22" />
        <path d="M0 1500 Q540 1440 1080 1500" fill="none" stroke="rgba(255,220,160,0.18)" strokeWidth="6" />
      </svg>
    </AbsoluteFill>
  );
};
