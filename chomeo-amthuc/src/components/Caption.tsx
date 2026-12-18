import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../theme";
import { fontFamily } from "../fonts";

// Phu de kieu YouTube: thanh chu duoi man hinh, bat len khi vao
export const Caption: React.FC<{
  text: string;
  color?: string;
  bottom?: number;
}> = ({ text, color = COLORS.subText, bottom = 360 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, mass: 0.6 } });
  const y = interpolate(s, [0, 1], [60, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom,
        transform: `translateY(${y}px)`,
        opacity: s,
        textAlign: "center",
      }}
    >
      <span
        style={{
          display: "inline-block",
          background: COLORS.subBg,
          color,
          fontFamily,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.28,
          padding: "16px 30px",
          borderRadius: 22,
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
          border: `2px solid rgba(246,196,69,0.35)`,
        }}
      >
        {text}
      </span>
    </div>
  );
};

// Chu "noi bat" to dung giua man - hieu ung pop
export const PopText: React.FC<{
  text: string;
  color?: string;
  size?: number;
  top?: number;
  rotate?: number;
  delay?: number;
}> = ({ text, color = COLORS.gold, size = 120, top = 300, rotate = -4, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 9, mass: 0.5 } });
  const scale = interpolate(s, [0, 1], [0.2, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        textAlign: "center",
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity: Math.min(1, s * 1.4),
      }}
    >
      <span
        style={{
          fontFamily,
          fontWeight: 800,
          fontSize: size,
          color,
          WebkitTextStroke: "6px #241019",
          paintOrder: "stroke",
          textShadow: "0 8px 24px rgba(0,0,0,0.5)",
        }}
      >
        {text}
      </span>
    </div>
  );
};
